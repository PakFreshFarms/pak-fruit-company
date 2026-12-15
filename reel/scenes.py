# Scene plan: photo, 9:16 crop focus (normalized centre at start -> end), zoom start -> end, text lines.
HOOK_LINES = [["POV:", "you", "traded"], ["Dallas", "traffic..."]]
SCENES = [
    dict(key="for_this",  photo="hero_sunset_lake-1.jpg", f0=(0.47, 0.52), f1=(0.49, 0.53), z0=1.00, z1=1.14,
         lines=[["...for", "this."]], trans="flash"),
    dict(key="coffee",    photo="shore_chairs-1.jpg",     f0=(0.44, 0.55), f1=(0.58, 0.55), z0=1.00, z1=1.06,
         lines=[["Morning", "coffee"], ["by", "the", "water"]], trans="zoom"),
    dict(key="fishing",   photo="pillar_fishing.jpg",     f0=(0.50, 0.50), f1=(0.50, 0.46), z0=1.12, z1=1.00,
         lines=[["Fishing", "right"], ["from", "the", "shore"]], trans="slide", ty=0.235),
    dict(key="kayak",     photo="pillar_lake.jpg",        f0=(0.40, 0.55), f1=(0.62, 0.55), z0=1.00, z1=1.04,
         lines=[["Kayak"], ["before", "work"]], trans="leak"),
    dict(key="wifi",      photo="hero_rv_pink-1.jpg",     f0=(0.30, 0.55), f1=(0.46, 0.55), z0=1.02, z1=1.10,
         lines=[["Yes,", "the", "WiFi"], ["is", "fiber"]], trans="zoom"),
    dict(key="firepit",   photo="pillar_evening.jpg",     f0=(0.60, 0.48), f1=(0.60, 0.52), z0=1.00, z1=1.12,
         lines=[["Fire", "pit"], ["nights"]], trans="leak"),
    dict(key="dog",       photo="dogpark_v2.jpg",         f0=(0.36, 0.55), f1=(0.36, 0.70), z0=1.00, z1=1.15,
         lines=[["The", "dog"], ["approves"]], trans="slide"),
    dict(key="cabin",     photo="c2_ext-1.jpg",           f0=(0.50, 0.50), f1=(0.50, 0.56), z0=1.00, z1=1.10,
         lines=[["Or", "skip", "the", "RV."], ["Grab", "a", "cabin."]], trans="zoom", ty=0.30),
]
END = dict(key="end", photo="aerial_lake.jpg", f0=(0.47, 0.5), f1=(0.53, 0.5), z0=1.10, z1=1.00, trans="leak")
