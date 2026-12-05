# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 11 · 캐릭터 디자인편", "주문서에서 2면도까지", ["teacher", "haru", "sia", "moa", "doctor"]),
 ("og_01", "cover_01", "1부 주문서와 순서", "여섯 단계·주문서·꼬마 시안·회색 소체", ["teacher", "jupanbot", "fruitfly"]),
 ("og_02", "cover_02", "2부 실루엣", "검게 칠해도 누군지·튀는 곳 하나", ["haru", "teacher", "jupanbot"]),
 ("og_03", "cover_03", "3부 조형 정리", "형태만·가중 점수·성격을 형태로", ["moa", "teacher", "jupanbot"]),
 ("og_04", "cover_04", "4부 색 세 가지", "70·25·5·대표색·밝기", ["sia", "teacher", "jupanbot"]),
 ("og_05", "cover_05", "5부 2면도와 자세", "뒷모습·빈 곳·자세·각도", ["doctor", "teacher", "jupanbot"]),
 ("og_06", "cover_06", "6부 실패 사례 실험실", "캐릭터 디자인 실패 8종", ["fruitfly", "teacher", "jupanbot"]),
 ("og_07", "cover_07", "7부 실전 연습장", "주문서·실루엣·3색·2면도", ["haru", "moa", "fruitfly"]),
 ("og_08", "cover_08", "8부 다음 버전 — Then → Now", "지킬 것·메아리 디테일·팔과 손·v1과 v2", ["haru", "moa", "doctor"]),
 ("og_09", "cover_09", "9부 런웨이 — AI에게 건네는 드로잉 규칙", "규칙 카드·두 세트·심사·최종 프롬프트", ["haru", "sia", "moa"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
