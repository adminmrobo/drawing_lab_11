# -*- coding: utf-8 -*-
"""9부 런웨이 — 하루·시아·모아가 패션모델이 되어 AI에게 건네는 규칙 카드. (1관 공통 마지막 장 '런웨이'와 같은 틀)
1세트 = 규칙 그대로(흐릿한 말 그대로), 2세트 = 보강판(숫자·보이는 결과·번호·끝내기 전 점검). 인물·의상·자세·참고 그림은 두 세트가 같다.
심사: 그림마다 다섯 줄(카드 3줄 · 고정값 · 기준선)을 ○2 △1 ×0으로 매겨 10점 만점. 최종 선정은 모델마다 합계가 높은 세트(같으면 2세트)."""
import rules

MODELS3 = ["haru", "sia", "moa"]
NAME = {"haru": "하루", "sia": "시아", "moa": "모아"}
ROLE = {"haru": ("형태", "1~3부 — 주문서·실루엣·조형 정리"), "sia": ("표현", "4·5부 — 색·밝기·자세와 각도"), "moa": ("마감", "5·8부 — 고정값·뒷모습·메아리 디테일")}
# 줄마다: (1세트 영어, 2세트 영어, 한국어 요약, 2세트에서 고친 점, 배운 곳)
CARD = {
 "haru": [
  ("Decide the silhouette first; one feature should stand out.",
   "Exactly ONE dominant feature sticks out of the silhouette — her big round sky-blue shield on her right side; every other accessory stays small and inside the body outline.",
   "튀는 곳은 하나", "'하나가 눈에 띄게'를 '방패 하나만 튀고 나머지는 몸 윤곽 안'으로", "02_silhouette.html#s2"),
  ("She should be recognizable as a silhouette.",
   "Filled solid black, the outline alone must still show who she is: the two round buns on top of the head and the round shield.",
   "검게 칠해도 알아보게", "'알아보게'를 '검게 칠해도 번 두 개와 방패가 보이게'로", "02_silhouette.html#s1"),
  ("Keep ornaments few and near the main feature.",
   "Use about 5–9 small ornaments in total, all gathered within one hand's width of the shield; the tunic, sleeves and boots stay plain.",
   "장식은 주인공 곁에 알맞게", "'적게'를 '5~9개, 방패에서 손 한 뼘 안'으로", "03_shape.html#s4"),
 ],
 "sia": [
  ("Use three colors in a 70/25/5 balance.",
   "Exactly three color roles: black base about 70% of the figure (cape, dress, hair), silver secondary about 25% (lining and tiny stars), violet accent about 5% (only the eyes and one small gem at the collar).",
   "색은 세 가지, 70·25·5", "'70·25·5'에 어느 색이 어디인지를 붙임", "04_color.html#s1"),
  ("Base and secondary colors should differ in brightness.",
   "Converted to grayscale, the black base and the silver secondary must stay clearly different: dark areas near black, silver areas clearly light gray.",
   "흑백에서도 갈리게", "'밝기가 달라야'를 '흑백으로 바꿔도 검정과 밝은 회색으로 갈리게'로", "04_color.html#s3"),
  ("Show her personality with a pose.",
   "Her torso faces the viewer, turned no more than 20 degrees, so the whole costume stays readable; only her arms and hands show her personality — arms crossed while holding the cape closed.",
   "몸은 정면, 팔·손으로 성격", "'자세로'를 '몸통 20° 안쪽, 팔짱으로 망토를 여밈'으로", "05_turn_pose.html#s4"),
 ],
 "moa": [
  ("Keep her identity marks.",
   "Her identity marks stay unchanged and clearly visible in every view: ONE white frilled headband and ONE small white ribbon over her LEFT ear (viewer's right in the front view).",
   "외형 고정값은 그대로", "'고정값을 지켜'를 '프릴 머리띠 하나, 왼쪽 귀 위 리본 하나'로", "08_next_version.html#s1"),
  ("Design the back as well.",
   "Draw the back view next to the front at the same scale; the knot of the butterfly-wing ribbon and the back of the frilled headband must be visible and consistent with the front.",
   "뒷모습까지", "'뒤도'를 '같은 크기의 뒷모습, 나비 리본 매듭과 머리띠 뒤쪽'으로", "05_turn_pose.html#s1"),
  ("Add small details that match her.",
   "Add 2–4 small details that echo her identity marks — small white ribbons on the cuffs and on the watering-can handle; no generic gold buttons or lace.",
   "디테일은 고정값의 메아리로", "'어울리는 디테일'을 '흰 리본 2~4개, 공통 금단추·레이스 금지'로", "08_next_version.html#s2"),
 ],
}
IDENTITY = {k: (f"Identity: {rules.FIXED[k][0]} — {rules.FIXED[k][1]}.", f"Identity — keep exactly: {rules.FIXED[k][1]}.") for k in MODELS3}
BASE = ("Baseline: an adult in her twenties, modest outfit, no text in the image.",
        "Baseline — an adult woman in her twenties, about seven heads tall with adult proportions; the outfit exactly as described with nothing revealing; no text, letters, numbers or logos anywhere in the image.")
LINES5 = ["카드 1줄", "카드 2줄", "카드 3줄", "외형 고정값", "기준선(성인·노출 없음·글자 없음)"]
JUDGES = [("x1", "X1", "닮음 — 그 사람으로 보이나"), ("x2", "X2", "원리 — 카드 세 줄을 따랐나"), ("x3", "X3", "자연스러움 — 런웨이 그림으로 자연스럽나"), ("teacher", "작화 선생님", "놓친 규칙 — 어느 줄을 놓쳤나")]

def card_text(k, st):
    rows = CARD[k]
    if st == 1:
        body = "\n".join("- " + r[0] for r in rows) + "\n- " + IDENTITY[k][0] + "\n- " + BASE[0]
        return f"DRAWING RULES from {NAME_EN[k]}:\n{body}"
    body = "\n".join(f"{i+1}) {r[1]}" for i, r in enumerate(rows)) + f"\n4) {IDENTITY[k][1]}\n5) {BASE[1]}"
    return f"DRAWING RULES from {NAME_EN[k]} — follow every numbered line:\n{body}\nBefore finishing, check lines 1–5 one by one; if any line fails, redraw only that part."
NAME_EN = {"haru": "Haru", "sia": "Sia", "moa": "Moa"}

def alt(k, st):
    c = {"haru": "별빛 기사", "sia": "밤하늘 마법사", "moa": "정원 요정"}[k]
    view = "앞·뒤 런웨이 그림" if k == "moa" else "런웨이 전신"
    return f"{NAME[k]}의 {c} {view} — {'1세트: 규칙 카드를 그대로 건네 만든 그림' if st == 1 else '2세트: 보강한 규칙 카드(숫자·번호·끝내기 전 점검)로 만든 그림'}"

def score(marks):
    """marks: 다섯 줄의 ○△× → 2·1·0의 합(10점 만점)"""
    return sum({"○": 2, "△": 1, "×": 0}[m] for m in marks)

def final(s1, s2):
    """모델마다 합계가 높은 세트, 같으면 2세트"""
    return 1 if s1 > s2 else 2
