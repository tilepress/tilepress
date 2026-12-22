from PIL import Image, ImageDraw
import os

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "public"))

def draw_t_tiles(size, out_name, bg=True, padding=0.14):
    # Supersample 4x for razor-sharp anti-aliased rotated tile
    S = size * 4
    if bg:
        img = Image.new("RGBA", (S, S), (4, 21, 29, 255))
        px = img.load()
        for y in range(S):
            t = y / S
            r = int(5 + (12 - 5) * t)
            g = int(28 + (56 - 28) * t)
            b = int(38 + (68 - 38) * t)
            for x in range(S):
                px[x, y] = (r, g, b, 255)
    else:
        img = Image.new("RGBA", (S, S), (0, 0, 0, 0))

    draw = ImageDraw.Draw(img)
    teal = (79, 209, 197, 255)
    coral = (255, 116, 92, 255)

    inner = S * (1 - 2 * padding)
    ox = S * padding
    oy = S * padding
    unit = inner / 112.0  # matches 128 viewBox span (8..120 = 112)
    tile = 34 * unit
    rad = int(10 * unit)
    gap = 39 * unit

    for (gx, gy) in [(0, 0), (1, 0), (2, 0), (1, 1), (1, 2)]:
        x0 = ox + gx * gap
        y0 = oy + gy * gap
        draw.rounded_rectangle([x0, y0, x0 + tile, y0 + tile], radius=rad, fill=teal)

    # Rotated coral tile (+14 deg around bottom-right cell center)
    ct = int(33 * unit)
    pad_t = int(ct * 0.25)
    t_img = Image.new("RGBA", (ct + pad_t * 2, ct + pad_t * 2), (0, 0, 0, 0))
    td = ImageDraw.Draw(t_img)
    td.rounded_rectangle([pad_t, pad_t, pad_t + ct, pad_t + ct], radius=rad, fill=coral)
    rot = t_img.rotate(-14, resample=Image.Resampling.BICUBIC)
    cx = int(ox + 2 * gap + tile / 2)
    cy = int(oy + 2 * gap + tile / 2)
    img.alpha_composite(rot, (cx - rot.width // 2, cy - rot.height // 2))

    final = img.resize((size, size), Image.Resampling.LANCZOS)
    if bg:
        final = final.convert("RGB")
    out_path = os.path.join(ROOT, out_name)
    final.save(out_path, "PNG", optimize=True)
    print(f"Saved {out_path} ({os.path.getsize(out_path)} bytes)")

draw_t_tiles(180, "apple-touch-icon.png", bg=True, padding=0.16)
draw_t_tiles(192, "icon-192.png", bg=True, padding=0.16)
draw_t_tiles(512, "icon-512.png", bg=True, padding=0.16)
draw_t_tiles(512, "github-avatar.png", bg=True, padding=0.18)
