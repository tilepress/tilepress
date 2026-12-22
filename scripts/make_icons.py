from PIL import Image, ImageDraw
import os

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "public"))

def render_icon(size, out_name):
    # Supersample 4x for razor-sharp anti-aliasing
    S = size * 4
    img = Image.new("RGBA", (S, S), (4, 21, 29, 255))
    px = img.load()
    for y in range(S):
        t = y / S
        r = int(5 + (13 - 5) * t)
        g = int(28 + (61 - 28) * t)
        b = int(38 + (74 - 38) * t)
        for x in range(S):
            px[x, y] = (r, g, b, 255)

    draw = ImageDraw.Draw(img)
    pad = int(S * 0.04)
    rad = int(S * 0.25)
    # Subtle teal rim inside square/rounded frame
    draw.rounded_rectangle([pad, pad, S - pad, S - pad], radius=rad, outline=(79, 219, 200, 145), width=max(2, int(S * 0.032)))

    # Document outline with folded top-right corner
    x0, y0 = int(S * 0.30), int(S * 0.24)
    x1, y1 = int(S * 0.70), int(S * 0.76)
    fold = int(S * 0.14)
    sw = max(2, int(S * 0.052))
    teal = (79, 219, 200, 255)
    coral = (255, 116, 92, 255)

    pts = [(x0, y0 + fold), (x0, y0), (x1 - fold, y0), (x1, y0 + fold), (x1, y1), (x0, y1), (x0, y0 + fold)]
    draw.line(pts, fill=teal, width=sw, joint="curve")
    draw.line([(x1 - fold, y0), (x1 - fold, y0 + fold), (x1, y0 + fold)], fill=teal, width=max(2, int(sw * 0.85)), joint="curve")

    # Warm coral seal dot inside
    cx, cy = S // 2, int(S * 0.56)
    cr = int(S * 0.075)
    draw.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=coral)

    final = img.resize((size, size), Image.Resampling.LANCZOS).convert("RGB")
    out_path = os.path.join(ROOT, out_name)
    final.save(out_path, "PNG", optimize=True)
    print(f"Saved {out_path} ({os.path.getsize(out_path)} bytes)")

render_icon(180, "apple-touch-icon.png")
render_icon(192, "icon-192.png")
render_icon(512, "icon-512.png")
