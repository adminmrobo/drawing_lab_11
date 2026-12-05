# -*- coding: utf-8 -*-
"""그림 요청 꾸러미(docs/image_requests) 생성 — 11 캐릭터 디자인편. python3 build/make_requests.py
페이지의 A·B 프롬프트와 본문 그림 설명도 여기서 가져간다(이 파일이 원본).
그림 하나 = PROMPTS[키] = (파일 이름, 페이지, 쓰는 곳, 그림 설명, 프롬프트, 화풍)"""
import os, csv, sys, zipfile
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "docs", "image_requests")
from content_a import P1, P2, P3
from content_b import P4, P5, P6, FAILS
from content_c import PN
from content_d import PR
import model
import rules

MODELS = model.MODELS
PIX = "Art style (required, always): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.\nMatch the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.\nBright daytime laboratory mood, soft natural sunlight through large windows, clean white walls, light lavender, mint and pink accents."
ANI = "Art style: high-quality anime character-design illustration, clean confident lineart, flat colors or light two-tone cel shading, natural adult proportions (about seven heads tall for people).\nMatch the attached reference images exactly (face shape, hair color, identity marks). Haru, Sia and Moa are adults in their twenties; the Drawing Teacher is a woman in her late thirties; the Professor is an adult man in his thirties."
END = "No text, no letters, no numbers, no logos, no watermark, no speech bubbles, no revealing clothing, not childlike, no school uniform, not resembling any famous character or any real person."
ENDC = "No text, no letters, no numbers, no logos, no weapons, no alcohol, no blood, no real brands."
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); bottom-left corner plain and bright."
CH = {k: f"{n} ({e})" for k, (n, e, _) in rules.FIXED.items()}
CH["fly"] = "the Fruit Fly researcher (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, tiny white lab coat, translucent wings)"
CH["bot"] = "AbaBot (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, small tank treads)"
OUT = {"haru": "lavender hoodie under an open white lab coat", "sia": "charcoal long-sleeved dress with a gray bow at the collar", "moa": "camel knit cardigan over a white blouse",
       "doctor": "white lab coat over a black vest, white shirt and black tie", "teacher": "gray work shirt with rolled-up sleeves and dark trousers, holding a croquis sketchbook"}
COS = {
 "teacher": "Painter Mage festival costume: gray work shirt with rolled sleeves under a short navy paint-stained cape, dark trousers, and a huge wooden paintbrush staff with a yellow tip rising high above her head",
 "haru": "Star Knight festival costume: white tunic with sky-blue trims and a short sky-blue cape, light white boots, and a big round sky-blue shield with a small pink star at the center",
 "sia": "Night Sky Mage festival costume: a smooth floor-length black cape with silver lining and tiny silver stars on the inside, a simple black dress, one small violet gem at the collar, no other ornaments",
 "moa": "Garden Fairy festival costume: cream dress with grass-green trims, a big grass-green butterfly-wing-shaped ribbon on her back sticking out on both sides, and a small orange watering can",
 "doctor": "Explorer festival costume: dark khaki explorer jacket and trousers, a big ochre backpack, a walking stick, and one long red-and-ochre scarf flowing in the wind",
}
PROP = {"teacher": "the giant paintbrush staff above the head", "haru": "the oversized round shield", "sia": "the smooth floor-length cape", "moa": "the butterfly-wing ribbon on the back", "doctor": "the long flowing scarf"}
METHOD = {"top": "one protrusion above the head", "big": "one oversized part", "spike": "outer spikes on both sides", "smooth": "smooth and plain", "sway": "one flowing part"}
COLOR = {"teacher": "navy", "haru": "sky blue", "sia": "black", "moa": "grass green", "doctor": "ochre"}
TRAIT = {"teacher": "calm and meticulous — straight clean lines and a squared brush tip", "haru": "bright and brave — a round shield and an upward-pointing star ornament",
         "sia": "quiet and mysterious — no ornaments, one smooth cape falling straight to the floor", "moa": "kind and caring — one big ribbon and a watering can instead of lace everywhere",
         "doctor": "curious and clumsy — the backpack worn crooked and the scarf coming loose"}
ACT = {"teacher": "drawing a glowing line in the air with the giant brush staff", "haru": "stepping forward with the big round shield raised, leading the way",
       "sia": "wrapping the cape around herself and quietly gazing up at the stars", "moa": "watering small flowers with the watering can, smiling",
       "doctor": "staggering under the heavy backpack, one hand gripping a strap, scarf flying"}
ACTKO = {"teacher": "큰 붓으로 공중에 빛나는 선을 긋는 모습", "haru": "방패를 들고 앞장서 나아가는 모습", "sia": "망토를 여미고 조용히 별을 올려다보는 모습", "moa": "물뿌리개로 꽃에 물을 주는 모습", "doctor": "무거운 배낭에 휘청이며 끈을 붙잡은 모습(못하는 것을 강조)"}
HIDDEN = {"teacher": "the back of the bob, paint stains on the cape back, the strap holding the brush staff", "haru": "the two buns seen from behind, a star pattern on the cape back, the shield handle, the waist ribbon knot",
          "sia": "how far the long hair covers the cape, the length of the cape's back hem", "moa": "where the butterfly ribbon is tied, the back of the frilled headband, the white ribbon now on the viewer's LEFT side when seen from behind",
          "doctor": "the backpack straps and back panel, which side the scarf ends fall, whether the white hair streak shows from behind"}
REFS = {"haru": ["haru_anime_base.png", "haru_sheet.png"], "sia": ["sia_anime_base.png", "sia_sheet.png"], "moa": ["moa_anime_base.png", "moa_sheet.png"],
        "doctor": ["doctor_sheet.png"], "teacher": ["ref_teacher_sheet.png"], "fly": ["fruitfly_sprites_6.png"], "bot": ["jupanbot_ref_genspark_v0.png"]}
PAGE = {8: "08_next_version.html", 9: "09_drawing_rules.html", 0: "index.html", 1: "01_order.html", 2: "02_silhouette.html", 3: "03_shape.html", 4: "04_color.html", 5: "05_turn_pose.html", 6: "06_failure_lab.html", 7: "practice/index.html", 8: "08_drawing_rules.html"}
NAMEKO = model.NAME
LEGS = {"teacher": "paint-splattered dark trouser hems and low black shoes", "haru": "white boots with a small sky-blue star buckle", "sia": "black tights and knee-high black boots",
        "moa": "cream knee socks tied with small grass-green ribbons", "doctor": "hiking boots with red laces"}
POSE2 = {"teacher": "the brush staff resting on her shoulder, the other hand on her hip", "haru": "one fist raised cheerfully", "sia": "arms crossed while holding the cape closed",
         "moa": "one hand near her cheek, the watering can hanging at her hip", "doctor": "one hand adjusting his round glasses, the other gripping a backpack strap"}
ECHO = {"teacher": "yellow buttons matching the yellow pencil and brush tip, small paint stains on the cuffs", "haru": "two small star studs on the cape clasp (echoing her two buns), navy piping (echoing her navy bang streak)",
        "sia": "only one small silver star on the cape clasp, otherwise smooth", "moa": "small white ribbons on the cuffs and on the watering-can handle (echoing her left ribbon), a frilled hem",
        "doctor": "a small teal compass on the backpack strap, a white stripe at the scarf ends (echoing his white hair streak)"}

def who(k, costume=True):
    return CH[k] + ", wearing the " + (COS[k] if costume else OUT[k])

PROMPTS, CONV_OF, ATTACH_OF, WHO_OF = {}, {}, {}, {}
def add(key, no, part, alt, prompt, style, chars):
    PROMPTS[key] = (key + ".webp", PAGE[no], part, alt, prompt, style)
    WHO_OF[key] = chars

def head(ar):
    return "Illustration, wide 3:2." if ar == "3/2" else ("Illustration, wide 16:9." if ar == "16/9" else "Illustration, vertical 2:3.")

def fill(t, k):
    c = model.COSTUME[k]
    return t.format(WHO=CH[k], COS=COS[k], PROP=PROP[k], METHOD=METHOD[c[2]], COLOR=COLOR[k], TRAIT=TRAIT[k], ACT=ACT[k], HIDDEN=HIDDEN[k], LEGS=LEGS[k], POSE2=POSE2[k], ECHO=ECHO[k],
                    n=NAMEKO[k], c=c[0], p=c[1], m=model.METHOD[c[2]], col=c[3][0], act=ACTKO[k], pose2=model.POSE2[k])

# ---------- 00 설정 시트: 다섯 명의 축제 코스튬 앞·뒤
for k in MODELS:
    p = f"Illustration, wide 3:2.\n{ANI}\nLayout: character costume model sheet — full-body front view and back view side by side at the same scale, neutral relaxed stance, arms slightly away from the body; three plain color-swatch circles at the top right.\nCharacter: {who(k)}.\nThe back view shows {HIDDEN[k]}.\nPlain off-white background, soft even front light.\n{END}"
    add(f"ref_cos_{k}", 0, "설정 시트", f"{NAMEKO[k]}의 축제 코스튬 설정 시트 — {model.COSTUME[k][0]}의 앞·뒤 전신과 색 견본 세 개", p, "anime", [k])

# ---------- 표지 (16비트 RPG 픽셀아트)
def cover(key, no, alt, scene, chars, mood):
    p = f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: {scene}\nCharacters:\n  " + ";\n  ".join(who(c, c in MODELS) if c in MODELS else CH[c] for c in chars) + f".\n{SAFE}\nMood: {mood}\n{ENDC}"
    add(key, no, f"{no}부 표지" if no else "목차 표지", alt, p, "pixel", chars)
cover("cover_08", 8, PN["cover_cap"], "a lab art studio; on the wall a row of five pinned first-version design drawings; below them the five characters stand in their refined next-version festival costumes, each with a personal hand pose; AbaBot holds a comparison ruler; the Fruit Fly watches.", ["teacher", "haru", "sia", "moa", "doctor", "bot", "fly"], "fresh, proud, bright")
cover("cover_index", 0, "연구실 화실 · 축제 포스터가 걸린 벽 앞에 코스튬을 입은 다섯 명이 나란히 서고, 주문서 표를 든 주판봇과 심판석의 초파리가 지켜보는 픽셀풍 표지",
      "a bright lab art studio decorated for an autumn festival; five characters stand in a row in their festival costumes in front of a big blank festival poster; AbaBot holds a clipboard, the Fruit Fly sits on a judge's stool.", ["teacher", "haru", "sia", "moa", "doctor", "bot", "fly"], "festive, cheerful, bright")
COVERS = [
 (1, "cover_01", "teacher", "the Drawing Teacher in her Painter Mage costume pins a five-line brief card (blank lines, no text) on a corkboard; AbaBot holds a clipboard; the Fruit Fly watches from a stool.", ["teacher", "bot", "fly"]),
 (2, "cover_02", "haru", "five black shadows of the costumed characters are cast on the studio wall by a lamp; Haru in her Star Knight costume points at her own shadow with the big shield; AbaBot looks through a magnifier.", ["haru", "teacher", "bot", "fly"]),
 (3, "cover_03", "moa", "three gray shape-study drawings on easels; Moa in her Garden Fairy costume compares them; the Drawing Teacher points with a pencil; AbaBot holds a score sheet.", ["moa", "teacher", "bot"]),
 (4, "cover_04", "sia", "a huge palette and three big paint pots (black, silver, violet); Sia in her Night Sky Mage cape stands by them; AbaBot holds three color bars of different lengths.", ["sia", "bot", "teacher"]),
 (5, "cover_05", "doctor", "two easels show a front view and a back view drawing; the Professor in his Explorer costume staggers under a huge backpack; AbaBot holds a mirror; the Drawing Teacher steadies him.", ["doctor", "bot", "teacher"]),
 (6, "cover_06", "fly", "an inspection room wall with eight pinned failed design sketches (no readable text); the Fruit Fly holds a giant magnifier; the Drawing Teacher and AbaBot inspect together.", ["fly", "teacher", "bot"]),
 (7, "cover_07", "haru", "a practice room with four workbenches with sliders and dials; Haru and Moa in costumes operate them; the Fruit Fly cheers.", ["haru", "moa", "fly"]),
 (9, "cover_09", "haru", "a bright fashion runway built inside the lab studio; Haru, Sia and Moa walk the white runway in their festival costumes, each holding up a small blank rule card (no writing); at the end of the runway a desk with a monitor showing a simple robot-arm icon; the Drawing Teacher and X1, X2, X3 sit at a judges' table (the X judges are simple faceless silhouettes); the Professor, AbaBot and the Fruit Fly watch from the side.", ["haru", "sia", "moa", "teacher", "doctor", "bot", "fly"]),
]
for no, key, _, scene, chars in COVERS:
    P = {1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 9: PR}.get(no)
    cap = P["cover_cap"] if P else "연구실 연습장 · 슬라이더와 다이얼이 달린 작업대 네 곳을 조작하는 하루와 모아, 응원하는 초파리"
    cover(key, no, cap, scene, chars, "bright, playful, curious")

# ---------- 본문: 1~5부 단계마다 다섯 명
BODY = {}
# ---------- 8부 다음 버전 설정 시트(v2)와 단체 비교
for k in MODELS:
    p = f"Illustration, wide 3:2.\n{ANI}\nLayout: next-version (v2) character costume model sheet — full-body front view and back view side by side; the torso faces front, only the arms and hands show the personality in the front view ({POSE2[k]}).\nCharacter: {who(k)}.\nKeep exactly the same identity marks, the dominant silhouette feature ({PROP[k]}) and the three color roles as the attached first-version sheet; refine only: cleaner lineart, small echo details ({ECHO[k]}), legwear ({LEGS[k]}), and the arm-and-hand pose.\nPlain off-white background, soft even front light.\n{END}"
    add(f"ref_v2_{k}", 8, "8부 v2 설정 시트", f"{NAMEKO[k]}의 다음 버전(v2) 설정 시트 — 같은 {model.COSTUME[k][0]} 코스튬을 선·메아리 디테일·다리 차림·팔과 손 자세로 다듬은 앞·뒤 전신", p, "anime", [k])
p = "Illustration, wide 3:2.\nTwo-row lineup comparison on a white background, no text: the top row shows the five characters in their first-version (v1) festival costume designs, simple flat colors, all standing stiffly at attention; the bottom row shows the same five in the refined next version (v2) — the same costumes with cleaner lines, small echo details, individual legwear and a personal arm-and-hand pose each, torsos still facing front. Left to right in both rows: " + "; ".join(f"{CH[k]} — {COS[k]}" for k in MODELS) + f".\n{ANI}\n{END}"
add("b8_lineup", 8, "8부 단체 비교", "다섯 명의 Then → Now — 위 줄 v1(차렷), 아래 줄 v2(같은 코스튬을 선·디테일·다리 차림·팔과 손 자세로 다듬음)", p, "anime", MODELS)
for P in (P1, P2, P3, P4, P5, PN):
    for i, s in enumerate(P["steps"], 1):
        if not s.get("img"):
            continue
        ar, alt_t, en_t = s["img"]
        keys = []
        for k in MODELS:
            key = f"b{P['no']}_{i}_{k}"
            en = fill(en_t, k)
            if not en.startswith("Illustration"):
                en = head(ar) + "\n" + en
            p = f"{en}\n{ANI}\nCharacter identity: {CH[k]}.\n{END}"
            if key.startswith(("b2_1_", "b2_4_")):
                p += "\nFINAL CHECK: every figure is a flat SOLID BLACK silhouette (no colors, no faces, no inner lines); the background is pure WHITE, not black or gray."
            if key.startswith("b3_3_"):
                p += "\nFINAL CHECK: both figures are the same adult character at exactly the same height and scale, about seven heads tall; no small, short or childlike figure anywhere."
            add(key, P["no"], f"{P['no']}부 {i}단계", fill(alt_t, k), p, "anime", [k])
            keys.append(key)
        BODY[(P["no"], i)] = (ar, keys)

# ---------- 직접 만들어 보기 A·B
from content_make import MAKE, SPEC
for no, tasks in MAKE.items():
    for t in tasks:
        sp = SPEC[t["key"]]
        k, ar = sp["who"], sp["ar"]
        A = f"{head(ar)}\n{fill(sp['a'], k)}\n{ANI}\nCharacter identity: {CH[k]}.\n{END}" if k in MODELS else f"{head(ar)}\n{sp['a']}\n{ANI}\n{END}"
        add(t["key"], no, f"{no}부 직접 만들기 A", sp["alt_a"], A, "anime", [k] if k in MODELS else MODELS)
        B = sp["b"] if sp.get("new") else A + "\nSame image. Change only: " + sp["b"]
        if sp.get("new"):
            B = (f"{head(ar)}\n{fill(sp['b'], k)}\n{ANI}\nCharacter identity: {CH[k]}.\n{END}" if k in MODELS else f"{head(ar)}\n{sp['b']}\n{END}")
        add(t["b_key"], no, f"{no}부 직접 만들기 B", sp["alt_b"], B, "anime", [k] if k in MODELS else MODELS)

# ---------- 실패 그림 (일부러 실패하게 요청)
FAILREQ = {
 "f1_brief": ("haru", "Illustration, wide 16:9.\nThree different design drafts of Haru side by side, each made from the same vague request 'a knight costume for Haru' with no brief: the armor color, cape length and shield shape differ in each draft."),
 "f2_samesil": ("all", "Illustration, wide 16:9.\nFive solid black silhouettes in a row on a white background: the Drawing Teacher, Haru, Sia, Moa and the Professor all wearing the same plain knee-length cape and holding nothing, so the silhouettes look almost identical apart from small height differences."),
 "f3_spikes": ("teacher", "Illustration, vertical 2:3.\nFull-body design of the Drawing Teacher as a painter mage with THREE big protruding features at once: a huge pointed hat, large feathered wings on her back, and a giant paintbrush staff."),
 "f4_deco": ("moa", "Illustration, vertical 2:3.\nFull-body design of Moa as a garden fairy whose entire outfit is covered with lace, flowers, pearls and many small ribbons, so the big butterfly ribbon on her back is lost among the ornaments."),
 "f5_identity": ("haru", "Illustration, vertical 2:3.\nFull-body design of Haru as a star knight wearing a full round helmet that completely covers the top of her head and her bangs (so her two hair buns and the navy bang streak are hidden)."),
 "f6_colors": ("doctor", "Illustration, vertical 2:3.\nFull-body design of the Professor as an explorer using seven colors with similar areas: khaki jacket, red scarf, blue trousers, green backpack, yellow map, purple hat, orange boots."),
 "f7_accent": ("sia", "Illustration, vertical 2:3.\nFull-body design of Sia as a night sky mage where violet covers the whole cape and dress, and black remains only in her hair."),
 "f8_back": ("doctor", "Illustration, wide 16:9.\nFront and back views of the Professor in his explorer costume side by side, inconsistent on purpose: the front view shows backpack straps and the scarf on his left, but the back view has no backpack and the scarf falls on the other side."),
}
for f in FAILS:
    k, body = FAILREQ[f["key"]]
    chars = MODELS if k == "all" else [k]
    ident = "" if k == "all" else f"\nCharacter identity: {CH[k]}."
    p = f"{body}\nThis is an intentional design failure for a teaching page; keep everything else clean and well drawn.\n{ANI}{ident}\n{END}"
    add(f["key"], 6, "6부 실패 그림", f["alt"], p, "anime", chars)

# ---------- 9부 런웨이: 하루·시아·모아 × 1세트(규칙 그대로)·2세트(보강판)
import runway
RUNWAY_SCENE = {"haru": "Full-body fashion runway shot, front view: {WHO} walks toward the viewer on a plain white runway as a fashion model, wearing the {COS}.",
                "sia": "Full-body fashion runway shot, front view: {WHO} pauses at the end of a plain white runway as a fashion model, wearing the {COS}.",
                "moa": "Fashion runway turnaround, wide: {WHO} on a plain white runway as a fashion model, wearing the {COS}; front view and back view side by side at the same scale."}
for st in (1, 2):
    for k in runway.MODELS3:
        key = f"rw{st}_{k}"
        ar = "3/2" if k == "moa" else "2/3"
        scene = RUNWAY_SCENE[k].format(WHO=CH[k], COS=COS[k])
        p_ = f"{head(ar)}\n{ANI}\n{scene}\n{runway.card_text(k, st)}\nClean white background.\n{END}"
        add(key, 9, f"9부 {st}세트", runway.alt(k, st), p_, "anime", [k])
# ---------- 요청 묶음(대화 하나 = 파일 하나)
GROUPS = [("00_설정시트", [f"ref_cos_{k}" for k in MODELS]), ("01_표지", ["cover_index"] + [c[1] for c in COVERS] + ["cover_08"])]
n = 2
for (no, i), (ar, keys) in BODY.items():
    if no == 8 and i == 1:
        GROUPS.append((f"{n:02d}_8부_설정시트_단체비교", [f"ref_v2_{k}" for k in MODELS] + ["b8_lineup"])); n += 1
    GROUPS.append((f"{n:02d}_{no}부_{i}단계", keys)); n += 1
for no, tasks in MAKE.items():
    GROUPS.append((f"{n:02d}_{no}부_직접만들기", [x for t in tasks for x in (t["key"], t["b_key"])])); n += 1
GROUPS.append((f"{n:02d}_6부_실패_1", [f["key"] for f in FAILS[:4]])); n += 1
GROUPS.append((f"{n:02d}_6부_실패_2", [f["key"] for f in FAILS[4:]])); n += 1
GROUPS.append((f"{n:02d}_9부_런웨이_1세트", [f"rw1_{k}" for k in runway.MODELS3])); n += 1
GROUPS.append((f"{n:02d}_9부_런웨이_2세트", [f"rw2_{k}" for k in runway.MODELS3]))
for g, keys in GROUPS:
    att = []
    for k in keys:
        CONV_OF[k] = g
        for c in WHO_OF[k]:
            for r in REFS.get(c, []):
                if r not in att:
                    att.append(r)
        if PROMPTS[k][5] == "pixel" and "pixel_style_ref_prev_cover.png" not in att:
            att.append("pixel_style_ref_prev_cover.png")
    if g != "00_설정시트":
        att += [f"ref_cos_{c}.png (00번 결과)" for c in MODELS if any(c in WHO_OF[k] for k in keys)]
    if any(k.startswith(("b8_", "m8_")) and not k.startswith("b8_lineup") for k in keys):
        att += [f"ref_v2_{c}.png (8부 설정 시트 결과)" for c in MODELS if any(c in WHO_OF[k] for k in keys)]
    ATTACH_OF[g] = ", ".join(att) if att else "(첨부 없음)"

def size_of(pr, st):
    if st == "pixel":
        return "1600×900"
    first = pr.split("\n")[0]
    return "1200×800" if "3:2" in first else ("1200×675" if "16:9" in first else "600×900")

if __name__ == "__main__":
    os.makedirs(D, exist_ok=True)
    for f in os.listdir(D):
        os.remove(os.path.join(D, f))
    rows = []
    for g, keys in GROUPS:
        txt = [f"# 구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 — 그림 요청 {g}", f"첨부할 참고 그림: {ATTACH_OF[g]}",
               "한 대화에서 아래 그림을 차례로 하나씩 만들어 주세요. 그림마다 파일 이름을 지켜 주세요." + (" 00번(설정 시트)을 가장 먼저 만들어 주세요. 이후 요청에 결과를 첨부합니다." if g.startswith("00") else ""), ""]
        for k in keys:
            fn, page, part, alt, pr, st = PROMPTS[k]
            sz = size_of(pr, st)
            txt += [f"## {fn}  ({part} · {page} · 최종 {sz} WebP)", f"설명: {alt}", "", pr, ""]
            rows.append([fn, page, part, st, sz, alt, g])
        open(os.path.join(D, g + ".txt"), "w").write("\n".join(txt))
    with open(os.path.join(ROOT, "checklist.csv"), "w", newline="") as fo:
        w = csv.writer(fo); w.writerow(["파일", "페이지", "쓰는 곳", "화풍", "크기", "설명", "요청문"]); w.writerows(rows)
    for old in os.listdir(os.path.join(ROOT, "docs")):
        if old.endswith(".zip") and "그림요청" in old:
            os.remove(os.path.join(ROOT, "docs", old))
    zp = os.path.join(ROOT, "docs", f"구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체{len(rows)}장.zip")
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for g, _ in GROUPS:
            z.write(os.path.join(D, g + ".txt"), f"image_requests/{g}.txt")
        z.write(os.path.join(ROOT, "checklist.csv"), "checklist.csv")
        for r in sorted({x for v in REFS.values() for x in v} | {"pixel_style_ref_prev_cover.png"}):
            z.write(os.path.join(ROOT, "assets", "refs", r), "refs/" + r)
    print("requests", len(rows), "images in", len(GROUPS), "files →", os.path.basename(zp))
