import sys, os
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(__file__))
from scenes import SCENES, END
P = os.path.join(os.path.dirname(__file__), "..", "photos")
F = os.path.join(os.path.dirname(__file__), "..", "fonts", "Montserrat-ExtraBold.ttf")
fb, fs = ImageFont.truetype(F, 30), ImageFont.truetype(F, 20)
def crop_box(w, h, f, z):
    bw, bh = (h * 9 / 16, h) if w / h > 9 / 16 else (w, w * 16 / 9)
    cw, ch = bw / z, bh / z
    cx = min(max(f[0] * w, cw / 2), w - cw / 2); cy = min(max(f[1] * h, ch / 2), h - ch / 2)
    return (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
items = [("1. Hook", None, "drawn in code: jammed highway at dusk")]
for i, s in enumerate(SCENES):
    items.append((f"{i+2}. " + " / ".join(" ".join(l) for l in s["lines"]), s, s["photo"]))
items.append(("10. End card", END, END["photo"]))
TW, TH, CW = 560, 420, 236
rowh = TH + 70
sheet = Image.new("RGB", (2 * (TW + CW + 60) + 20, ((len(items) + 1) // 2) * rowh + 90), (18, 18, 22))
d = ImageDraw.Draw(sheet)
d.text((24, 24), "Waterfront Hideaway Ranch reel: photo picks (red box = 9:16 crop at start, yellow = end)", font=fb, fill="white")
for k, (label, s, src) in enumerate(items):
    x = 20 + (k % 2) * (TW + CW + 60); y = 90 + (k // 2) * rowh
    d.text((x, y), label, font=fb, fill=(255, 210, 120))
    d.text((x, y + 38), src, font=fs, fill=(170, 170, 180))
    if s is None:
        hp = os.path.join(P, "..", "out", "stills", "preview_1_hook.png")
        if os.path.exists(hp):
            hi = Image.open(hp).convert("RGB"); hi = hi.resize((int((TH - 10) * 9 / 16), TH - 10)); sheet.paste(hi, (x, y + 66))
        continue
    im = Image.open(os.path.join(P, s["photo"])).convert("RGB"); w, h = im.size
    sc = min(TW / w, (TH - 10) / h); th = im.resize((int(w * sc), int(h * sc)))
    sheet.paste(th, (x, y + 66))
    for f, z, col in ((s["f0"], s["z0"], (255, 60, 60)), (s["f1"], s["z1"], (255, 230, 0))):
        b = crop_box(w, h, f, z); d.rectangle([x + b[0] * sc, y + 66 + b[1] * sc, x + b[2] * sc, y + 66 + b[3] * sc], outline=col, width=3)
    b = crop_box(w, h, s["f0"], s["z0"]); c = im.crop(tuple(map(int, b))).resize((CW, int(CW * 16 / 9)))
    c = c.resize((int(CW * (TH - 10) / c.height), TH - 10)); sheet.paste(c, (x + TW + 20, y + 66))
out = os.path.join(P, "contact_sheet.jpg"); sheet.save(out, quality=90); print(out, sheet.size)
