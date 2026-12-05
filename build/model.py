# -*- coding: utf-8 -*-
"""11 캐릭터 디자인편의 예시 모형. 실험 패널(panels.js의 M)과 check_numbers.py가 이 값을 함께 쓴다. 모두 설명용 예시값."""
import math

MODELS = ["teacher", "haru", "sia", "moa", "doctor"]
NAME = {"teacher": "작화 선생님", "haru": "하루", "sia": "시아", "moa": "모아", "doctor": "박사"}
# 축제 코스튬(안): 이름, 소품, 실루엣 방법, 대표색(이름, hex)
COSTUME = {
 "teacher": ("화가 마법사", "머리 위로 솟는 커다란 붓 지팡이", "top", ("남색", "#2b3a7a")),
 "haru": ("별빛 기사", "커다란 둥근 방패", "big", ("하늘색", "#6fb6e8")),
 "sia": ("밤하늘 마법사", "발끝까지 매끈한 긴 망토", "smooth", ("검정", "#22232b")),
 "moa": ("정원 요정", "등 뒤 나비 날개 모양 큰 리본", "spike", ("연두", "#9ccc5a")),
 "doctor": ("탐험가", "펄럭이는 긴 스카프와 큰 배낭", "sway", ("황토", "#c08a3e")),
}
METHOD = {"top": "한 곳만 튀어나오게", "big": "한 부분만 크게", "spike": "바깥에 돌기 달기", "smooth": "반대로 매끈하게", "sway": "흔들리는 것 하나"}

# 1부 1단계: 여섯 단계와 걸리는 시간(분). 앞 단계를 나중에 하면, 이미 끝낸 뒤 단계를 다시 해야 한다.
STEPS6 = [("brief", "주문서", 5), ("body", "소체", 10), ("sil", "실루엣", 20), ("shape", "조형 정리", 30), ("color", "색", 20), ("turn", "2면도", 25)]
ORDERS = {
 "book": ("책의 순서", ["brief", "body", "sil", "shape", "color", "turn"]),
 "color_first": ("색부터", ["color", "brief", "body", "sil", "shape", "turn"]),
 "detail_first": ("세부부터", ["shape", "color", "brief", "body", "sil", "turn"]),
 "turn_late": ("뒷모습을 먼저", ["brief", "body", "turn", "sil", "shape", "color"]),
}
def order_cost(seq):
    rank = {k: i for i, (k, _, _) in enumerate(STEPS6)}
    cost = {k: c for k, _, c in STEPS6}
    done, total, redo = [], 0, 0
    for k in seq:
        total += cost[k]
        for d in done:
            if rank[d] > rank[k]:
                redo += cost[d]
        done.append(k)
    return total, redo

# 1부 2단계: 주문서 다섯 줄과 고를 수 있는 갈래 수
BRIEF = [("one", "한마디로 하면", 8), ("persona", "성격", 6), ("body", "체형", 4), ("outfit", "의상", 10), ("color", "대표색", 12)]
def brief_ways(filled):
    w = 1
    for k, _, n in BRIEF:
        if k not in filled:
            w *= n
    return w
TEACHER_BRIEF = ["one", "persona", "outfit"]   # 선생님이 말로 적은 주문서("밝고 씩씩한 별빛 기사")가 채운 줄

# 1부 3단계: 머리 몇 개 높이(두신)에 따라 정할 부위 수 = 2 + 4 × 두신, 부위 하나에 3분
def parts_of(n):
    return 2 + 4 * n
MIN_PER_PART = 3

# 1부 4단계: 레이어 나누기 — 그림 전체 면적에서 부위가 차지하는 몫(%)
AREA = {"face": 10, "fnm": 3, "hair": 22, "body": 25, "outfit": 30, "prop": 10}
AREAN = {"face": "얼굴", "fnm": "눈코입", "hair": "머리카락", "body": "몸", "outfit": "의상", "prop": "소품"}
LAYERS = {
 "1": ("한 장", [["face", "fnm", "hair", "body", "outfit", "prop"]]),
 "4": ("네 장(얼굴·눈코입·머리·몸)", [["face"], ["fnm"], ["hair"], ["body", "outfit", "prop"]]),
 "6": ("여섯 장(+의상·소품)", [["face"], ["fnm"], ["hair"], ["body"], ["outfit"], ["prop"]]),
}
def redraw(layers, part):
    for g in LAYERS[layers][1]:
        if part in g:
            return sum(AREA[x] for x in g)
    return 0

# 2부 1·3단계: 실루엣 특징 (키, 머리 위 돌출, 왼쪽 덩어리, 오른쪽 덩어리, 아래 퍼짐, 머리 모양)
SILF = ["키", "머리 위 돌출", "왼쪽 덩어리", "오른쪽 덩어리", "아래 퍼짐", "머리 모양"]
SIL_PLAIN = {
 "teacher": [0.95, 0.10, 0.20, 0.20, 0.30, 0.30],
 "haru": [0.86, 0.30, 0.20, 0.20, 0.30, 0.50],
 "sia": [0.88, 0.00, 0.20, 0.20, 0.30, 0.62],
 "moa": [0.86, 0.15, 0.22, 0.22, 0.35, 0.55],
 "doctor": [1.00, 0.05, 0.25, 0.25, 0.25, 0.20],
}
SIL_COST = {
 "teacher": [0.95, 1.00, 0.20, 0.30, 0.40, 0.30],
 "haru": [0.86, 0.30, 0.20, 0.90, 0.40, 0.50],
 "sia": [0.88, 0.00, 0.30, 0.30, 0.90, 0.62],
 "moa": [0.86, 0.20, 0.75, 0.75, 0.40, 0.55],
 "doctor": [1.00, 0.10, 0.70, 0.20, 0.30, 0.20],
}
SIL_OK = 0.35   # 가장 가까운 다른 사람과의 거리가 이 값 이상이면 '실루엣만으로 알아봄'
def dist(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))
def nearest_other(table, k):
    best = None
    for o in MODELS:
        if o == k:
            continue
        d = dist(table[k], table[o])
        if best is None or d < best[1]:
            best = (o, d)
    return best
def sil_table(costumed):
    return {k: (SIL_COST[k] if k in costumed else SIL_PLAIN[k]) for k in MODELS}

# 2부 2단계: 튀어나온 곳 k개 → 첫눈에 기억하는 몫 1/k
def recall(k):
    return 1 / k

# 2부 4단계: 시안 하나가 '좋은 안'일 확률 p, n개를 그리면 하나라도 좋은 안이 나올 확률
P_GOOD = 0.3
def at_least_one(n, p=P_GOOD):
    return 1 - (1 - p) ** n

# 3부 1단계: 형태만 보고 판단할 때 평가단 열 명의 의견 일치(예시)
AGREE = {"gray": 9, "color": 6, "shade": 5}

# 3부 2단계: 안 n개를 둘씩 비교하는 횟수 = n(n−1)/2. 세 안 점수(읽힘, 성격, 그리기 쉬움)와 가중치
def pairs(n):
    return n * (n - 1) // 2
CRIT = ["멀리서 읽힘", "성격이 보임", "다시 그리기 쉬움"]
WEIGHT = [0.5, 0.3, 0.2]
OPTIONS = {"A": [8, 6, 5], "B": [6, 9, 7], "C": [9, 7, 3]}   # 모아의 정원 요정 세 안(10점 만점)
def opt_score(v, w=WEIGHT):
    return sum(a * b for a, b in zip(v, w))

# 3부 3단계: 성격 → 형태 값. 주판봇의 표(성격 낱말 하나 → 값)와 선생님이 고친 최종 디자인
TRAIT = {
 "teacher": ("차분하고 꼼꼼함", "곧은 선·각진 붓 끝", "곧은 선·각진 붓 끝"),
 "haru": ("밝고 씩씩함", "둥근 방패·위로 솟은 장식", "둥근 방패·위로 솟은 장식"),
 "sia": ("조용하고 신비로움", "뾰족한 장식 여러 개", "장식 없는 매끈한 망토"),
 "moa": ("다정하고 손이 많이 감", "레이스·프릴 가득", "큰 리본 하나 + 물뿌리개"),
 "doctor": ("호기심 많고 덜렁댐", "단정한 직선 재킷", "삐뚤게 멘 배낭·풀어진 스카프"),
}
# 3부 4단계: 꼬마 시안 기준 장식 개수의 알맞은 범위
DENS_LO, DENS_HI = 5, 9

# 4부 1단계: 3색 비율과 벗어난 정도 = |바탕−70| + |보조−25| + |강조−5|, 10 이하면 정리됨
TARGET3 = (70, 25, 5)
def dev3(b, a, c):
    return abs(b - 70) + abs(a - 25) + abs(c - 5)
PLAN3 = {  # 모델별 3색 계획: (바탕, 보조, 강조) 이름·hex
 "teacher": [("회색", "#8a8f99"), ("남색", "#2b3a7a"), ("노랑", "#f2c230")],
 "haru": [("흰색", "#f4f1ea"), ("하늘색", "#6fb6e8"), ("분홍", "#e78aa8")],
 "sia": [("검정", "#22232b"), ("은색", "#c9ccd6"), ("보라", "#8a5cc7")],
 "moa": [("크림", "#efe3c8"), ("연두", "#9ccc5a"), ("주황", "#f08a3c")],
 "doctor": [("카키", "#7a7a5a"), ("황토", "#c08a3e"), ("빨강", "#d0413a")],
}
# 4부 3단계: 밝기(근사) = 0.2126 R + 0.7152 G + 0.0722 B (0~1). 바탕과 보조의 밝기 차이 0.2 이상이면 회색에서도 갈린다
def lum(hx):
    hx = hx.lstrip("#")
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
LUM_GAP = 0.2
FIX3 = {"moa": (1, "풀색", "#5e8c35"), "doctor": (0, "짙은 카키", "#4f4f3a")}   # 흑백 시험에 걸린 두 계획을 고친 색 (자리, 이름, hex)
# 4부 4단계: 시아의 면적 다시 맞추기 — 부위별 면적(%)과 처음 색
SIA_PARTS = [("hair", "머리카락", 22, "black"), ("cape", "망토", 38, "silver"), ("dress", "원피스", 20, "silver"), ("boots", "장화", 8, "black"), ("skin", "피부", 7, "silver"), ("gem", "보석", 5, "violet")]

# 4부 2단계: 대표색을 어느 역할에 두나 — 하루의 경우 고정값(분홍 머리)이 이미 20%를 차지
HARU_FIXED_PINK = 20

# 5부 1단계: 앞모습을 뒤집어 얻는 몫과 뒤에서만 정해야 하는 것
MIRROR_SHARE = 0.6
HIDDEN = {
 "teacher": ["단발 뒤통수 길이", "망토 등판 물감 얼룩", "붓 지팡이 등 고정끈"],
 "haru": ["번 두 개의 뒷모습", "망토 등판 별 무늬", "방패 뒷면 손잡이", "허리 리본 매듭"],
 "sia": ["긴 머리가 덮는 범위", "망토 뒷자락 길이"],
 "moa": ["나비 리본 매듭 자리", "프릴 머리띠 뒤쪽", "왼쪽 리본의 뒷모습"],
 "doctor": ["배낭 끈과 등판", "스카프 끝이 떨어지는 쪽", "뒷머리 흰 줄 유무"],
}
# 5부 2단계: 꼬마 시안(2.5두신)을 7두신으로 — 몸 길이 (두신 − 1)배, 장식 수가 같으면 간격이 그만큼 벌어진다
def body_len(n):
    return n - 1
# 5부 3단계: 자세별 성격 읽힘(평가단 열 명 중, 예시)
POSE = {"stand": ("차렷", 3), "good": ("잘하는 것을 하는 자세", 8), "cant": ("못하는 것을 강조한 자세", 7)}
GOOD_AT = {"teacher": "붓으로 공중에 선 긋기", "haru": "방패를 들고 앞장서기", "sia": "망토를 여미고 조용히 별 보기", "moa": "물뿌리개로 꽃에 물 주기", "doctor": "지도를 펼쳐 들고 두리번거리기"}
CANT = {"teacher": "", "haru": "", "sia": "", "moa": "", "doctor": "배낭이 무거워 휘청이기"}
# 5부 4단계: 몸을 θ만큼 틀면 앞면 너비가 cos θ로 줄어든다. 0.94 이상(약 20° 이하)이면 디자인 그림으로 읽힌다
FRONT_OK = 0.94
def front(theta):
    return math.cos(math.radians(theta))

# 9부 다음 버전(Then → Now): 지킬 것의 무게 — 지킨 무게의 합이 0.8 이상이면 '같은 캐릭터의 다음 버전'으로 읽힌다(예시)
KEEP = [("fixed", "외형 고정값", 0.4), ("sil", "실루엣 주인공 특징", 0.3), ("color", "3색 역할", 0.2), ("prop", "대표 소품", 0.1)]
CHANGE = [("line", "선 정리"), ("detail", "작은 디테일"), ("legs", "다리 차림"), ("pose", "팔·손 자세")]
KEEP_OK = 0.8
def keep_score(kept):
    return round(sum(w for k, _, w in KEEP if k in kept), 3)
# 9부 2단계: 새로 더한 디테일 8개 가운데 고정값을 되풀이한 것(메아리) — 2~4개가 알맞다(예시)
V2_DETAILS = 8
ECHO_LO, ECHO_HI = 2, 4
ECHO = {
 "teacher": ["붓 끝과 같은 노란 단추", "소매 끝 물감 얼룩"],
 "haru": ["망토 여밈의 별 두 개(번 두 개)", "남색 테두리선(앞머리 남색 줄)", "방패 가운데 분홍 별"],
 "sia": ["망토 여밈의 은색 별 하나"],
 "moa": ["소매 끝 작은 흰 리본", "물뿌리개 손잡이의 흰 리본", "치마 끝 프릴(프릴 머리띠)"],
 "doctor": ["배낭 끈의 청록 나침반(청록 안경)", "스카프 끝 흰 줄(머리의 흰 줄)"],
}
LEGS = {"teacher": "물감이 튄 짙은 바지 끝단과 낮은 구두", "haru": "하늘색 별 버클이 달린 흰 부츠", "sia": "검은 타이츠와 무릎 아래 검은 부츠",
        "moa": "연두 리본을 맨 크림색 무릎 양말", "doctor": "빨간 끈의 등산화"}
POSE2 = {"teacher": "붓을 어깨에 걸치고 한 손은 허리에", "haru": "주먹을 들어 올린 씩씩한 손", "sia": "망토를 여민 채 팔짱",
         "moa": "한 손을 볼 가까이, 물뿌리개는 허리춤에", "doctor": "한 손으로 안경을 고쳐 쓰고 다른 손은 배낭 끈에"}
# 9부 3단계: 자세별 (몸 각도, 성격 읽힘 /10, 예시)
POSE3 = {"stand": ("차렷", 0, 3), "arms": ("몸은 정면, 팔·손만 개인 자세", 10, 7), "full": ("몸 전체를 크게 튼 자세", 45, 8)}

def export():
    return dict(MODELS=MODELS, NAME=NAME, COSTUME=COSTUME, METHOD=METHOD, STEPS6=STEPS6, ORDERS=ORDERS, BRIEF=BRIEF, TEACHER_BRIEF=TEACHER_BRIEF,
                MIN_PER_PART=MIN_PER_PART, AREA=AREA, AREAN=AREAN, LAYERS=LAYERS, SILF=SILF, SIL_PLAIN=SIL_PLAIN, SIL_COST=SIL_COST, SIL_OK=SIL_OK,
                P_GOOD=P_GOOD, AGREE=AGREE, CRIT=CRIT, WEIGHT=WEIGHT, OPTIONS=OPTIONS, TRAIT=TRAIT, DENS_LO=DENS_LO, DENS_HI=DENS_HI,
                PLAN3=PLAN3, LUM_GAP=LUM_GAP, FIX3=FIX3, SIA_PARTS=SIA_PARTS, HARU_FIXED_PINK=HARU_FIXED_PINK, MIRROR_SHARE=MIRROR_SHARE, HIDDEN=HIDDEN,
                POSE=POSE, GOOD_AT=GOOD_AT, FRONT_OK=FRONT_OK,
                KEEP=KEEP, CHANGE=CHANGE, KEEP_OK=KEEP_OK, V2_DETAILS=V2_DETAILS, ECHO_LO=ECHO_LO, ECHO_HI=ECHO_HI, ECHO=ECHO, LEGS=LEGS, POSE2=POSE2, POSE3=POSE3)
