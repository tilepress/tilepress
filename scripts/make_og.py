from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630

def load_font(candidates, size):
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def lerp(a, b, t):
    return int(a + (b - a) * t)

# Deep Midnight Ocean diagonal gradient canvas
base = Image.new("RGB", (W, H), (4, 21, 29))
px = base.load()
c0, c1, c2 = (4, 21, 29), (7, 34, 44), (11, 49, 60)
for y in range(H):
    ty = y / H
    for x in range(W):
        tx = x / W
        t = min(1.0, max(0.0, ty * 0.72 + tx * 0.28))
        if t < 0.5:
            k = t / 0.5
            px[x, y] = (lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k))
        else:
            k = (t - 0.5) / 0.5
            px[x, y] = (lerp(c1[0], c2[0], k), lerp(c1[1], c2[1], k), lerp(c1[2], c2[2], k))

img = base.convert("RGBA")

# Translucent ambient radial glows
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
for r in range(420, 0, -6):
    a = int(38 * ((1 - r / 420) ** 2))
    gd.ellipse([260 - r, 150 - r, 260 + r, 150 + r], fill=(20, 184, 166, a))
for r in range(360, 0, -6):
    a = int(32 * ((1 - r / 360) ** 2))
    gd.ellipse([980 - r, 480 - r, 980 + r, 480 + r], fill=(14, 165, 164, a))
for r in range(260, 0, -6):
    a = int(20 * ((1 - r / 260) ** 2))
    gd.ellipse([960 - r, 190 - r, 960 + r, 190 + r], fill=(255, 116, 92, a))
img = Image.alpha_composite(img, glow)

# Fonts
sans_bold = load_font([r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"], 64)
sans_semi = load_font([r"C:\Windows\Fonts\seguisb.ttf", r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"], 30)
sans_body = load_font([r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"], 23)
sans_sm = load_font([r"C:\Windows\Fonts\seguisb.ttf", r"C:\Windows\Fonts\segoeui.ttf"], 18)
mono_sm = load_font([r"C:\Windows\Fonts\consola.ttf", r"C:\Windows\Fonts\cour.ttf"], 16)

INK = (242, 248, 250, 255)      # #f2f8fa
INK2 = (165, 195, 203, 255)     # #a5c3cb
TEAL = (79, 219, 200, 255)      # #4fdbc8
CORAL = (255, 116, 92, 255)     # #ff745c
CORAL_INK = (42, 10, 4, 255)

# Translucent UI glass layer (properly alpha-composited)
glass = Image.new("RGBA", (W, H), (0, 0, 0, 0))
od = ImageDraw.Draw(glass)

# Subtle outer glass frame
od.rounded_rectangle([30, 30, W - 30, H - 30], radius=28, fill=(255, 255, 255, 10), outline=(255, 255, 255, 32), width=2)

# Brand mark (new T-tile mark)
bx, by = 76, 68
od.rounded_rectangle([bx, by, bx + 48, by + 48], radius=14, fill=(20, 184, 166, 22), outline=(79, 219, 200, 90), width=1)

# Right side decorative frosted glass mini-card
cx0, cy0, cx1, cy1 = 804, 160, 1122, 468
od.rounded_rectangle([cx0, cy0, cx1, cy1], radius=26, fill=(255, 255, 255, 15), outline=(255, 255, 255, 42), width=2)
# Dropzone inside mini-card
od.rounded_rectangle([cx0 + 24, cy0 + 24, cx1 - 24, cy0 + 166], radius=18, fill=(4, 21, 29, 108), outline=(79, 219, 200, 96), width=2)
# Coral icon circle
mx, my = (cx0 + cx1) // 2, cy0 + 80
od.ellipse([mx - 26, my - 26, mx + 26, my + 26], fill=(255, 116, 92, 44), outline=(255, 116, 92, 110), width=2)
# Mini options bar
od.rounded_rectangle([cx0 + 24, cy0 + 186, cx1 - 24, cy0 + 222], radius=10, fill=(255, 255, 255, 12), outline=(255, 255, 255, 28), width=1)
# Bottom divider line
od.line([76, 520, W - 76, 520], fill=(255, 255, 255, 26), width=1)

img = Image.alpha_composite(img, glass)

# Crisp opaque foreground layer
draw = ImageDraw.Draw(img)

# Brand logo icon details (T-tile mark)
tx0, ty0, tw, tg, tr = bx + 9, by + 9, 9, 10.5, 3
for (gx, gy) in [(0, 0), (1, 0), (2, 0), (1, 1), (1, 2)]:
    draw.rounded_rectangle([tx0 + gx * tg, ty0 + gy * tg, tx0 + gx * tg + tw, ty0 + gy * tg + tw], radius=tr, fill=TEAL)
draw.rounded_rectangle([tx0 + 2 * tg + 1, ty0 + 2 * tg + 1, tx0 + 2 * tg + tw + 1, ty0 + 2 * tg + tw + 1], radius=tr, fill=CORAL)
draw.text((bx + 62, by + 6), "TilePress", font=sans_semi, fill=INK)
draw.text((W - 216, by + 14), "tilepress.app", font=mono_sm, fill=TEAL)

# Mini-card upload arrow + label
draw.line([mx, my + 10, mx, my - 10], fill=CORAL, width=3)
draw.line([mx - 8, my - 2, mx, my - 10], fill=CORAL, width=3)
draw.line([mx + 8, my - 2, mx, my - 10], fill=CORAL, width=3)
lbl = "Any file or note"
lw = draw.textbbox((0, 0), lbl, font=sans_sm)[2]
draw.text((mx - lw // 2, cy0 + 122), lbl, font=sans_sm, fill=INK2)

draw.text((cx0 + 40, cy0 + 195), "1h · deletes on read", font=mono_sm, fill=INK2)

# Mini coral CTA pill
draw.rounded_rectangle([cx0 + 24, cy0 + 238, cx1 - 24, cy0 + 282], radius=22, fill=CORAL)
cta = "Create share link"
cw = draw.textbbox((0, 0), cta, font=sans_sm)[2]
cx_txt = (cx0 + cx1 - cw - 20) // 2
draw.text((cx_txt, cy0 + 249), cta, font=sans_sm, fill=CORAL_INK)
ax, ay = cx_txt + cw + 10, cy0 + 261
draw.line([ax, ay, ax + 14, ay], fill=CORAL_INK, width=2)
draw.line([ax + 9, ay - 5, ax + 14, ay], fill=CORAL_INK, width=2)
draw.line([ax + 9, ay + 5, ax + 14, ay], fill=CORAL_INK, width=2)

# Left side main headline & subtitle
draw.text((76, 174), "Share straight from", font=sans_bold, fill=INK)
draw.text((76, 250), "your device,", font=sans_bold, fill=INK)
draw.text((76, 326), "without a trace.", font=sans_bold, fill=TEAL)

draw.text((76, 422), "Zero-knowledge encrypted notes, files up to 15 MB,", font=sans_body, fill=INK2)
draw.text((76, 456), "and unlimited direct P2P transfer. No sign-up, zero ads.", font=sans_body, fill=INK2)

# Bottom trust pills strip
pills = [
    ("Key only in link", TEAL),
    ("Vanishes on read", CORAL),
    ("Direct WebRTC P2P", TEAL),
    ("CLI & MCP ready", TEAL),
]
px_cur = 76
for label, dot_col in pills:
    draw.ellipse([px_cur, 553, px_cur + 10, 563], fill=dot_col)
    draw.text((px_cur + 18, 545), label, font=sans_sm, fill=INK2)
    px_cur += 256

out = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "public", "og.png"))
img.convert("RGB").save(out, "PNG", optimize=True)
print("Saved", out, os.path.getsize(out), "bytes")