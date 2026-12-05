# -*- coding: utf-8 -*-
"""부마다 '프롬프트로 직접 만들어 보기' 실습 2개(A·B). 프롬프트 문장은 make_requests.py가 SPEC으로 조립한다.
res: 실제 결과 기록. 그림을 받기 전에는 PENDING을 그대로 둔다. B는 A 대화에 'Same image. Change only: …'로 이어 붙인다(new=True면 새 대화에서 처음부터)."""

PENDING = "실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 이 자리에 적습니다."
MAKE, SPEC = {}, {}

def T(no, i, who, ar, title, goal, b_title, check, a, b, alt_a, alt_b, new=False, tip=None):
    key, bkey = f"m{no}_{i}a", f"m{no}_{i}b"
    MAKE.setdefault(no, []).append(dict(key=key, b_key=bkey, title=title, goal=goal, b_title=b_title, check=check, tip=tip, res=PENDING))
    SPEC[key] = dict(who=who, ar=ar, a=a, b=b, alt_a=alt_a, alt_b=alt_b, new=new)

T(1, 1, "haru", "2/3", "주문서 다섯 줄과 한 줄", "주문서 다섯 줄을 모두 채운 요청(A)과, 한 줄 주문서만 넣은 요청(B)으로 하루의 코스튬을 만듭니다. B는 새 대화에서 만듭니다.",
  "B — 원리 빼기: 한 줄 주문서만(새 대화)",
  [("A의 방패·망토·대표색이 주문서와 맞나", "#s2"), ("B는 체형·색이 주문서에서 벗어났나", "#s2"), ("둘 다 번 두 개와 남색 줄이 남았나", None)],
  "Full-body festival costume design of {WHO}, front view, flat colors. Brief — look: star knight; personality: bright and brave; body: adult woman in her twenties, about seven heads tall, slim athletic build; outfit: white tunic, short sky-blue cape, one big round shield; signature color: sky blue as the secondary color (about 25%), white as the base. Clean white background.",
  "Full-body costume design of Haru as a bright and brave star knight. Clean white background.",
  "하루의 별빛 기사 — 주문서 다섯 줄(한마디·성격·체형·의상·대표색)을 모두 넣어 만든 전신", "하루의 별빛 기사 — '밝고 씩씩한 별빛 기사'라는 한 줄만 넣어 새 대화에서 만든 전신", new=True,
  tip="B를 같은 대화에서 만들면 A의 결과를 따라가 차이가 약해집니다. 반드시 새 대화에서 만드세요.")
T(1, 2, "teacher", "2/3", "회색 소체 위에서 망토만 바꾸기", "회색 소체 위에 코스튬 윤곽을 얹은 그림(A)에서, 도구의 부분 수정(영역 칠하기)으로 망토만 긴 코트로 바꿉니다(B).",
  "B — 한 가지만 바꾸기: 망토만(부분 수정)",
  [("A의 소체가 그림자 없는 회색 한 가지인가", "#s4"), ("B에서 망토 말고 다른 곳(얼굴·붓)이 그대로인가", "#s4"), ("B에서도 귀에 꽂은 연필이 남았나", None)],
  "Design base figure of {WHO}: full body, flat single gray fill with no shading, simple fitted long-sleeve top and leggings (no anatomy detail), neutral standing pose; over it a semi-transparent overlay showing the outline of the festival costume ({COS}). Clean white background.",
  "use the inpainting brush on the cape area only and replace the short cape with a long ankle-length painter's coat; everything else stays exactly the same.",
  "작화 선생님의 회색 소체와 화가 마법사 코스튬 윤곽", "같은 그림에서 망토 영역만 칠해 긴 화가 코트로 바꾼 그림")
T(2, 1, "teacher", "2/3", "튀는 곳 하나와 셋", "붓 하나만 크게 튀어나온 실루엣(A)에 커다란 날개와 뾰족한 모자를 더합니다(B). 2부 2단계 실험(100% → 33%)을 그림으로 확인합니다.",
  "B — 원리 어기기: 튀는 곳을 셋으로",
  [("A의 실루엣에서 붓 하나만 크게 튀나", "#s2"), ("B에서 무엇이 기억에 남는지 바로 말할 수 있나", "#s2"), ("A·B 모두 단발과 연필이 남았나", None)],
  "Full-body design of {WHO} in the festival costume ({COS}): top half a solid black silhouette where only ONE feature sticks out strongly ({PROP}); bottom half the same pose in flat colors. Clean white background.",
  "add large feathered wings on her back and a huge pointed hat, both as big as the brush.",
  "작화 선생님 — 붓 하나만 튀어나온 실루엣과 색 그림", "같은 그림에 큰 날개와 뾰족한 모자를 더해 튀는 곳이 셋이 된 그림")
T(2, 2, "all", "3/2", "다섯 명의 실루엣 시트", "코스튬을 입은 다섯 명을 검게 칠한 실루엣 시트(A)에서, 모두에게 같은 망토를 입힙니다(B). 실루엣만으로 알아보는지 비교합니다.",
  "B — 원리 빼기: 모두 같은 망토",
  [("A에서 다섯 명을 검은 실루엣만으로 알아보나", "#s1"), ("B에서 헷갈리는 짝이 생겼나", "#s1"), ("A에서 다섯 명이 서로 다른 실루엣 방법을 썼나", "#s3")],
  "Character silhouette sheet: five solid black full-body silhouettes in a row on a white background — the Drawing Teacher with a giant paintbrush staff rising above her head, Haru (two hair buns) with an oversized round shield, Sia with a smooth floor-length cape and long straight hair, Moa (frilled headband, ribbon) with a big butterfly-wing ribbon sticking out on both sides of her back, the Professor (spiky hair) with a long flowing scarf and a big backpack. Pure flat black, no inner lines.",
  "Pure white background. Character silhouette sheet: five flat solid black full-body silhouettes standing in a row with white space between them, like cut-out paper shapes. All five wear the same plain knee-length cape and hold nothing, so only their hair shapes differ: a straight bob; long hair with two round buns on top; long straight hair to the waist; long wavy hair with a frilled headband and a small ribbon; short spiky hair. Only the silhouettes are black, everything else is white. No colors, no faces, no inner lines.",
  "다섯 명의 코스튬 실루엣 시트 — 붓·방패·긴 망토·나비 리본·스카프로 서로 다른 덩어리", "모두 같은 무릎 길이 망토를 입혀 덩어리가 비슷해진 실루엣(새 대화에서 참고 그림 없이)", new=True,
  tip="B를 A 그림에 이어 고쳐 그리게 하면 화면 전체가 검게 번지는 일이 두 번 있었습니다. B는 새 대화에서 참고 그림 없이 만드세요.")
T(3, 1, "moa", "2/3", "회색으로 형태만", "회색 한 가지로 칠한 조형 그림(A)에 색과 극적인 그림자를 더합니다(B). 3부 1단계처럼 형태를 판단하기가 어떻게 달라지는지 봅니다.",
  "B — 원리 어기기: 색과 그림자를 한꺼번에",
  [("A가 색·그림자 없이 회색 한 가지인가", "#s1"), ("B에서 형태보다 색·빛에 눈이 먼저 가나", "#s1"), ("A·B 모두 왼쪽 리본과 프릴 머리띠가 남았나", None)],
  "Shape study of {WHO} in the festival costume ({COS}): full body, front view, everything filled with a single flat mid-gray, no colors, no shading, clean outlines only. Clean white background.",
  "add full colors and dramatic sunset lighting with strong cast shadows.",
  "모아의 정원 요정 — 회색 한 가지 조형 그림", "같은 그림에 색과 강한 노을빛 그림자를 더한 그림")
T(3, 2, "moa", "2/3", "장식 양", "장식을 리본 곁에 일곱 개쯤 모은 디자인(A)에, 레이스·꽃·진주를 온몸에 더합니다(B).",
  "B — 원리 어기기: 장식으로 뒤덮기",
  [("A의 장식이 리본 곁에 모였나", "#s4"), ("B에서 나비 리본이 묻혔나", "#s4"), ("B에서도 왼쪽 귀 위 리본이 남았나", None)],
  "Full-body festival costume design of {WHO} ({COS}) with about seven small ornaments gathered near {PROP}, the rest of the outfit simple. Flat colors, front view, clean white background.",
  "cover the whole dress, sleeves and skirt with lace, flowers, pearls and many small ribbons.",
  "모아의 정원 요정 — 장식 일곱 개를 리본 곁에 모은 디자인", "같은 디자인을 레이스·꽃·진주로 뒤덮은 그림")
T(4, 1, "sia", "2/3", "강조색의 면적", "검정 70 · 은색 25 · 보라 5로 칠한 시아(A)의 망토를 보라로 바꿉니다(B). 강조색이 넓어지면 무엇으로 보이는지 봅니다.",
  "B — 원리 어기기: 강조색을 넓게",
  [("A에서 보라가 보석·눈에만 있나", "#s1"), ("B가 '보라 마법사'로 보이나", "#s4"), ("A·B 모두 흑발에 머리 장식이 없나", None)],
  "Flat-color design of {WHO} in the festival costume ({COS}) using three color roles: black about 70% (cape, dress, hair), silver about 25% (lining, stars, trims), violet about 5% (one small gem and the eyes). Clean white background.",
  "the whole cape becomes violet.",
  "시아의 밤하늘 마법사 — 검정 70 · 은색 25 · 보라 5 배색", "같은 그림에서 망토 전체를 보라로 바꾼 그림")
T(4, 2, "moa", "3/2", "흑백 시험", "풀색 보조색의 배색을 색·흑백으로 나란히 놓은 그림(A)에서, 보조색만 밝은 연두로 바꿉니다(B). 흑백에서 덩어리가 붙는지 봅니다.",
  "B — 원리 어기기: 밝기가 비슷한 보조색",
  [("A의 흑백판에서 치마와 리본이 갈리나", "#s3"), ("B의 흑백판에서 크림과 연두가 붙었나", "#s3"), ("B의 색판은 여전히 예뻐 보이나(색만 보면 놓치는 까닭)", "#s3")],
  "Left: the flat-color design of {WHO} in the festival costume ({COS}) with a light cream base and dark grass-green secondary; right: exactly the same image converted to grayscale. Clean white background.",
  "the grass-green secondary color becomes a pale lime green with almost the same brightness as the cream base, in both the color and grayscale versions.",
  "모아 — 크림 바탕과 풀색 보조, 색판과 흑백판", "보조색만 밝은 연두로 바꿔 흑백판에서 바탕과 붙은 그림")
T(5, 1, "doctor", "3/2", "뒷모습 — 뒤집기만 하면", "앞·뒤가 맞는 2면도(A)에서, 뒷모습을 앞모습의 좌우 뒤집기로만 바꿉니다(B).",
  "B — 원리 빼기: 좌우만 뒤집은 뒷모습",
  [("A의 뒷모습에 배낭 등판과 끈이 있나", "#s1"), ("B의 '뒷모습'에 앞쪽 단추·얼굴 장식이 남았나", "#s1"), ("A에서 스카프 끝이 앞뒤 같은 쪽인가", "#s1")],
  "Character turnaround sheet: front view and back view of {WHO} in the festival costume ({COS}) side by side; the back view shows {HIDDEN}, consistent with the front. Clean white background.",
  "replace the back view with a simple left-right mirrored copy of the front view (front details still showing).",
  "박사의 탐험가 2면도 — 배낭 등판·끈·스카프 끝까지 맞춘 앞·뒤", "뒷모습 자리에 앞모습을 좌우로 뒤집기만 해 넣은 그림")
T(5, 2, "haru", "2/3", "디자인 그림의 각도", "정면에 가깝게 선 디자인 그림(A)을, 몸을 45° 크게 튼 역동적인 자세로 바꿉니다(B).",
  "B — 원리 어기기: 45° 틀기",
  [("A에서 방패 무늬와 망토 장식이 다 보이나", "#s4"), ("B에서 앞면 장식이 눌리거나 가려졌나", "#s4"), ("A·B 모두 번 두 개가 보이나", None)],
  "Design-sheet view of {WHO} in the festival costume ({COS}) standing almost straight to the front (turned about 10 degrees), arms slightly away from the body, every ornament readable. Flat colors, clean white background.",
  "turn her body about 45 degrees in a dynamic stance, keep the same framing.",
  "하루의 별빛 기사 — 정면에 가깝게 선 디자인 그림", "같은 하루를 45° 틀어 앞면 장식이 눌린 그림")
T(6, 1, "haru", "2/3", "고정값 지키기", "번 두 개와 남색 줄이 보이는 기사 하루(A)에게 정수리까지 덮는 투구를 씌웁니다(B). 6부 실패 ⑤를 직접 재현해 봅니다.",
  "B — 실패 재현: 고정값을 덮는 투구",
  [("A에서 번 두 개와 남색 줄이 보이나", "../03_shape.html#s3"), ("B에서 하루로 알아볼 수 있나", "#f5"), ("B를 고치는 문장 조각을 붙이면 다시 보이나", "#f5")],
  "Full-body design of {WHO} in the festival costume ({COS}) wearing a small star circlet instead of a helmet, the two hair buns and the navy bang streak clearly visible. Flat colors, front view, clean white background.",
  "add a full round helmet that covers the top of her head and her bangs.",
  "하루 — 작은 별 머리띠를 쓰고 번 두 개와 남색 줄이 보이는 기사", "같은 하루에게 정수리까지 덮는 투구를 씌운 그림")
T(6, 2, "doctor", "2/3", "한 가지만 고치기", "일곱 가지 색으로 칠한 박사(A, 실패 ⑥)를, 진단 순서대로 색 한 항목만 고칩니다(B).",
  "B — 처음 걸린 항목만 고치기: 3색으로",
  [("A의 처음 걸리는 항목이 ④ 색인가", "#s1"), ("B에서 색 말고 다른 곳(형태·자세)은 그대로인가", "#s1"), ("B가 70 · 25 · 5에 가까운가", "../04_color.html#s1")],
  "Full-body design of {WHO} as an explorer using seven colors with similar areas: khaki jacket, red scarf, blue trousers, green backpack, yellow map, purple hat, orange boots. Clean white background.",
  "recolor with three roles only: dark khaki base about 70%, ochre secondary about 25% (backpack and scarf), a small red accent about 5%; keep every shape the same.",
  "박사 — 일곱 가지 색으로 얼룩덜룩한 탐험가(실패 ⑥)", "같은 그림의 색만 세 역할(짙은 카키·황토·빨강)로 고친 그림")
T(8, 1, "haru", "3/2", "지킬 것을 하나 바꾸면", "v1과 같은 코스튬을 다듬은 하루의 v2(A)에서, 실루엣 주인공인 큰 방패만 긴 검으로 바꿉니다(B). 지킨 점수 1.0 → 0.6이 그림으로 어떻게 보이는지 봅니다.",
  "B — 원리 어기기: 실루엣 주인공 특징 바꾸기",
  [("A가 v1과 같은 캐릭터로 보이나(번·방패·3색)", "#s1"), ("B가 '다른 기사'처럼 보이나", "#s1"), ("B에서도 번 두 개와 남색 줄은 남았나", None)],
  "Left: the first-version design (v1) of {WHO} in the festival costume ({COS}), plain standing pose. Right: the refined next version (v2) of exactly the same costume: cleaner lineart, small echo details ({ECHO}), refined legwear ({LEGS}), and a personal arm-and-hand pose ({POSE2}), torso facing front. Clean white background.",
  "in the v2 figure only, replace the big round shield with a long thin sword held at her side; keep everything else the same.",
  "하루 — v1(왼쪽)과 같은 코스튬을 다듬은 v2(오른쪽)", "같은 그림에서 v2의 큰 방패만 긴 검으로 바꾼 그림")
T(8, 2, "moa", "2/3", "메아리 디테일과 공통 디테일", "소매·물뿌리개에 작은 흰 리본을 되풀이한 모아의 v2(A)에서, 메아리 디테일을 모두 다섯 명 공통의 금색 단추와 레이스로 바꿉니다(B).",
  "B — 원리 빼기: 고정값과 상관없는 공통 디테일",
  [("A의 소매·물뿌리개 리본이 머리의 왼쪽 리본과 이어져 보이나", "#s2"), ("B의 디테일이 모아와 따로 노나", "#s2"), ("A·B 모두 나비 리본 실루엣이 그대로인가", "../02_silhouette.html#s3")],
  "Next-version (v2) design of {WHO} in the festival costume ({COS}): full body, torso facing front, {POSE2}; new small details that echo her identity marks: {ECHO}; legwear: {LEGS}. Clean white background.",
  "replace every echo detail with generic gold buttons and white lace trim, the same kind any character could wear.",
  "모아 v2 — 머리 리본을 소매·물뿌리개에 작게 되풀이한 디자인", "같은 그림에서 메아리 디테일을 공통 금색 단추와 레이스로 바꾼 그림")
