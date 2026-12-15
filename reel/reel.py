"""Render the Waterfront Hideaway Ranch reel.

usage: python3 reel.py timeline.json OUT.mp4            (full render, silent video)
       python3 reel.py timeline.json --stills t1 t2 ... (PNG stills into ../out/stills)

timeline.json: {"cuts": [hook_end, cut2, ..., end_start], "end": total_seconds,
                "beats": [beat times in reel seconds]}
"""
import json, math, os, subprocess, sys, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from scenes import HOOK_LINES, SCENES, END

W, H, FPS = 1080, 1920, 30
PHOTOS = os.path.join(HERE, "..", "photos")
FONT_XB = os.path.join(HERE, "..", "fonts", "Montserrat-ExtraBold.ttf")
FONT_BK = os.path.join(HERE, "..", "fonts", "Montserrat-Black.ttf")
FONT_IN = os.path.join(HERE, "..", "fonts", "Inter-SemiBold.ttf")
TEXT_CY = int(H * 0.44)          # text block centre; keeps clear of top UI and bottom 20%


def ease_out(x):  return 1 - (1 - min(max(x, 0), 1)) ** 3
def ease_in(x):   x = min(max(x, 0), 1); return x ** 3
def smooth(x):    x = min(max(x, 0), 1); return x * x * (3 - 2 * x)


# ---------------------------------------------------------------- grading / photos
def grade(im):
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255.0
    a[..., 0] *= 1.05; a[..., 1] *= 1.01; a[..., 2] *= 0.92          # warm
    a = np.clip(a, 0, 1)
    a = a + 0.10 * (a - 0.5) * (1 - np.abs(2 * a - 1))                  # gentle S-curve contrast
    a = (a - 0.5) * 1.06 + 0.5
    lum = (a * [0.299, 0.587, 0.114]).sum(-1, keepdims=True)
    a = lum + (a - lum) * 1.08                                         # a touch more saturation
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


class Photo:
    """Pre-graded, pre-upscaled source so every frame is a sub-pixel crop + resize."""
    def __init__(self, sc):
        im = Image.open(os.path.join(PHOTOS, sc["photo"])).convert("RGB")
        w, h = im.size
        base_h = h if w / h > 9 / 16 else w * 16 / 9                    # 9:16 window at zoom 1
        up = max(1.0, (H * 1.05) / base_h)                              # source px per output px >= 1.05
        if up > 1.0:
            im = im.resize((round(w * up), round(h * up)), Image.LANCZOS)
            im = im.filter(ImageFilter.UnsharpMask(radius=2.0, percent=60, threshold=2))
        self.im = grade(im)
        self.sc = sc

    def frame(self, p, extra_zoom=1.0, shift=(0.0, 0.0)):
        sc, (w, h) = self.sc, self.im.size
        p = smooth(p) * 0.85 + p * 0.15
        z = (sc["z0"] + (sc["z1"] - sc["z0"]) * p) * extra_zoom
        fx = sc["f0"][0] + (sc["f1"][0] - sc["f0"][0]) * p
        fy = sc["f0"][1] + (sc["f1"][1] - sc["f0"][1]) * p
        bw, bh = (h * 9 / 16, h) if w / h > 9 / 16 else (w, w * 16 / 9)
        cw, ch = bw / z, bh / z
        cx = min(max(fx * w, cw / 2), w - cw / 2) + shift[0] * cw
        cy = min(max(fy * h, ch / 2), h - ch / 2) + shift[1] * ch
        box = (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
        return self.im.resize((W, H), Image.BICUBIC, box=box)


# ---------------------------------------------------------------- text
class Word:
    def __init__(self, text, font, color=(255, 255, 255)):
        asc, desc = font.getmetrics()
        pad = 40
        self.w = int(round(font.getlength(text)))
        cap = font.getbbox("H")
        self.h = cap[3] - cap[1]                                   # cap height
        img = Image.new("RGBA", (self.w + 2 * pad, asc + desc + 2 * pad), (0, 0, 0, 0))
        ImageDraw.Draw(img).text((pad, pad + asc), text, font=font, fill=color + (255,), anchor="ls")
        # shift so the cap-height centre sits at the image centre -> consistent vertical alignment
        cy_cap = pad + asc - self.h / 2
        dy = int(round(img.height / 2 - cy_cap))
        if dy:
            sh_ = Image.new("RGBA", (img.width, img.height + 2 * abs(dy)), (0, 0, 0, 0))
            sh_.alpha_composite(img, (0, abs(dy) + dy)); img = sh_
        alpha = img.split()[3]
        sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
        sh.putalpha(alpha.filter(ImageFilter.GaussianBlur(14)).point(lambda v: int(v * 0.65)))
        sh2 = Image.new("RGBA", img.size, (0, 0, 0, 0))
        sh2.putalpha(alpha.filter(ImageFilter.GaussianBlur(4)).point(lambda v: int(v * 0.35)))
        base = Image.new("RGBA", img.size, (0, 0, 0, 0))
        base.alpha_composite(sh, (0, 6)); base.alpha_composite(sh2, (0, 3)); base.alpha_composite(img)
        self.img, self.pad = base, pad


def layout(lines, font_path, size, max_w=940, gap=0.22, lh=1.62, cy=None):
    """Return list of (Word, x_center, y_center) with auto-shrink to fit max_w."""
    while True:
        font = ImageFont.truetype(font_path, size)
        sp = font.getlength(" ") * (1 + gap)
        rows = [[Word(t, font) for t in line] for line in lines]
        widths = [sum(wd.w for wd in r) + sp * (len(r) - 1) for r in rows]
        if max(widths) <= max_w or size < 50: break
        size -= 4
    asc = rows[0][0].h                                          # cap height
    cy = TEXT_CY if cy is None else cy
    total = asc * lh * (len(rows) - 1)
    out, y = [], cy - total / 2
    for r, rw in zip(rows, widths):
        x = W / 2 - rw / 2
        for wd in r:
            out.append((wd, x + wd.w / 2, y)); x += wd.w + sp
        y += asc * lh
    return out


def paste_word(canvas, wd, cx, cy, k, scale_from=0.55):
    """k: 0..1 progress of the pop (overshoot)."""
    if k <= 0: return
    k = min(k, 1.0)
    s = scale_from + (1 - scale_from) * (1 - math.cos(k * math.pi * 1.0)) / 2 if k < 1 else 1.0
    # overshoot: back-out ease
    c1 = 2.2; x = k - 1; s = 1 + (c1 + 1) * x ** 3 + c1 * x ** 2
    s = scale_from + (1 - scale_from) * s
    a = min(1.0, k * 2.2)
    img = wd.img
    if abs(s - 1) > 0.003:
        img = img.resize((max(1, round(img.width * s)), max(1, round(img.height * s))), Image.BICUBIC)
    if a < 1:
        img = img.copy(); img.putalpha(img.split()[3].point(lambda v: int(v * a)))
    canvas.alpha_composite(img, (round(cx - img.width / 2), round(cy - img.height / 2 + (1 - k) * 30)))


def word_times(n, t_start, t_end, beats):
    """Times for n words, on a half/quarter-beat grid, finishing within ~55% of the scene."""
    grid = []
    for a, b in zip(beats[:-1], beats[1:]):
        grid += [a, a + (b - a) / 4, a + (b - a) / 2, a + 3 * (b - a) / 4]
    grid = [g for g in grid if t_start - 1e-3 <= g < t_end]
    if not grid: grid = [t_start]
    dur = t_end - t_start
    half = [g for i, g in enumerate(grid) if i % 2 == 0]
    for cand in (half, grid):
        if len(cand) >= n and cand[n - 1] - t_start <= 0.58 * dur:
            return cand[:n]
    step = 0.55 * dur / max(1, n)
    return [t_start + i * step for i in range(n)]


# ---------------------------------------------------------------- hook graphic
class Hook:
    """Rear view from the driver's seat in a dusk jam: road-plane perspective, wet-road reflections."""
    F, CAMH = 1150.0, 3.6          # focal length (px), camera height (m)

    def __init__(self, seed=11):
        rnd = random.Random(seed)
        self.rnd = rnd
        self.vy = int(H * 0.335); self.vx = W / 2
        yy = np.arange(H, dtype=np.float32)[:, None] / self.vy
        stops = [(0.0, (6, 8, 24)), (0.45, (30, 18, 58)), (0.78, (120, 40, 60)), (0.93, (226, 96, 44)), (1.0, (255, 150, 70))]
        sky = np.zeros((H, 1, 3), np.float32)
        for (p0, c0), (p1, c1) in zip(stops[:-1], stops[1:]):
            m = (yy >= p0) & (yy <= p1)
            k = ((yy - p0) / (p1 - p0))[..., None]
            sky = np.where(m[..., None], np.array(c0) + (np.array(c1) - np.array(c0)) * k, sky)
        sky = np.repeat(sky, W, 1)
        self.bg = Image.fromarray(np.clip(sky, 0, 255).astype(np.uint8))
        d = ImageDraw.Draw(self.bg)
        # skyline: far layer (hazier) then near layer
        self.windows = []
        for layer, col, hmin, hmax in ((0, (58, 30, 52), 40, 170), (1, (16, 12, 26), 60, 360)):
            x = -30
            while x < W + 30:
                bw = rnd.randint(34, 96); bh = rnd.randint(hmin, hmax) if rnd.random() < 0.55 else rnd.randint(hmin // 2, hmin + 40)
                top = self.vy - bh
                d.rectangle([x, top, x + bw, self.vy + 2], fill=col)
                if layer == 1 and bh > 180:
                    if rnd.random() < 0.5:   # stepped crown
                        d.rectangle([x + bw * 0.2, top - 26, x + bw * 0.8, top], fill=col)
                        d.rectangle([x + bw * 0.4, top - 48, x + bw * 0.6, top - 26], fill=col)
                        d.line([x + bw / 2, top - 48, x + bw / 2, top - 110], fill=col, width=3)
                        self.windows.append((x + bw / 2, top - 110, 2.0))   # aircraft beacon
                if layer == 1:
                    for wy in range(int(top) + 10, self.vy - 6, 11):
                        for wx in range(int(x) + 6, int(x + bw) - 5, 9):
                            if rnd.random() < 0.16: self.windows.append((wx, wy, rnd.random()))
                x += bw + rnd.randint(-14, 8)
        # traffic (our three lanes + two oncoming)
        self.cars = []
        for lane_x in (-3.6, 0.0, 3.6):
            z = 6.2 if lane_x == 0 else rnd.uniform(6.8, 9.5)
            while z < 420:
                self.cars.append(dict(X=lane_x + rnd.uniform(-0.25, 0.25), Z=z, on=False, ph=rnd.random() * 6,
                                      tone=rnd.randint(30, 52), w=rnd.uniform(1.75, 2.05), h=rnd.uniform(1.4, 1.75)))
                z += rnd.uniform(6.6, 8.5) * (1 + z / 160)
        for lane_x in (-9.0, -12.6):
            z = rnd.uniform(12, 30)
            while z < 500:
                self.cars.append(dict(X=lane_x, Z=z, on=True, ph=rnd.random() * 6, tone=20, w=1.85, h=1.5))
                z += rnd.uniform(22, 45)
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W * 0.7)) ** 2 + ((yy - H * 0.47) / (H * 0.62)) ** 2)
        self.vig = np.clip(1.0 - 0.6 * r ** 2, 0.18, 1)[..., None].astype(np.float32)

    def P(self, X, Y, Z):
        return self.vx + X * self.F / Z, self.vy + (self.CAMH - Y) * self.F / Z

    def frame(self, t, beats):
        img = self.bg.copy(); d = ImageDraw.Draw(img)
        S = 2
        glow = Image.new("RGB", (W // S, H // S)); g = ImageDraw.Draw(glow)
        pulse = 0.0
        for b in beats:
            if b <= t: pulse = max(pulse, math.exp(-(t - b) * 5))
        creep = 0.35 * t                                   # metres we have crept forward
        for (wx, wy, r) in self.windows:
            if r == 2.0:
                if (t * 1.3) % 1 < 0.5: g.ellipse([wx / S - 3, wy / S - 3, wx / S + 3, wy / S + 3], fill=(255, 40, 30))
                continue
            c = (255, 196, 120) if r > 0.35 else (170, 195, 255)
            if (r * 13 + t * 0.4) % 1 < 0.93: d.rectangle([wx, wy, wx + 3, wy + 4], fill=c)
        # road surface
        def poly(pts): return [self.P(X, 0, Z) for X, Z in pts]
        d.polygon(poly([(-14.4, 1.0), (7.2, 1.0), (7.2, 900), (-14.4, 900)]), fill=(26, 24, 30))
        d.polygon(poly([(-6.6, 1.0), (-5.4, 1.0), (-5.4, 900), (-6.6, 900)]), fill=(44, 42, 46))   # median
        # median barrier
        for Z0 in np.arange(1.0, 600, 3.0):
            x1, y1 = self.P(-6.0, 0.9, Z0); x2, y2 = self.P(-6.0, 0.9, Z0 + 3)
            x3, y3 = self.P(-6.0, 0, Z0)
            d.polygon([(x1, y1), (x2, y2), self.P(-6.0, 0, Z0 + 3), (x3, y3)], fill=(34, 32, 40))
        # dashed lane markings (move toward us as we creep)
        for X, colr in ((-1.8, (170, 160, 140)), (1.8, (170, 160, 140)), (-5.3, (200, 160, 60)), (5.4, (170, 160, 140))):
            solid = abs(X) > 5
            Z0 = 1.2 - (creep % 12.0)
            while Z0 < 400:
                z_a, z_b = max(Z0, 1.0), Z0 + (12 if solid else 3.0)
                if z_b > 1.0:
                    a, b_ = self.P(X - 0.08, 0, z_a), self.P(X - 0.08, 0, z_b)
                    c_, d_ = self.P(X + 0.08, 0, z_b), self.P(X + 0.08, 0, z_a)
                    d.polygon([a, b_, c_, d_], fill=colr)
                Z0 += 12.0
        # streetlights on the right shoulder
        for Z0 in np.arange(8.0, 600, 36.0) - (creep % 36.0):
            if Z0 < 2: continue
            bx, by = self.P(8.4, 0, Z0); tx, ty = self.P(8.4, 10, Z0); ax, ay = self.P(6.2, 10, Z0)
            wpx = max(1, int(0.25 * self.F / Z0))
            d.line([bx, by, tx, ty], fill=(12, 10, 16), width=wpx); d.line([tx, ty, ax, ay], fill=(12, 10, 16), width=wpx)
            r = 0.5 * self.F / Z0 / S
            g.ellipse([ax / S - r * 1.6, ay / S - r * 0.7, ax / S + r * 1.6, ay / S + r * 0.7], fill=(255, 160, 60))
            px, py = self.P(5.0, 0, Z0)
            g.ellipse([px / S - r * 5, py / S - r * 0.9, px / S + r * 5, py / S + r * 0.9], fill=(70, 40, 18))
        # cars, far to near
        cars = []
        for c in self.cars:
            Z = c["Z"] - creep + (0.25 * math.sin(t * 1.7 + c["ph"]) if not c["on"] else 0)
            if c["on"]: Z = c["Z"] - (t * 22.0) % 500
            if c["X"] == 0.0 or abs(c["X"]) < 0.3: pass
            cars.append((Z, c))
        for Z, c in sorted(cars, key=lambda q: -q[0]):
            if Z < 3.2: continue
            X, w, h, tone = c["X"], c["w"], c["h"], c["tone"]
            body = (tone, tone - 4, tone + 6)
            if c["on"]:
                # oncoming: just the front - headlights
                for sx in (-0.62, 0.62):
                    lx, ly = self.P(X + sx, 0.7, Z); r = 0.16 * self.F / Z
                    d.ellipse([lx - r, ly - r * 0.6, lx + r, ly + r * 0.6], fill=(255, 250, 235))
                    rr = r * 3.2 / S
                    g.ellipse([lx / S - rr, ly / S - rr * 0.55, lx / S + rr, ly / S + rr * 0.55], fill=(255, 235, 190))
                continue
            L, R = X - w / 2, X + w / 2
            p = lambda xx, yy: self.P(xx, yy, Z)
            # wheels + body + cabin
            d.rectangle([*p(L + 0.1, 0.32), *p(L + 0.45, 0.0)], fill=(6, 6, 8))
            d.rectangle([*p(R - 0.45, 0.32), *p(R - 0.1, 0.0)], fill=(6, 6, 8))
            d.rounded_rectangle([*p(L, h * 0.62), *p(R, 0.22)], radius=max(1, int(0.12 * self.F / Z)), fill=body)
            q = lambda xx, yy, dz: self.P(xx, yy, Z + dz)
            d.polygon([q(L + 0.05, h * 0.62, 0), q(R - 0.05, h * 0.62, 0), q(R - 0.05, h * 0.62, 4.2), q(L + 0.05, h * 0.62, 4.2)], fill=(tone - 8, tone - 10, tone - 4))   # trunk/hood deck
            d.polygon([q(L + 0.2, h, 0.7), q(R - 0.2, h, 0.7), q(R - 0.2, h, 2.6), q(L + 0.2, h, 2.6)], fill=(tone + 14, tone + 4, tone + 18))  # roof
            d.polygon([p(L + 0.12, h * 0.62), p(R - 0.12, h * 0.62), q(R - 0.2, h, 0.7), q(L + 0.2, h, 0.7)], fill=body)
            d.polygon([p(L + 0.22, h * 0.66), p(R - 0.22, h * 0.66), q(R - 0.27, h * 0.96, 0.62), q(L + 0.27, h * 0.96, 0.62)],
                      fill=(tone + 40, tone + 18, tone + 30))   # rear glass catching the sunset
            d.line([q(L + 0.2, h, 0.7), q(R - 0.2, h, 0.7)], fill=(150, 80, 90), width=max(1, int(0.05 * self.F / Z)))
            d.rectangle([*p(X - 0.26, 0.52), *p(X + 0.26, 0.38)], fill=(60, 58, 52))   # plate
            br = 0.8 + 0.2 * pulse + 0.06 * math.sin(t * 8 + c["ph"])
            core = (255, int(110 * br), int(90 * br)); halo = (int(255 * br), int(26 * br), int(18 * br))
            for sx in (-1, 1):
                x0, x1 = (L + 0.04, L + 0.5) if sx < 0 else (R - 0.5, R - 0.04)
                a, b_ = p(x0, h * 0.60), p(x1, h * 0.50)
                d.rectangle([a[0], a[1], b_[0], b_[1]], fill=core)
                cx_, cy_ = (a[0] + b_[0]) / 2, (a[1] + b_[1]) / 2
                rw, rh = (b_[0] - a[0]) * 0.95 / S, (b_[1] - a[1]) * 1.9 / S
                g.ellipse([cx_ / S - rw, cy_ / S - rh, cx_ / S + rw, cy_ / S + rh], fill=halo)
                # wet-road reflection streak
                ry0 = self.P(0, 0, Z)[1]
                ry1 = ry0 + min(H, 1.1 * self.F / Z)
                g.rectangle([cx_ / S - rw * 0.22, ry0 / S, cx_ / S + rw * 0.22, ry1 / S],
                            fill=(int(75 * br), 6, 5))
            a, b_ = q(X - 0.35, h * 0.97, 0.66), q(X + 0.35, h * 0.93, 0.62)      # third brake light
            d.rectangle([a[0], a[1], b_[0], b_[1]], fill=core)
        # our own hood / dash silhouette at the bottom (POV)
        hood = Image.new("L", (W, H), 0); hd = ImageDraw.Draw(hood)
        hd.ellipse([-W * 0.6, H * 0.875, W * 1.6, H * 1.45], fill=255)
        img.paste((8, 8, 11), (0, 0), hood)
        g.ellipse([W * 0.15 / S, H * 0.885 / S, W * 0.85 / S, H * 0.91 / S], fill=(90, 12, 10))   # taillight reflection on hood
        g1 = glow.filter(ImageFilter.GaussianBlur(5)).resize((W, H), Image.BILINEAR)
        g2 = glow.filter(ImageFilter.GaussianBlur(22)).resize((W, H), Image.BILINEAR)
        a = np.asarray(img).astype(np.float32)
        a += np.asarray(g1).astype(np.float32) * 0.75 + np.asarray(g2).astype(np.float32) * 0.55
        yy = np.arange(H, dtype=np.float32)[:, None, None]
        a += np.exp(-((yy - self.vy) / 120) ** 2) * np.array([70, 26, 14], np.float32)     # smog at horizon
        a *= self.vig
        a = 255 * (a / 255) ** 1.08
        a += np.random.default_rng(int(t * 1000)).normal(0, 6, (H // 2, W // 2, 1)).repeat(2, 0).repeat(2, 1)
        out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        # tense camera: slow push + subtle handheld shake
        s = 1.04 + 0.03 * (t / 2.0)
        sx = 5 * math.sin(t * 13.1) + 3 * math.sin(t * 7.3); sy = 4 * math.sin(t * 11.7 + 1)
        cw, ch = W / s, H / s
        return out.resize((W, H), Image.BICUBIC, box=(W / 2 - cw / 2 + sx, H / 2 - ch / 2 + sy, W / 2 + cw / 2 + sx, H / 2 + ch / 2 + sy))


class HookVideo:
    """Real stock footage of a night/dusk traffic jam, 9:16 crop with slow push-in, moody grade."""
    CLIP = os.path.join(HERE, "..", "stock", "mixkit_28667_highway_heavy_traffic_night.mp4")
    START, FX0, FX1, Z0, Z1 = 1.0, 0.29, 0.35, 1.0, 1.12

    def __init__(self, dur):
        self.dur = dur
        n = int(math.ceil(dur * FPS)) + 2
        probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                                "-of", "csv=p=0", self.CLIP], capture_output=True, text=True).stdout.strip().split(",")
        self.w, self.h = int(probe[0]), int(probe[1])
        raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(self.START), "-i", self.CLIP, "-vf", f"fps={FPS}",
                              "-frames:v", str(n), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        self.frames = np.frombuffer(raw, np.uint8).reshape(-1, self.h, self.w, 3)
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W * 0.7)) ** 2 + ((yy - H * 0.45) / (H * 0.65)) ** 2)
        self.vig = np.clip(1.0 - 0.5 * r ** 2, 0.3, 1)[..., None].astype(np.float32)

    def frame(self, t, beats):
        k = min(len(self.frames) - 1, int(t * FPS))
        src = Image.fromarray(self.frames[k])
        p = min(max(t / self.dur, 0), 1)
        z = self.Z0 + (self.Z1 - self.Z0) * p
        ch = self.h / z; cw = ch * 9 / 16
        cx = (self.FX0 + (self.FX1 - self.FX0) * p) * self.w + 4 * math.sin(t * 13.1) * cw / W
        cy = self.h / 2 + 3 * math.sin(t * 11.7 + 1) * ch / H
        cx = min(max(cx, cw / 2), self.w - cw / 2); cy = min(max(cy, ch / 2), self.h - ch / 2)
        img = src.resize((W, H), Image.LANCZOS, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))
        a = np.asarray(img).astype(np.float32) / 255.0
        a = np.clip((a - 0.5) * 1.12 + 0.5, 0, 1) ** 1.1                       # contrast, a little darker
        a[..., 0] *= 1.06; a[..., 2] *= 0.95                                    # push the reds / brake lights
        pulse = 0.0
        for b in beats:
            if b <= t: pulse = max(pulse, math.exp(-(t - b) * 6))
        a = a * self.vig * (0.86 + 0.08 * pulse)
        a = a * 255 + np.random.default_rng(int(t * 1000)).normal(0, 4, (H // 2, W // 2, 1)).repeat(2, 0).repeat(2, 1)
        return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


# ---------------------------------------------------------------- composition helpers
VIG = None
def vignette(a):
    global VIG
    if VIG is None:
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W * 0.8)) ** 2 + ((yy - H / 2) / (H * 0.75)) ** 2)
        VIG = np.clip(1.0 - 0.28 * r ** 2.2, 0.55, 1)[..., None].astype(np.float32)
    return a * VIG


def light_leak(k, seed):
    """Warm additive leak, k=0..1 strength; drifts across frame."""
    rnd = random.Random(seed)
    cx = W * (0.15 + 0.7 * rnd.random()) + (k - 0.5) * 300
    cy = H * (0.2 + 0.4 * rnd.random())
    yy, xx = np.ogrid[0:H // 4, 0:W // 4]
    r = np.sqrt((xx * 4 - cx) ** 2 + ((yy * 4 - cy) * 0.6) ** 2) / (W * 0.75)
    m = np.exp(-r ** 2 * 2.2)[..., None] * np.array([255, 150, 60], np.float32)
    m = np.asarray(Image.fromarray(np.clip(m, 0, 255).astype(np.uint8)).resize((W, H), Image.BILINEAR)).astype(np.float32)
    return m * k


def motion_blur_y(img, px):
    """Vertical box blur of length px with clamped edges (no wrap-around)."""
    px = int(px)
    if px < 2: return img
    a = np.asarray(img).astype(np.float32)
    h = px // 2
    pad = np.concatenate([np.repeat(a[:1], h + 1, 0), a, np.repeat(a[-1:], h, 0)], 0)
    c = np.cumsum(pad, 0)
    out = (c[px:px + a.shape[0]] - c[:a.shape[0]]) / px
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def radial_zoom_blur(img, amount):
    """Cheap whoosh: average a few progressively scaled copies."""
    if amount < 0.01: return img
    acc = np.asarray(img).astype(np.float32); n = 5
    for i in range(1, n):
        s = 1 + amount * i / n
        z = img.resize((round(W * s), round(H * s)), Image.BILINEAR)
        x0, y0 = (z.width - W) // 2, (z.height - H) // 2
        acc += np.asarray(z.crop((x0, y0, x0 + W, y0 + H))).astype(np.float32)
    return Image.fromarray((acc / n).astype(np.uint8))


# ---------------------------------------------------------------- the reel
class Reel:
    def __init__(self, tl):
        self.cuts, self.end, self.beats = tl["cuts"], tl["end"], tl["beats"]
        assert len(self.cuts) == len(SCENES) + 1, "need hook_end + one cut per scene + end-card start"
        self.hook = HookVideo(tl["cuts"][0] + 0.1)
        self.photos = [Photo(s) for s in SCENES] + [Photo(END)]
        self.starts = [0.0] + self.cuts
        self.stops = self.cuts + [self.end]
        # text
        self.texts = []
        hook_words = layout(HOOK_LINES, FONT_XB, 118, cy=int(H * 0.40))
        self.texts.append(list(zip(hook_words, word_times(len(hook_words), 0.03, self.cuts[0], [0.0] + self.beats))))
        for i, s in enumerate(SCENES):
            ws = layout(s["lines"], FONT_XB, 118, cy=int(H * s.get("ty", TEXT_CY / H)))
            t0, t1 = self.cuts[i], self.stops[i + 1]
            self.texts.append(list(zip(ws, word_times(len(ws), t0 + 0.05, t1, self.beats))))
        self.end_layers = self.build_end_card()

    def build_end_card(self):
        t0, t1 = self.cuts[-1], self.end
        bts = [b for b in self.beats if t0 - 1e-3 <= b < t1] or [t0]
        items = []
        f1 = ImageFont.truetype(FONT_BK, 112)
        title = [Word("WATERFRONT", f1), Word("HIDEAWAY", f1), Word("RANCH", f1)]
        ys = [TEXT_CY - 250, TEXT_CY - 120, TEXT_CY + 10]
        ts = [t0 + 0.06, bts[1] if len(bts) > 1 else t0 + 0.3, bts[1] + (bts[2] - bts[1]) / 2 if len(bts) > 2 else t0 + 0.5]
        for w_, y, t in zip(title, ys, ts):
            items.append((w_, W / 2, y, t))
        loc = Word("LITTLE ELM, TX", ImageFont.truetype(FONT_XB, 50), (255, 214, 150))
        items.append((loc, W / 2, TEXT_CY + 120, bts[2] if len(bts) > 2 else t0 + 0.7))
        # CTA pill
        fcta = ImageFont.truetype(FONT_XB, 46)
        txt = "Book your spot. Link in bio."
        l, t, r, b = fcta.getbbox(txt); tw, th = r - l, b - t
        pw, ph = tw + 110, th + 64
        pad = 40
        pill = Image.new("RGBA", (pw + 2 * pad, ph + 2 * pad), (0, 0, 0, 0))
        sh = Image.new("L", pill.size, 0); ImageDraw.Draw(sh).rounded_rectangle([pad, pad + 8, pad + pw, pad + ph + 8], radius=ph // 2, fill=120)
        pill.putalpha(sh.filter(ImageFilter.GaussianBlur(14)))
        body = Image.new("RGBA", pill.size, (0, 0, 0, 0)); bd = ImageDraw.Draw(body)
        bd.rounded_rectangle([pad, pad, pad + pw, pad + ph], radius=ph // 2, fill=(255, 255, 255, 255))
        bd.text((pad + (pw - tw) / 2 - l, pad + (ph - th) / 2 - t), txt, font=fcta, fill=(20, 52, 68, 255))
        pill.alpha_composite(body)
        cta = Word.__new__(Word); cta.img, cta.w, cta.h, cta.pad = pill, pw, ph, pad
        items.append((cta, W / 2, TEXT_CY + 285, bts[3] if len(bts) > 3 else t0 + 0.9))
        return items

    def scene_at(self, t):
        for i, (a, b) in enumerate(zip(self.starts, self.stops)):
            if a <= t < b: return i
        return len(self.starts) - 1

    def base(self, i, t, extra_zoom=1.0, shift=(0, 0)):
        if i == 0: return self.hook.frame(t, self.beats)
        a, b = self.starts[i], self.stops[i]
        p = (t - a) / (b - a)
        return self.photos[i - 1].frame(min(max(p, 0), 1.08), extra_zoom, shift)

    def render(self, t):
        i = self.scene_at(t)
        a, b = self.starts[i], self.stops[i]
        dt = t - a
        trans = None if i == 0 else (SCENES[i - 1]["trans"] if i - 1 < len(SCENES) else END["trans"])
        leak = 0.0; flash = 0.0
        # outgoing hook whoosh in the last frames before the drop
        if i == 0 and b - t < 0.2:
            k = ease_in(1 - (b - t) / 0.2)
            img = self.base(0, t, )
            img = img.resize((round(W * (1 + 0.5 * k)), round(H * (1 + 0.5 * k))), Image.BILINEAR)
            x0, y0 = (img.width - W) // 2, (img.height - H) // 2
            img = radial_zoom_blur(img.crop((x0, y0, x0 + W, y0 + H)), 0.25 * k)
        elif trans == "flash":
            k = ease_out(dt / 0.45)
            img = self.base(i, t, extra_zoom=1.0 + 0.35 * (1 - k))
            if dt < 0.12: img = radial_zoom_blur(img, 0.18 * (1 - dt / 0.12))
            flash = math.exp(-dt * 9)
        elif trans == "zoom" and dt < 0.30:
            k = ease_out(dt / 0.30)
            img = self.base(i, t, extra_zoom=1.0 + 0.22 * (1 - k))
            if dt < 0.10: img = radial_zoom_blur(img, 0.12 * (1 - k))
            if dt < 0.1:
                prev = self.base(i - 1, t, extra_zoom=1.0 + 0.3 * (dt / 0.1))
                img = Image.blend(prev, img, dt / 0.1)
        elif trans == "slide" and dt < 0.30:
            k = ease_out(dt / 0.30)
            prev = self.base(i - 1, t)
            cur = self.base(i, t)
            off = int(H * (1 - k))
            canvas = prev.copy(); canvas.paste(cur, (0, off))
            img = motion_blur_y(canvas, 90 * (1 - k))
        else:
            img = self.base(i, t)
        if trans == "leak":
            leak = max(0.0, 1 - dt / 0.45) * 0.95
        # leak also bleeds in just before a leak-cut
        nxt = i + 1
        if nxt < len(self.starts) and (SCENES + [END])[nxt - 1]["trans"] == "leak" and b - t < 0.15:
            leak = max(leak, (1 - (b - t) / 0.15) * 0.9)
        a_ = np.asarray(img).astype(np.float32)
        if i > 0: a_ = vignette(a_)
        if leak > 0.01: a_ = 255 - (255 - a_) * (1 - light_leak(leak, i) / 255)   # screen blend
        if i < len(self.starts) - 1:   # soft legibility band behind the caption
            ty = SCENES[i - 1].get("ty", TEXT_CY / H) if i else 0.40
            yy = np.arange(H, dtype=np.float32)[:, None, None] / H
            a_ = a_ * (1 - 0.28 * np.exp(-((yy - ty) / 0.09) ** 2))
        if i == len(self.starts) - 1:   # end card: darken for legibility
            yy = np.arange(H, dtype=np.float32)[:, None, None] / H
            band = 1 - 0.45 * np.exp(-((yy - TEXT_CY / H) / 0.22) ** 2)
            a_ = a_ * band * 0.92
        if i > 0:   # fine film grain: hides JPEG banding in skies, keeps photos feeling consistent
            a_ = a_ + np.random.default_rng(int(t * 1000)).normal(0, 3.2, (H // 2, W // 2, 1)).astype(np.float32).repeat(2, 0).repeat(2, 1)
        if flash > 0.01: a_ = a_ + (255 - a_) * flash
        img = Image.fromarray(np.clip(a_, 0, 255).astype(np.uint8)).convert("RGBA")
        # text
        if i < len(self.texts):
            for (wd, cx, cy), tw in self.texts[i]:
                paste_word(img, wd, cx, cy, (t - tw) / 0.22)
        else:
            for wd, cx, cy, tw in self.end_layers:
                paste_word(img, wd, cx, cy, (t - tw) / 0.22, scale_from=0.7)
        fade = min(1.0, max(0.0, (self.end - t) / 0.35))
        out = img.convert("RGB")
        if fade < 1:
            out = Image.fromarray((np.asarray(out).astype(np.float32) * fade).astype(np.uint8))
        return out


def main():
    tl = json.load(open(sys.argv[1]))
    reel = Reel(tl)
    if sys.argv[2] == "--stills":
        od = os.path.join(HERE, "..", "out", "stills"); os.makedirs(od, exist_ok=True)
        for s in sys.argv[3:]:
            p = os.path.join(od, f"still_{float(s):05.2f}s.png"); reel.render(float(s)).save(p); print(p)
        return
    out = sys.argv[2]
    n = int(round(tl["end"] * FPS))
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow",
                           "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(FPS), "-movflags", "+faststart", out],
                          stdin=subprocess.PIPE)
    for f in range(n):
        ff.stdin.write(reel.render(f / FPS).tobytes())
        if f % 60 == 0: print(f"frame {f}/{n}", flush=True)
    ff.stdin.close(); ff.wait(); print("wrote", out)


if __name__ == "__main__":
    main()
