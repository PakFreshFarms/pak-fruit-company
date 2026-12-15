"""Pick the most energetic ~20 s of the song, find the drop, and build a beat-locked timeline.

usage: python3 analyze_music.py SONG OUT_DIR
writes OUT_DIR/timeline.json and OUT_DIR/soundtrack.m4a (trimmed, fade in 0.25 s, fade out 1 s)
"""
import json, subprocess, sys
import numpy as np
import librosa

N_SCENES = 8                  # photo scenes between hook and end card
HOOK_TARGET, SCENE_TARGET, END_TARGET = 2.0, 2.0, 2.6

song, out_dir = sys.argv[1], sys.argv[2]
y, sr = librosa.load(song, sr=22050, mono=True)
dur = len(y) / sr
hop = 512
onset = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset, sr=sr, hop_length=hop, units="frames")
beats = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)
period = float(np.median(np.diff(beats)))
rms = librosa.feature.rms(y=y, hop_length=hop)[0]
low = librosa.feature.rms(y=librosa.effects.preemphasis(y, coef=-0.9), hop_length=hop)[0]   # bass-weighted energy
t_rms = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=hop)

def mean_between(a, b, arr=rms):
    m = (t_rms >= a) & (t_rms < b)
    return float(arr[m].mean()) if m.any() else 0.0

# scene length in whole beats closest to 2 s (kept inside 1.8-2.2 s when possible)
cands = [n for n in range(1, 9) if 1.8 <= n * period <= 2.2] or [max(1, round(SCENE_TARGET / period))]
n_scene = min(cands, key=lambda n: abs(n * period - SCENE_TARGET))
n_hook = max(1, round(HOOK_TARGET / period))
n_end = max(1, round(END_TARGET / period))
span_beats = n_hook + N_SCENES * n_scene + n_end

# drop = moment of the biggest bass-energy jump that is followed by a loud section
tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset, sr=sr, hop_length=hop, units="frames", trim=False)
beats = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)
period = float(np.median(np.diff(beats)))
pre = n_hook * period
post = N_SCENES * n_scene * period + n_end * period
best = None
for k in range(0, len(t_rms), 2):
    t = t_rms[k]
    if t - pre < 0 or t + post > dur: continue
    after = mean_between(t, t + post)
    jump = np.log((mean_between(t, t + 1.5, low) + 1e-6) / (mean_between(t - 1.5, t, low) + 1e-6))
    score = after / rms.max() + 0.6 * max(jump, 0)
    if best is None or score > best[0]: best = (score, t)
if best is None:
    sys.exit("song too short for the planned timeline")
# snap to the nearest detected beat
drop = float(beats[np.argmin(np.abs(beats - best[1]))]) if len(beats) else best[1]
if drop - pre < 0 or drop + post > dur: drop = best[1]
# uniform grid anchored on the drop, each point nudged to a detected beat within 60 ms
grid = drop + period * np.arange(-n_hook, N_SCENES * n_scene + n_end + 4)
for j, g in enumerate(grid):
    if len(beats):
        nb = beats[np.argmin(np.abs(beats - g))]
        if abs(nb - g) < 0.06: grid[j] = nb
start = float(grid[0])
rel = [float(g - start) for g in grid]
cuts = [rel[n_hook + k * n_scene] for k in range(N_SCENES + 1)]
end = rel[n_hook + N_SCENES * n_scene + n_end] + 0.15
tl = dict(cuts=cuts, end=round(end, 3), beats=[round(b, 4) for b in rel if b <= end + 1],
          song=song, song_start=round(start, 3), drop_in_song=round(drop, 3), tempo=float(np.atleast_1d(tempo)[0]),
          beats_per_scene=n_scene, period=period)
json.dump(tl, open(f"{out_dir}/timeline.json", "w"), indent=1)
L = end
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{start:.3f}", "-t", f"{L:.3f}", "-i", song,
                "-af", f"afade=t=in:st=0:d=0.25,afade=t=out:st={L - 1.0:.3f}:d=1.0",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", f"{out_dir}/soundtrack.m4a"], check=True)
m, s = divmod(start, 60); m2, s2 = divmod(start + L, 60); md, sd = divmod(drop, 60)
print(f"tempo {tl['tempo']:.1f} BPM, {n_scene} beats/scene ({n_scene * period:.2f}s)")
print(f"using song {int(m)}:{s:05.2f} - {int(m2)}:{s2:05.2f}, drop at {int(md)}:{sd:05.2f} (reel {cuts[0]:.2f}s)")
print("cuts:", [round(c, 2) for c in cuts], "end", round(end, 2))
