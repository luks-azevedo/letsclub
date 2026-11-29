"""Prepara as imagens do site a partir de ../materiais-letsclub.

Uso:  python scripts/prepare-images.py <pasta-dos-recortes>
Os recortes (cassia2-cut.png, equipe-cut.png) vêm de `npx hyperframes remove-background`.
Saída: src/assets/img/ (imagens processadas pelo Astro) e public/ (logo, favicon).

PROVISÓRIO: as fotos de origem são prints do Instagram (~540 px). Rode de novo quando chegarem os originais.
"""
import sys
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
MAT = ROOT.parent / "materiais-letsclub"
CUTS = Path(sys.argv[1])
OUT = ROOT / "src/assets/img"
PUB = ROOT / "public"
OUT.mkdir(parents=True, exist_ok=True)
(PUB / "images").mkdir(parents=True, exist_ok=True)


def read(p):
    img = cv2.imread(str(p), cv2.IMREAD_UNCHANGED)
    if img is None:
        raise SystemExit(f"não abriu {p}")
    return img


def save(name, img, q=92):
    path = OUT / name
    if name.endswith(".png"):
        cv2.imwrite(str(path), img)
    else:
        cv2.imwrite(str(path), img, [cv2.IMWRITE_JPEG_QUALITY, q])
    print("ok", path.name, img.shape[1], "x", img.shape[0])


# 1) Logo sobre preto → PNG transparente (alpha = canal mais forte, cor "despremultiplicada")
logo = read(MAT / "logo/logo.jpg")[:, :, :3].astype(np.float32)
alpha = logo.max(axis=2)
alpha = np.clip((alpha - 18) / (255 - 18), 0, 1)
rgb = np.where(alpha[..., None] > 0.02, logo / np.maximum(alpha[..., None], 1e-3), 0)
rgba = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype(np.uint8)
ys, xs = np.where(alpha > 0.1)
full = rgba[ys.min() - 8 : ys.max() + 8, xs.min() - 8 : xs.max() + 8]
cv2.imwrite(str(PUB / "images/letsclub-logo.png"), full)
icon = rgba[150:432, 400:684]  # arco com o foguete
iy, ix = np.where(icon[:, :, 3] > 25)
icon = icon[iy.min() - 4 : iy.max() + 4, ix.min() - 4 : ix.max() + 4]
cv2.imwrite(str(PUB / "images/letsclub-icon.png"), icon)
word = rgba[455:880, 270:800]
wy, wx = np.where(word[:, :, 3] > 25)
word = word[wy.min() - 4 : wy.max() + 4, wx.min() - 4 : wx.max() + 4]
cv2.imwrite(str(PUB / "images/letsclub-wordmark.png"), word)
print("ok logo / ícone / nome")

# 2) Hero: fundo sem a atleta (inpaint), dessaturado e escuro
src = read(MAT / "fotos/cassia2.png")[:, :, :3]
cut = read(CUTS / "cassia2-cut.png")
a = cut[:, :, 3]
mask = (a > 20).astype(np.uint8) * 255
mask = cv2.dilate(mask, np.ones((25, 25), np.uint8))
# indicador do carrossel do Instagram (bolinhas embaixo e seta) também sai
mask[648:677, 200:310] = 255
mask[322:352, 470:507] = 255
mask[640:677, 0:40] = 255
bg = cv2.inpaint(src, mask, 9, cv2.INPAINT_TELEA)
bg = cv2.GaussianBlur(bg, (0, 0), 1.2)
gray = cv2.cvtColor(bg, cv2.COLOR_BGR2GRAY).astype(np.float32)
toned = np.dstack([gray * 0.92, gray * 0.95, gray * 1.0])  # leve frio
toned = np.clip((toned - 8) * 0.92, 0, 255).astype(np.uint8)
save("hero-bg.jpg", toned, 90)
# atleta: recorte com borda suavizada; o indicador do Instagram sai do alfa
runner = cut.copy()
runner[640:677, :, 3] = np.where(runner[640:677, :, 3] > 0, runner[640:677, :, 3], 0)
ry, rx = np.where(runner[:, :, 3] > 10)
runner = runner[ry.min() : ry.max() + 1, rx.min() : rx.max() + 1]
save("hero-runner.png", runner)

# 3) Trio (Maria, Cássia, Pedro) recortado
team = read(CUTS / "equipe-cut.png")
team[:, :, 3] = np.where(team[:, :, 3] > 12, team[:, :, 3], 0)
# remove o "logo" e o título do post que sobraram no topo
team[:150, :, 3] = 0
ty, tx = np.where(team[:, :, 3] > 30)
team = team[ty.min() : ty.max() + 1, tx.min() : tx.max() + 1]
save("team-cut.png", team)

# 4) Fotos dos treinadores (metade com foto dos posts, sem o texto)
for name, x2 in [("pedro", 212), ("maria", 212), ("cassia", 212)]:
    p = read(MAT / f"fotos/{name}.png")[:, :, :3]
    crop = p[0:640, 0:x2].copy()
    cm = np.zeros(crop.shape[:2], np.uint8)
    cm[316:356, 0:36] = 255  # seta do carrossel
    crop = cv2.inpaint(crop, cm, 7, cv2.INPAINT_TELEA)
    save(f"coach-{name}.jpg", crop)

# 5) Eventos / comunidade
flag = read(MAT / "fotos/Captura de tela 2026-11-29 192012.png")[:, :, :3]
fm = np.zeros(flag.shape[:2], np.uint8)
fm[318:350, 0:30] = 255
fm[318:350, 470:502] = 255
fm[640:673, 0:40] = 255
flag = cv2.inpaint(flag, fm, 7, cv2.INPAINT_TELEA)
save("evento-bandeira.jpg", flag[0:645])
rio = read(MAT / "fotos/maratona do rj 2016.png")[:, :, :3]
save("evento-rio.jpg", rio[95:540, 0:542])
cm = np.zeros(src.shape[:2], np.uint8)
cm[648:677, 200:310] = 255
cm[322:352, 470:507] = 255
cm[640:677, 0:40] = 255
save("evento-chegada.jpg", cv2.inpaint(src, cm, 7, cv2.INPAINT_TELEA)[0:645])

# 6) Logos dos parceiros (recorte do post de cupom)
partners = {
    "b2online": "b2online.png",
    "jeitoleve": "jeitoleve.png",
    "julioborba": "julioborba.png",
    "lenkshop": "lenk shop.png",
    "liquidz": "liquidiz.png",
    "saojose": "sao jose.png",
    "vivafitness": "viva fitness.png",
}
for key, f in partners.items():
    p = read(MAT / "fotos" / f)[:, :, :3]
    h, w = p.shape[:2]
    cx = w // 2
    crop = p[105:275, cx - 150 : cx + 150]
    save(f"parceiro-{key}.jpg", crop)
