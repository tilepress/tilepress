from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
BG = (247, 246, 242)        # #f7f6f2
WHITE = (255, 255, 255)
INK = (17, 17, 17)          # #111111
INK2 = (94, 92, 86)         # #5e5c56
INK3 = (138, 135, 127)      # #8a877f
LINE = (226, 224, 216)      # #e2e0d8
VERM = (200, 75, 49)        # #c84b31
PALE = (233, 231, 224)      # #e9e7e0
GREY_L = (217, 215, 208)    # #d9d7d0
GREY_M = (168, 165, 158)    # #a8a59e

def load_font(candidates, size):
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

serif_bold = load_font([r"C:\Windows\Fonts\georgia.ttf", r"C:\Windows\Fonts\times.ttf"], 72)
serif_sm = load_font([r"C:\Windows\Fonts\georgia.ttf", r"C:\Windows\Fonts\times.ttf"], 34)
serif_stamp = load_font([r"C:\Windows\Fonts\georgiab.ttf", r"C:\Windows\Fonts\georgia.ttf"], 54)
sans = load_font([r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"], 25)
mono = load_font([r"C:\Windows\Fonts\consola.ttf", r"C:\Windows\Fonts\cour.ttf"], 17)
mono_sm = load_font([r"C:\Windows\Fonts\consola.ttf", r"C:\Windows\Fonts\cour.ttf"], 15)

img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img)

# Crisp outer frame hairline
draw.rectangle([32, 32, W - 32, H - 32], outline=LINE, width=2)

# Top brand bar line
draw.line([32, 118, W - 32, 118], fill=LINE, width=2)

# 3x3 Logo mark at top-left
lx, ly, tile, gap = 78, 54, 12, 4
logo_colors = [
    [INK, INK, GREY_L],
    [GREY_L, VERM, INK],
    [INK, GREY_M, PALE]
]
for r in range(3):
    for c in range(3):
        x0 = lx + c * (tile + gap)
        y0 = ly + r * (tile + gap)
        draw.rounded_rectangle([x0, y0, x0 + tile, y0 + tile], radius=2, fill=logo_colors[r][c])

draw.text((lx + 60, ly + 4), "TilePress", font=serif_sm, fill=INK)
draw.text((W - 235, ly + 15), "tilepress.app", font=mono, fill=INK2)

# Kicker with vermilion dot
draw.ellipse([78, 178, 90, 190], fill=VERM)
draw.text((104, 174), "ZERO-KNOWLEDGE  ·  AUTO-EXPIRING  ·  15 MB POOL", font=mono, fill=INK2)

# Main serif headline
draw.text((78, 224), "Send it once.", font=serif_bold, fill=INK)
draw.text((78, 304), "Leave no trace.", font=serif_bold, fill=INK)

# Subtitle
draw.text((78, 412), "Encrypted notes, screenshots, and short clips — keys stay", font=sans, fill=INK2)
draw.text((78, 448), "inside your URL #fragment and never touch the server.", font=sans, fill=INK2)

# Right side rubber stamp seal (double ring)
cx, cy = 965, 322
draw.ellipse([cx - 122, cy - 122, cx + 122, cy + 122], fill=BG, outline=VERM, width=6)
draw.ellipse([cx - 106, cy - 106, cx + 106, cy + 106], outline=VERM, width=2)
draw.ellipse([cx - 72, cy - 72, cx + 72, cy + 72], outline=VERM, width=2)

# Center stamp label
bbox = draw.textbbox((0, 0), "24", font=serif_stamp)
tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
draw.text((cx - tw // 2, cy - 42), "24", font=serif_stamp, fill=VERM)
ub = draw.textbbox((0, 0), "HOURS MAX", font=mono_sm)
draw.text((cx - (ub[2] - ub[0]) // 2, cy + 20), "HOURS MAX", font=mono_sm, fill=VERM)

# Top & bottom subtle text inside stamp ring
tb = draw.textbbox((0, 0), "BURN ON READ", font=mono_sm)
draw.text((cx - (tb[2] - tb[0]) // 2, cy - 95), "BURN ON READ", font=mono_sm, fill=VERM)
bb = draw.textbbox((0, 0), "AES-GCM", font=mono_sm)
draw.text((cx - (bb[2] - bb[0]) // 2, cy + 78), "AES-GCM", font=mono_sm, fill=VERM)

# Bottom footer hairline strip
draw.line([32, 536, W - 32, 536], fill=LINE, width=2)
draw.text((78, 558), "01 / KEYS STAY IN #HASH", font=mono_sm, fill=INK2)
draw.text((430, 558), "02 / RAM-ONLY BURN NOTES", font=mono_sm, fill=INK2)
draw.text((800, 558), "03 / LIVE WEBRTC P2P", font=mono_sm, fill=INK2)

out = r"C:\Users\faruk\.gemini\antigravity\brain\d4b1c39b-b2fd-4a52-8240-4493a60a77c3\scratch\tilepress-server\public\og.png"
img.save(out, "PNG", optimize=True)
print("Saved", out, os.path.getsize(out), "bytes")
