"""Turns photos into soft watercolour + ink illustrations for page backgrounds.

Usage: python3 scripts/make-illustrations.py   (needs: pip install opencv-python-headless)
Sources are read from public/assets/photos/originals and never modified.
"""
import cv2
import numpy as np
from pathlib import Path

SRC = Path('public/assets/photos/originals')
OUT = Path('public/assets/illustrations')
PAGES = {
    'opening': 'WhatsApp Image 2026-12-15 at 8.38.42 PM.jpeg',
    'quiz': 'WhatsApp Image 2026-12-15 at 8.36.03 PM.jpeg',
    'gallery': 'WhatsApp Image 2026-12-15 at 7.56.53 PM (1).jpeg',
    'voice': 'WhatsApp Image 2026-12-15 at 7.56.54 PM.jpeg',
    'timeline': 'WhatsApp Image 2026-12-14 at 11.39.20 PM.jpeg',
    'gifts': 'WhatsApp Image 2026-12-15 at 8.34.24 PM.jpeg',
    'letter': 'WhatsApp Image 2026-12-14 at 11.39.20 PM (1).jpeg',
}


def illustrate(img):
    h, w = img.shape[:2]
    scale = 1400 / max(h, w)
    img = cv2.resize(img, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)
    # Watercolour: flatten detail into soft painted regions.
    paint = cv2.stylization(img, sigma_s=70, sigma_r=0.35)
    paint = cv2.bilateralFilter(paint, 9, 60, 60)
    # Ink: thin, slightly broken pencil lines.
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    gray = cv2.GaussianBlur(gray, (0, 0), 1.6)
    edges = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, 11, 7)
    edges = cv2.GaussianBlur(edges, (3, 3), 0).astype(np.float32) / 255
    ink = 0.7 + 0.3 * edges  # 1 = no line, darker = line
    out = paint.astype(np.float32) * ink[..., None]
    # Gentle rose-gold grade to sit in the midnight palette.
    hsv = cv2.cvtColor(np.clip(out, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] *= 0.82
    out = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32)
    tint = np.array([196, 184, 246], np.float32)  # BGR of #f6b8c4
    out = out * 0.86 + tint * 0.14
    return np.clip(out, 0, 255).astype(np.uint8)


OUT.mkdir(parents=True, exist_ok=True)
for page, name in PAGES.items():
    img = cv2.imread(str(SRC / name))
    assert img is not None, name
    cv2.imwrite(str(OUT / f'{page}.jpg'), illustrate(img), [cv2.IMWRITE_JPEG_QUALITY, 78, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    print(page, (OUT / f'{page}.jpg').stat().st_size // 1024, 'KB')
