# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~06·08 페이지, practice/index.html, rules/ 파일을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6, DIAG, FAILS
from content_c import PN
from content_d import PR
import runway
import model, rules
from content_make import MAKE
from make_requests import PROMPTS, CONV_OF, ATTACH_OF, BODY

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "v1.1"
DATE = "2026-12-05"
SITE = "https://adminmrobo.github.io/drawing_lab_11/"
FACE_SITE = "https://adminmrobo.github.io/drawing_lab_10/"
HAIR_SITE = "https://adminmrobo.github.io/drawing_lab_09/"
FIRST_SITE = "https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"
NEXT_SITE = "https://adminmrobo.github.io/drawing_lab_12/"
REPO = "https://github.com/adminmrobo/drawing_lab_11"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 11 · 캐릭터 디자인편"
BOOK = "さいとうなおき, Chapter 6 「オリジナルキャラの作り方」(p.221~237)"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6, PN, PR]
from img_notes import ACTUAL, RESULT, RUNWAY, RUNWAY_LESSON
ALT = dict(ACTUAL)
MODELS = model.MODELS

CH = {
 "doctor": ("박사", "해설 · 5부 모델(탐험가). 흰 줄 있는 짙은 머리, 굵은 눈썹, 기본 둥근 안경(기분 좋을 때 청록 사각 안경). 30대 성인 남성"),
 "teacher": ("작화 선생님", "관점 A — 눈과 손. 이번 편은 모델도 겸한다(1부, 화가 마법사). 짙은 남색 단발, 귀에 꽂은 노란 연필, 20대 후반 여성"),
 "jupanbot": ("주판봇", "관점 B — 숫자와 표. 항목표·면적 비율·거리·확률로 푼다"),
 "fruitfly": ("초파리 연구원", "판정. 단계마다 실험 결과(숫자)를 근거로 선생님 승·주판봇 승·합작을 가른다"),
 "haru": ("조수 하루", "2부 모델(별빛 기사) + 수식 상자 담당. 정수리 번 2개와 앞머리 가운데 남색 줄"),
 "sia": ("시아", "4부 모델(밤하늘 마법사). 흑발, 머리 장식 없음"),
 "moa": ("모아", "3부 모델(정원 요정). 흰 프릴 머리띠와 왼쪽 귀 위 흰 리본"),
 "x1": ("X1", "평가단. 닮음(그 인물로 보이나)을 본다"),
 "x2": ("X2", "평가단. 원리를 본다"),
 "x3": ("X3", "평가단. 자연스러움을 본다"),
}
COLOR = {"doctor": "doc", "haru": "asst", "fruitfly": "fly", "jupanbot": "robo", "sia": "sia", "moa": "moa", "x1": "x", "x2": "x", "x3": "x", "teacher": "teach"}

ABBR = [("주문서", "캐릭터를 디자인하기 전에 적는 다섯 줄 — 한마디로 하면·성격·체형·의상·대표색"),
        ("소체", "옷을 입히기 전 몸의 틀. 이 편은 그림자 없는 회색 한 가지, 몸에 붙는 단순한 연습복으로 그린다"),
        ("두신", "키가 머리 몇 개만큼인가. 꼬마 시안 2~3두신, 이 시리즈의 성인 약 7두신"),
        ("꼬마 시안", "머리가 크고 몸이 짧은 디자인 시안. 이 시리즈에서는 아크릴 스탠드·피규어 같은 물건으로만 그린다"),
        ("레이어", "투명한 층. 얼굴·눈코입·머리·몸·의상·소품을 따로 그려 하나만 바꿀 수 있게 한다"),
        ("실루엣", "캐릭터를 검게 칠했을 때 남는 바깥선"),
        ("실루엣 특징 여섯 개", "키, 머리 위 돌출, 왼쪽 덩어리, 오른쪽 덩어리, 아래 퍼짐, 머리 모양(0~1, 예시값)"),
        ("거리", "두 실루엣(또는 두 값 묶음)의 같은 자리 숫자끼리 뺀 값을 제곱해 더하고 제곱근을 씌운 값"),
        ("흔들리는 것", "바람에 펄럭이는 부분(스카프·리본·망토 끝). 그림에 움직임을 준다"),
        ("조형 정리", "정한 실루엣 위에 세부(소매·치마 길이·장식 모양)를 정하는 단계"),
        ("가중치", "항목을 얼마나 중요하게 볼지 정한 비중. 모두 더하면 1"),
        ("바탕·보조·강조색", "그림 면적의 약 70% · 25% · 5%를 맡는 세 색. 강조색은 '찌르는 색'"),
        ("밝기", "색의 밝은 정도. 이 편은 0.2126 × 빨강 + 0.7152 × 초록 + 0.0722 × 파랑(0~1)으로 어림한다"),
        ("2면도", "앞모습과 뒷모습을 나란히 그린 설정 그림"),
        ("cos(코사인)", "몸을 튼 각도만큼 앞면 너비가 줄어드는 비율. 20° → 0.94, 60° → 0.5"),
        ("외형 고정값", "그 인물을 알아보게 하는, 어떤 옷에서도 바꾸지 않는 것. 하루의 번 두 개, 모아의 왼쪽 리본 등"),
        ("부분 수정(인페인팅)", "칠한 영역만 다시 그리고 나머지는 그대로 두는 AI 기능"),
        ("런웨이 규칙 카드", "9부에서 하루(형태)·시아(표현)·모아(마감)가 AI에게 건네는 세 줄짜리 규칙. 1세트(그대로)·2세트(보강판)로 그려 심사한다. 규칙서는 md·json 파일")]

KG = [
 ("method/six-steps", "Method", "디자인 여섯 단계", "Six-step character design process", "01_order.html", "#s1", "주문서→소체→실루엣→조형→색→2면도. 색부터 하면 +80분"),
 ("method/brief", "Method", "주문서 다섯 줄", "Five-line design brief", "01_order.html", "#s2", "빈 줄의 갈래가 곱해진다. 23,040 → 48 → 1"),
 ("concept/head-ratio", "Concept", "두신과 정할 부위 수", "Head ratio and decision count", "01_order.html", "#s3", "정할 곳 = 2 + 4 × 두신. 2.5두신 12곳, 7두신 30곳"),
 ("method/gray-base", "Method", "회색 소체와 레이어", "Flat gray base and layers", "01_order.html", "#s4", "망토를 바꿀 때 다시 그릴 면적 100% → 30%"),
 ("concept/silhouette", "Concept", "실루엣 판독", "Silhouette readability", "02_silhouette.html", "#s1", "특징 여섯 개의 거리 0.35 이상. 평소 옷 0/5, 코스튬 5/5"),
 ("concept/one-feature", "Concept", "튀는 곳 하나", "One dominant feature", "02_silhouette.html", "#s2", "하나에 가는 몫 1 ÷ k"),
 ("method/five-methods", "Method", "실루엣을 만드는 다섯 가지 방법", "Five silhouette methods", "02_silhouette.html", "#s3", "튀게·크게·돌기·매끈하게·흔들리게"),
 ("method/many-drafts", "Method", "세 안 이상 그리기", "Drawing multiple drafts", "02_silhouette.html", "#s4", "1 − (1 − p)ⁿ. 3안 0.657"),
 ("method/gray-only", "Method", "형태만 보기", "Judging shape in flat gray", "03_shape.html", "#s1", "형태 판단 일치 9/10 → 5/10"),
 ("method/weighted-score", "Method", "가중 점수로 안 고르기", "Weighted scoring of variations", "03_shape.html", "#s2", "Σ 항목 × 가중치, 비교 횟수 n(n−1)/2"),
 ("concept/trait-to-shape", "Concept", "성격을 형태로", "Personality to shape", "03_shape.html", "#s3", "낱말 그대로 옮기면 2/5만 맞음 — 행동을 형태로"),
 ("concept/density", "Concept", "장식 양과 자리", "Ornament density", "03_shape.html", "#s4", "꼬마 시안 5~9개(예시), 포인트 구역에 모은다"),
 ("method/three-colors", "Method", "3색 비율", "70/25/5 color roles", "04_color.html", "#s1", "벗어난 정도 = |바탕−70| + |보조−25| + |강조−5|"),
 ("concept/signature-color", "Concept", "대표색의 자리", "Placement of the signature color", "04_color.html", "#s2", "보조 25%. 고정값 색 면적을 먼저 뺀다"),
 ("method/value-contrast", "Method", "밝기 차이", "Value contrast", "04_color.html", "#s3", "밝기 ≈ 0.2126R + 0.7152G + 0.0722B, 차이 0.2 이상"),
 ("method/rebalance", "Method", "넓은 부위부터 다시 맞추기", "Rebalancing by the largest area", "04_color.html", "#s4", "망토 하나로 80 → 4"),
 ("method/turnaround", "Method", "2면도", "Turnaround sheet", "05_turn_pose.html", "#s1", "뒤집기로 약 60%, 나머지는 뒤에만 있는 것"),
 ("concept/scale-up", "Concept", "키를 올리면 생기는 빈 곳", "Detail gap when scaling up", "05_turn_pose.html", "#s2", "간격 = (두신 − 1) ÷ 장식 수"),
 ("concept/pose", "Concept", "캐릭터다운 자세", "Character-revealing pose", "05_turn_pose.html", "#s3", "잘하는 것, 또는 못하는 것을 강조"),
 ("method/design-angle", "Method", "디자인 그림의 각도", "Design-sheet angle", "05_turn_pose.html", "#s4", "앞면 너비 = cos θ. 20° 이하"),
 ("method/diagnosis", "Method", "진단 순서", "Diagnosis order", "06_failure_lab.html", "#s1", "① 주문서 ② 실루엣 ③ 조형 ④ 색 ⑤ 2면도·자세"),
 ("application/failures", "Application", "디자인 실패 8종", "Eight design failures", "06_failure_lab.html", "#fails", "주문서 없음·같은 실루엣·튀는 곳 셋·장식 과다·고정값 사라짐·일곱 색·넓은 강조색·뒷모습 어긋남"),
 ("open/chibi-age", "OpenQuestion", "꼬마 체형과 나이", "Apparent age drift from chibi proportions", "06_failure_lab.html", "#drift", "꼬마 체형은 물건으로, 사람은 성인 나이와 두신으로"),
 ("application/practice", "Application", "실전 연습장", "Practice set", "practice/index.html", "#brief", "주문서 공방·실루엣 판독대·3색 저울·2면도 작업대"),
 ("application/rules", "Application", "런웨이 — AI에게 건네는 규칙 카드", "Runway rule cards for AI", "09_drawing_rules.html", "#s1", "기준선·고정값·순서·단계별 규칙·금지 패턴·점검 질문"),
 ("method/ab-test", "Method", "1세트·2세트 심사", "Two-set rule test with judging", "09_drawing_rules.html", "#s3", "다섯 줄 × ○2 △1 ×0, 합계가 높은 세트(같으면 2세트)"),
 ("method/sharpen", "Method", "흐릿한 줄을 숫자로", "Sharpening vague rules", "09_drawing_rules.html", "#s4", "형용사 → 숫자·보이는 결과·번호·끝내기 전 점검"),
 ("method/keep-change", "Method", "지킬 것과 바꿀 것", "Keep vs. refine", "08_next_version.html", "#s1", "고정값 0.4 · 실루엣 0.3 · 3색 0.2 · 소품 0.1, 합 0.8 이상이면 같은 캐릭터"),
 ("concept/echo", "Concept", "메아리 디테일", "Echo details", "08_next_version.html", "#s2", "새 디테일 8개 가운데 2~4개를 고정값에서"),
 ("method/arm-pose", "Method", "몸은 정면, 팔·손으로 성격", "Arm-and-hand pose on design sheets", "08_next_version.html", "#s3", "성격 7/10, 앞면 cos 10° = 0.985"),
 ("method/version-log", "Method", "v1·v2 두 줄 비교와 기록", "Version comparison and change log", "08_next_version.html", "#s4", "바꾼 곳 네 가지와 지킨 점수를 판 번호와 함께"),
 ("analogy/logo", "Analogy", "로고 리뉴얼", "Logo refresh", "08_next_version.html", "#s1", "대표 색과 모양은 남기고 선만 다듬는다"),
 ("analogy/house", "Analogy", "집 짓기", "Building a house", "01_order.html", "#s1", "벽지부터 고르면 벽을 옮길 때 다시 바른다"),
 ("analogy/shadow-play", "Analogy", "그림자놀이", "Shadow play", "02_silhouette.html", "#s1", "바깥선만으로 알아본다"),
 ("analogy/outfit", "Analogy", "옷 코디", "Outfit coordination", "04_color.html", "#s1", "큰 옷 한 색, 중간 한 색, 포인트 한 색"),
 ("analogy/recipe", "Analogy", "조리법의 '적당히'", "Recipe", "09_drawing_rules.html", "#s4", "'소금 적당히'를 '1작은술'로"),
 ("analogy/look-card", "Analogy", "런웨이의 룩 카드", "Runway look card", "09_drawing_rules.html", "#s1", "모델마다 한 장에 정리"),
]
KG_EDGES = [("method/six-steps", "motivates", "method/brief"), ("method/brief", "motivates", "concept/head-ratio"), ("concept/head-ratio", "motivates", "method/gray-base"),
 ("method/gray-base", "motivates", "concept/silhouette"), ("concept/silhouette", "motivates", "concept/one-feature"), ("concept/one-feature", "motivates", "method/five-methods"), ("method/five-methods", "motivates", "method/many-drafts"),
 ("method/many-drafts", "motivates", "method/gray-only"), ("method/gray-only", "motivates", "method/weighted-score"), ("method/weighted-score", "motivates", "concept/trait-to-shape"), ("concept/trait-to-shape", "motivates", "concept/density"),
 ("concept/density", "motivates", "method/three-colors"), ("method/three-colors", "motivates", "concept/signature-color"), ("concept/signature-color", "motivates", "method/value-contrast"), ("method/value-contrast", "motivates", "method/rebalance"),
 ("method/rebalance", "motivates", "method/turnaround"), ("method/turnaround", "motivates", "concept/scale-up"), ("concept/scale-up", "motivates", "concept/pose"), ("concept/pose", "motivates", "method/design-angle"),
 ("method/design-angle", "motivates", "method/diagnosis"), ("method/diagnosis", "usedIn", "application/failures"), ("concept/head-ratio", "explains", "open/chibi-age"),
 ("method/diagnosis", "usedIn", "application/rules"), ("application/rules", "usedIn", "method/ab-test"), ("concept/silhouette", "usedIn", "application/practice"), ("method/three-colors", "usedIn", "application/practice"),
 ("analogy/house", "explains", "method/six-steps"), ("analogy/shadow-play", "explains", "concept/silhouette"), ("analogy/outfit", "explains", "method/three-colors"), ("analogy/recipe", "explains", "application/rules"),
 ("method/version-log", "motivates", "application/rules"), ("application/rules", "usedIn", "method/sharpen"), ("analogy/look-card", "explains", "application/rules"), ("method/keep-change", "motivates", "concept/echo"), ("concept/echo", "motivates", "method/arm-pose"), ("method/arm-pose", "motivates", "method/version-log"),
 ("method/design-angle", "explains", "method/arm-pose"), ("concept/scale-up", "explains", "concept/echo"), ("analogy/logo", "explains", "method/keep-change"),
 ("concept/density", "explains", "concept/scale-up"), ("method/value-contrast", "explains", "concept/silhouette")]
REFS = [
 dict(id="saito_naoki_ch6", title="オリジナルキャラの作り方 — Chapter 6 (p.221~237): 01 キャラクターデザインの基礎知識 · 02 魅力的なキャラデザインのコツ", author="さいとうなおき", year="n.d.", note="캐릭터 디자인 여섯 단계(주문서·소체·실루엣·조형 정리·색·2면도), 미니 캐릭터로 시작, 3색으로 좁히기, 캐릭터다운 자세의 원리만 참고. 그림·문장·도식·구성 순서·예시 캐릭터는 옮기지 않음. 책 제목·출판사는 확인 중."),
 dict(id="itu_bt709", title="Recommendation ITU-R BT.709 — Parameter values for the HDTV standards", author="ITU-R", year=2015, note="밝기 근사식의 무게(0.2126, 0.7152, 0.0722)"),
 dict(id="w3c_wcag21", title="Web Content Accessibility Guidelines (WCAG) 2.1 — relative luminance", author="W3C", year=2018, note="밝기 차이로 구별되는지 보는 접근성 점검의 원리"),
 dict(id="rombach_2022_ldm", title="High-Resolution Image Synthesis with Latent Diffusion Models", author="Robin Rombach et al.", year=2022, note="CVPR 2022. arXiv:2112.10752 — 글 지시로 그림을 만드는 확산 모델(부분 수정 포함)"),
 dict(id="prev_10", title="구조 먼저 그리기 연구실 10 · 얼굴 기본편", author="안상선", year=2026, note="앞 편. 작화 선생님 대 주판봇의 두 관점. https://adminmrobo.github.io/drawing_lab_10/"),
 dict(id="prev_09", title="구조 먼저 그리기 연구실 09 · 헤어 캐스팅 편", author="안상선", year=2026, note="헤어를 좌표로, 배역을 거리로. https://adminmrobo.github.io/drawing_lab_09/"),
 dict(id="prev_series", title="구조 먼저 보는 캐릭터 그리기 연구실", author="안상선", year=2026, note="첫 시리즈. 구조·빛·주름 기초. https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"),
]
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS if P["no"] <= 6] + [("practice/index.html", "7부 연습장"), ("08_next_version.html", "8부 다음 버전"), ("09_drawing_rules.html", "9부 런웨이")]
NOTE_NUM = "단계 시간(5·10·20·30·20·25분)과 다시 하기 규칙, 주문서 줄의 갈래 수(8·6·4·10·12), 정할 부위 식(2 + 4 × 두신)과 한 곳 3분, 부위별 면적, 실루엣 특징 여섯 개와 기준 0.35, 기억 몫(1 ÷ k), 좋은 안의 확률 0.3, 평가단의 의견 일치(9·6·5/10), 항목 점수와 가중치, 성격 표, 장식 범위(5~9개), 3색 계획과 기준 10, 밝기 기준 0.2, 시아의 부위 면적, 뒤집기 몫 60%, 간격 기준 0.4, 자세별 읽힘, 각도 기준 0.94(약 20°), 지킬 것의 무게(0.4·0.3·0.2·0.1)와 기준 0.8, 메아리 디테일 범위(2~4개), 평가단 점수, 초파리의 판정"
NOTE_CAST = "등장인물은 모두 성인입니다. 하루·시아·모아는 20대 초반, 작화 선생님은 20대 후반 여성, 박사는 30대 성인 남성입니다. 꼬마 체형은 아크릴 스탠드·피규어 같은 물건으로만 그렸습니다. 성격과 형태의 짝은 그림에서 쓰는 약속일 뿐, 실제 사람의 성격을 외모로 판단할 수는 없습니다."

def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<p>작화선생의 나이는 설정대로 20대 후반으로 적습니다. 이 편의 그림은 요청문에 30대 후반으로 적어 만들었고, 2026-12-31에 요청문의 나이만 설정에 맞춰 고쳤습니다.</p>
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>{E(NOTE_NUM)}는 모두 원리를 보이기 위한 예시값입니다. 실제 캐릭터·작품·도구마다 다릅니다. 실험의 인형과 실루엣은 페이지 안에서 숫자로 직접 그린 단순한 도식입니다.</p>
<p>{E(NOTE_CAST)}</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""

def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    if not os.path.exists(os.path.join(ROOT, "assets", "chars", f"{k}_{e}.webp")):
        e = "e01"
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span></div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 캐릭터 디자인편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    cap = ALT.get(key, cap)
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    # 그림이 오기 전 픽셀 대체 표지: 네모 격자 + 픽셀 얼굴 표정 카드 + 픽셀 캐릭터
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    SHP = [(1.0, 0.9, 0, 0, 0.3), (0.86, 0.3, 0, 0.9, 0.3), (0.88, 0, 0, 0, 0.95), (0.86, 0.2, 0.75, 0.75, 0.35), (1.0, 0.1, 0.7, 0, 0.3)]
    for i, (hh, top, L, Rr, hem) in enumerate(SHP):
        bx, by = 860 + i * 150, 760
        h = int(420 * hh) // 20 * 20
        px.append(f'<rect x="{bx-20}" y="{by-h}" width="40" height="40" fill="#1e2f6e"/>')
        px.append(f'<rect x="{bx-30-int(hem*40)//10*10}" y="{by-h+60}" width="{60+int(hem*80)//10*10}" height="{h-60}" fill="#1e2f6e"/>')
        if top > 0.5: px.append(f'<rect x="{bx-6}" y="{by-h-120}" width="12" height="120" fill="#1e2f6e"/><rect x="{bx-16}" y="{by-h-150}" width="32" height="40" fill="#e8731a"/>')
        if 0.2 < top < 0.5: px.append(f'<rect x="{bx-30}" y="{by-h-20}" width="20" height="20" fill="#1e2f6e"/><rect x="{bx+10}" y="{by-h-20}" width="20" height="20" fill="#1e2f6e"/>')
        if Rr > 0.5: px.append(f'<rect x="{bx+30}" y="{by-h+100}" width="60" height="80" fill="#6fb6e8"/>')
        if L > 0.5: px.append(f'<rect x="{bx-90}" y="{by-h+70}" width="50" height="70" fill="#9ccc5a"/>' + (f'<rect x="{bx+40}" y="{by-h+70}" width="50" height="70" fill="#9ccc5a"/>' if Rr > 0.5 else ''))
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" data-panel="{p["key"]}"></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수</b> {E(m['comment'])}</div></div></div>"""

WIN = {"T": ("작화 선생님 승", "#22305c", "teacher"), "R": ("주판봇 승", "#c0591a", "jupanbot"), "H": ("합작", "#0f8f84", "fruitfly")}
def views(s):
    if not s.get("teacher"):
        return ""
    return (f'<div class="pair views"><div class="box view-t"><h4>{face("teacher", "e01")} 작화 선생님의 풀이 — 눈과 손</h4><p>{E(s["teacher"])}</p></div>'
            f'<div class="box view-r"><h4>{face("jupanbot", "e16")} 주판봇의 풀이 — 숫자와 표</h4><p>{E(s["robot"])}</p></div></div>')
def verdict_box(s):
    if not s.get("win"):
        return ""
    t, col, k = WIN[s["win"]]
    return f'<div class="verdict" style="border-color:{col}">{face("fruitfly", "e09")}<div><b style="color:{col}">초파리의 판정 → {t}</b><p>{E(s["judge"])}</p></div></div>'

def step(P, i, s):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(s["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(s["easy"])}</div></div>'
    calm = talk([("doctor", "e08", "여기서 한 번 멈춰도 괜찮아요. 식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(s["math"])}</div>{calm}' if s.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    solve = "".join(f"<p>{E(x)}</p>" for x in s["solve"])
    img = gallery(no, i, s)
    if s.get("runway"):
        img = runway_block(s["runway"])
    if P["no"] == 8 and s.get("file", P["file"]) == "08_next_version.html" and s.get("id") == "s4":
        img = '<div class="g5 wide"><h4>다섯 명의 Then → Now — 위 줄 v1, 아래 줄 v2</h4>' + art("b8_lineup", PROMPTS["b8_lineup"][3], "3/2", PROMPTS["b8_lineup"][3]) + "</div>" + img
    q = s["quiz"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap">
<div class="roomno">{no}부 · {i}단계</div>
<h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<div class="tags"><span class="tag how">{E(s['how'])}</span><span class="tag day">{E(s['day'])}</span></div>
{views(s)}
{duo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box ml"><h4>그림·애니메이션 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}
{panel(no, i, s['panel']) if s.get('panel') else ''}
{verdict_box(s)}
<div class="solve"><h4>풀이</h4>{solve}</div>
{img}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(s['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(s['ai'][1])}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(q[0], q[1], q[2], q[3], q[4])}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">평가단 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>평가단 X1·X2·X3 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'])}
<div class="next"><a href="{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""


# ---------------- 지식 색인
def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_11")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""




def gallery(no, i, s):
    """단계 그림 — 모델 다섯 명 몫을 나란히."""
    b = BODY.get((no, i))
    if not b:
        return ""
    ar, keys = b
    figs = "".join(art(k, PROMPTS[k][3], ar, PROMPTS[k][3]) for k in keys)
    cls = "g5 wide" if ar == "3/2" else "g5"
    return f'<div class="{cls}"><h4>모델 다섯 명의 그림</h4><div class="g5grid">{figs}</div></div>'

def runway_block(kind):
    """9부 런웨이 블록: cards(카드 표) · set1/set2(그림 + 실제 요청문) · judge(심사표) · final(최종 선정·프롬프트·내려받기)"""
    M3 = runway.MODELS3
    if kind == "cards":
        rows = ""
        for k in M3:
            role, src = runway.ROLE[k]
            for i, r in enumerate(runway.CARD[k]):
                rows += f"<tr><td>{E(runway.NAME[k])} · {E(role)}</td><td>{i+1}</td><td>{E(r[2])}</td><td>{E(r[0])}</td><td>{E(r[1])}</td><td>{E(r[3])}</td><td><a href=\"{r[4]}\">배운 곳</a></td></tr>"
        return f'<div class="box"><h4>규칙 카드 세 장 — 1세트 문장과 2세트 문장</h4><div class="tbl"><table><thead><tr><th>모델</th><th>줄</th><th>요약</th><th>1세트(그대로)</th><th>2세트(보강판)</th><th>2세트에서 고친 점</th><th></th></tr></thead><tbody>{rows}</tbody></table></div><p class="hint">모든 카드 끝에는 그 모델의 외형 고정값 한 줄(4줄)과 기준선 한 줄(5줄)이 붙습니다.</p></div>'
    if kind in ("set1", "set2"):
        st = 1 if kind == "set1" else 2
        out = f'<div class="g5 wide"><h4>{st}세트 — {"규칙 카드를 그대로 건넨 그림" if st == 1 else "보강한 규칙 카드로 만든 그림"}</h4>'
        for k in M3:
            key = f"rw{st}_{k}"
            ar = "3/2" if k == "moa" else "2/3"
            note = RUNWAY.get(key, {}).get("actual")
            cap = PROMPTS[key][3] + (f" — 실제 모습: {note}" if note else "")
            att = ATTACH_OF[CONV_OF[key]]
            out += f"""<div class="failcard"><h3>{E(runway.NAME[k])} — {E(runway.ROLE[k][0])} 카드 · {st}세트</h3><div class="pair"><div>{art(key, PROMPTS[key][3], ar, cap)}</div>
<div class="promptbox"><b>이 그림을 만든 요청문 그대로</b><p class="hint">첨부: {E(att)}</p><pre>{E(PROMPTS[key][4])}</pre><button type="button" class="btn copy">복사하기</button></div></div></div>"""
        return out + "</div>"
    if kind == "judge":
        out = '<div class="box" id="judgetable"><h4>심사표 — 다섯 줄 × ○2 △1 ×0</h4>'
        if not any(f"rw{st}_{k}" in RUNWAY for st in (1, 2) for k in M3):
            out += "<p>아직 그림을 받지 않았습니다. 그림이 들어오면 X1(닮음)·X2(원리)·X3(자연스러움)·작화 선생님(놓친 규칙)이 실제 그림을 보고 줄마다 ○△×와 한 줄 평을 적습니다. 미리 정한 점수는 쓰지 않습니다.</p>"
        head = "".join(f"<th>{E(x)}</th>" for x in runway.LINES5)
        rows = ""
        for k in M3:
            for st in (1, 2):
                r = RUNWAY.get(f"rw{st}_{k}")
                if r:
                    rows += f"<tr><td>{E(runway.NAME[k])}</td><td>{st}세트</td>" + "".join(f"<td>{m}</td>" for m in r["marks"]) + f"<td><b>{runway.score(r['marks'])}</b>/10</td></tr>"
                else:
                    rows += f"<tr><td>{E(runway.NAME[k])}</td><td>{st}세트</td>" + "<td>·</td>" * 5 + "<td>심사 전</td></tr>"
        out += f'<div class="tbl"><table><thead><tr><th>모델</th><th>세트</th>{head}<th>합계</th></tr></thead><tbody>{rows}</tbody></table></div>'
        notes = ""
        for k in M3:
            for st in (1, 2):
                r = RUNWAY.get(f"rw{st}_{k}")
                if r and r.get("notes"):
                    notes += f"<h5>{E(runway.NAME[k])} · {st}세트</h5>" + talk([(j, "e13" if j != "teacher" else "e01", r['notes'][j]) for j, lab, _ in runway.JUDGES if j in r["notes"]])
        if RUNWAY_LESSON:
            notes += "<h5>박사의 해석 — 심사에서 배운 것</h5><ul>" + "".join(f"<li>{E(x)}</li>" for x in RUNWAY_LESSON) + "</ul>"
        out += notes + "<p class=\"hint\">심사위원: " + " · ".join(f"{lab}({E(d)})" for _, lab, d in runway.JUDGES) + "</p></div>"
        return out
    if kind == "final":
        out = '<div class="box" id="final"><h4>최종 선정 — 모델마다 합계가 높은 세트(같으면 2세트)</h4>'
        for k in M3:
            a, b = RUNWAY.get(f"rw1_{k}"), RUNWAY.get(f"rw2_{k}")
            if a and b:
                s1, s2 = runway.score(a["marks"]), runway.score(b["marks"])
                st = runway.final(s1, s2)
                why = f"1세트 {s1}점 · 2세트 {s2}점 → {st}세트" + (" (2세트가 나아지지 않았다)" if st == 1 else "")
            else:
                st, why = 2, "심사 전 — 2세트를 최종 후보로 둔다"
            key = f"rw{st}_{k}"
            out += f"""<div class="failcard"><h3>{E(runway.NAME[k])}의 최종 프롬프트 — {E(why)}</h3><div class="promptbox"><b>복사해서 여러분의 캐릭터로 바꿔 써 보세요 (4줄 고정값과 1~3줄의 예시를 바꿉니다)</b><pre>{E(PROMPTS[key][4])}</pre><button type="button" class="btn copy">복사하기</button></div></div>"""
        out += f'<p><a class="btn" href="rules/DRAWING_RULES.md" download>DRAWING_RULES.md 내려받기</a> <a class="btn" href="rules/drawing_rules.json" download>drawing_rules.json 내려받기</a> <span class="hint">규칙서 v{rules.VERSION}: 기준선 · 다섯 명의 고정값 · 카드 세 장(2세트 문장) · 피할 실패 · 끝내기 전 점검</span></p></div>'
        return out
    return ""

def failcard(f):
    return f"""<div class="failcard" id="{f['key'].split('_')[0]}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{art(f["key"], f["alt"], f["ar"].replace(":", "/"), "실패 그림 — 의도적으로 실패하게 요청한 그림")}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div></div>"""

REFS_DL = ["ref_teacher_sheet.png", "haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "fruitfly_sprites_6.png", "jupanbot_ref_genspark_v0.png", "pixel_style_ref_prev_cover.png"]
def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P, pre=""):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="{pre}assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 생성 AI(GPT 이미지·Genspark 등)로 직접 확인합니다. 실습은 두 가지입니다. <b>A</b>는 이 페이지 그림을 만드는 프롬프트(그림이 들어오면 그 그림을 만든 문장 그대로), <b>B</b>는 원리를 하나 빼거나 바꾼 비교용 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 아래 '첨부'에 적힌 참고 그림을 올립니다. 축제 코스튬 설정 시트(ref_cos_*)는 그림 요청 꾸러미의 00번 결과입니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 A를 만든 대화에 이어서 넣습니다. 'Same image. Change only: …' 줄이 바뀌는 한 가지입니다. '새 대화'라고 적힌 B는 새 대화에서 처음부터 만듭니다. 차이가 약하면 새 대화에서 B 문장 전체를 넣어 다시 만들고, 구도가 흔들리면 'keep the same framing'을 덧붙입니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A = PROMPTS[t["key"]][4]
        att = ATTACH_OF[CONV_OF[t["key"]]]
        ar = "3/2" if "3:2" in A.split("\n")[0] else ("16/9" if "16:9" in A.split("\n")[0] else "2/3")
        B = PROMPTS[t["b_key"]][4]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        tip = f'<p class="hint">{E(t["tip"])}</p>' if t.get("tip") else ""
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 이 페이지 그림을 만드는 프롬프트</b><p class="hint">첨부: {E(att)}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], PROMPTS[t['key']][3], ar, "A 결과", pre)}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">첨부: {E(att)}</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], PROMPTS[t['b_key']][3], ar, "B 결과", pre)}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{tip}{resbox(RESULT.get(t['key'], t['res']))}</div>"""
    return out + "</div></section>"

FLOW = [
 (1, "주문서와 순서", "무엇을 만들지 정하지 않으면 그릴 때마다 디자인이 바뀐다", "여섯 단계·주문서 다섯 줄·꼬마 시안·회색 소체"),
 (2, "실루엣", "다섯 명을 그려 놓아도 멀리서는 누가 누군지 모른다", "실루엣 판독·튀는 곳 하나·다섯 방법·세 안 이상"),
 (3, "조형 정리", "실루엣은 좋은데 세부가 어지럽거나 허전하다", "형태만·가중 점수·성격을 형태로·장식 양"),
 (4, "색 세 가지", "색을 넣으면 산만해지고 흑백에서 뭉개진다", "70·25·5·대표색의 자리·밝기·넓은 곳부터"),
 (5, "2면도와 자세", "뒷모습·전신·움직이는 자세에서 디자인이 무너진다", "뒤집기와 숨은 곳·빈 곳 채우기·자세·각도"),
 (6, "실패 사례 실험실", "원리를 알아도 그림은 실패한다", "진단 순서·실패 8종·꼬마 체형과 나이"),
 (7, "실전 연습장", "배운 것을 한 화면에서 함께 다뤄 본다", "주문서 공방·실루엣 판독대·3색 저울·2면도 작업대"),
 (8, "다음 버전", "다음 버전을 만들다 보면 다른 캐릭터가 되거나, 아무것도 바뀌지 않는다", "지킬 것과 바꿀 것·메아리 디테일·팔과 손 자세·v1과 v2 기록"),
 (9, "런웨이 — AI에게 건네는 드로잉 규칙", "배운 것을 AI에게는 매번 말로 건네야 하고, 흐릿한 말은 통하지 않는다", "규칙 카드 세 장·1세트·심사·2세트·최종 프롬프트"),
]
def flow_strip(cur=None, pre=""):
    files = {P["no"]: P["file"] for P in PARTS}
    files[7] = "practice/index.html"
    cells = []
    for n, t, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{files[n]}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin-top:16px">' + "".join(cells) + "</div>"

def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])]
    if P.get("fails"): navl += [("#fails", "실패 8종")]
    if MAKE.get(P["no"]): navl += [("#make", "직접 만들기")]
    if P.get("judge"): navl += [("#judge", "평가")]
    navl += [("#sum", "정리"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow_strip(P['no'])}</div></section>
"""
    for k, st in enumerate(P["steps"]):
        s += step(P, k + 1, st)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 실패 여덟 가지</div><h2>캐릭터 디자인 실패 8종 진단</h2><p class="muted">요청과 실패한 그림을 보고, 처음 걸리는 점검 항목을 고른 뒤 연결된 원리와 고치는 문장 조각을 확인합니다. 실패 그림은 일부러 실패하도록 요청한 그림입니다. 도구가 실수를 고쳐 그려 실패가 재현되지 않으면, 그림은 그대로 두고 "결과는 매번 다르니 직접 확인하라"는 사례로 봅니다. 잘못된 모습은 연결된 원리 단계의 실험에서 볼 수 있습니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + '<p><span class="chip">연결된 원리</span><a href="01_order.html#s3">1부 3단계 꼬마 시안</a> · <a href="01_order.html#s2">1부 2단계 주문서의 체형 줄</a></p></div></div></section>'
    s += make_section(P)
    if P.get("judge"):
        s += judge(P["judge"])
    s += summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)

TALLY = [(P["no"], [st["win"] for st in P["steps"] if st.get("win")]) for P in PARTS[:5]]
def tally_html():
    t = {k: sum(w.count(k) for _, w in TALLY) for k in "TRH"}
    rows = "".join(f"<tr><td>{no}부</td>" + "".join(f"<td>{w.count(k)}</td>" for k in 'TRH') + "<td>" + " · ".join(WIN[x][0].replace(' 승', '') for x in w) + "</td></tr>" for no, w in TALLY)
    return (f'<div class="tally"><div><b style="color:#22305c">{t["T"]}</b>작화 선생님 승</div><div><b style="color:#c0591a">{t["R"]}</b>주판봇 승</div><div><b style="color:#0f8f84">{t["H"]}</b>합작</div></div>'
            f'<div class="tbl"><table><thead><tr><th>부</th><th>선생님</th><th>주판봇</th><th>합작</th><th>단계별 (1→4단계)</th></tr></thead><tbody>{rows}</tbody></table></div>')

def build_index():
    t = f"{SERIES} — 주문서에서 2면도까지"
    d = "캐릭터 디자인 여섯 단계(주문서·소체·실루엣·조형 정리·색·2면도)를 작화 선생님은 눈과 손으로, 주판봇은 숫자와 표로 풀고, 초파리가 실험 결과로 판정합니다. 연구실 다섯 명의 축제 코스튬을 디자인하고, 마지막에 AI에게 건네는 드로잉 규칙서로 묶습니다."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#howto", "읽는 법"), ("#play", "디자인 조종판"), ("#parts", "편 목록"), ("#score", "판정표"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", PROMPTS["cover_index"][3], [("teacher", "e01"), ("haru", "e19"), ("sia", "e10"), ("moa", "e14"), ("doctor", "e08"), ("jupanbot", "e16"), ("fruitfly", "e09")])
    cards = [("teacher", "e01", "1부 · 모델 작화 선생님", "주문서와 순서", "여섯 단계의 순서, 주문서 다섯 줄, 꼬마 시안부터, 회색 소체와 레이어."),
             ("haru", "e19", "2부 · 모델 하루", "실루엣", "검게 칠해도 누군지, 튀는 곳은 하나, 다섯 가지 방법, 세 안 이상."),
             ("moa", "e14", "3부 · 모델 모아", "조형 정리", "형태만 보기, 가중 점수로 고르기, 성격을 형태로, 장식 양."),
             ("sia", "e10", "4부 · 모델 시아", "색 세 가지", "70·25·5, 대표색은 보조로, 밝기 먼저, 넓은 곳부터."),
             ("doctor", "e08", "5부 · 모델 박사", "2면도와 자세", "뒤집고 숨은 곳 정하기, 키를 올리면 빈 곳, 캐릭터다운 자세, 디자인 그림의 각도."),
             ("fruitfly", "e09", "6부 · 의도적 실패 8종", "실패 사례 실험실", "다섯 부를 진단 순서로 — 처음 걸리는 곳 하나를 찾는다."),
             ("x1", "e16", "7부", "실전 연습장", "주문서 공방·실루엣 판독대·3색 저울·2면도 작업대."),
             ("moa", "e14", "8부", "다음 버전 — Then → Now", "지킬 것과 바꿀 것, 메아리 디테일, 팔과 손 자세, v1과 v2를 두 줄로 비교."),
             ("haru", "e19", "9부 · 마지막 부", "런웨이 — AI에게 건네는 드로잉 규칙", "하루·시아·모아가 모델이 되어 규칙 카드를 건네고, 두 세트를 심사해 최종 프롬프트를 독자에게.")]
    files = [P["file"] for P in PARTS[:6]] + ["practice/index.html", "08_next_version.html", "09_drawing_rules.html"]
    cardh = "".join(f'<a class="card" href="{files[i]}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for i, (k, e, n, h, p) in enumerate(cards))
    who = "".join(f'<option value="{k}"{" selected" if k == "haru" else ""}>{model.NAME[k]}</option>' for k in MODELS)
    costab = "".join(f"<tr><td>{E(model.NAME[k])}</td><td>{E(model.COSTUME[k][0])}</td><td>{E(model.COSTUME[k][1])}</td><td>{E(model.METHOD[model.COSTUME[k][2]])}</td><td>{E(model.COSTUME[k][3][0])}</td></tr>" for k in MODELS)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 열한 번째 편</span>
<h1>구조 먼저 그리기 연구실 11<br>캐릭터 디자인편 — 주문서에서 2면도까지</h1>
<p class="lead">연구실 가을 축제에서 다섯 명이 판타지 직업 코스튬을 입기로 했습니다. 디자인은 <b>작화 선생님</b>(눈과 손)과 <b>주판봇</b>(숫자와 표)이 각자의 방식으로 하고, 누구의 방식이 더 쓸모 있었는지는 <b>초파리</b>가 단계마다 실험 결과로 판정합니다. 이번에는 작화 선생님도 모델입니다. 8부에서는 완성한 다섯 벌을 <b>다음 버전(Then → Now)</b>으로 다듬고, 마지막 9부 <b>런웨이</b>에서는 하루·시아·모아가 패션모델이 되어 배운 원리를 규칙 카드로 AI에게 건넵니다. AI가 따라 그린 두 세트를 X1·X2·X3·작화 선생님이 심사하고, 박사·주판봇·초파리가 최종 프롬프트를 독자에게 건네며 닫습니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("캐릭터 디자인의 여섯 단계 — 주문서, 소체, 실루엣, 조형 정리, 색, 2면도 — 와 캐릭터다운 자세, 그리고 그 원리를 AI에게 건네는 규칙서를 배웁니다.", "디자인을 감으로만 하면 그릴 때마다 캐릭터가 바뀌고, 남에게(그리고 AI에게) 설명하기 어렵습니다. 공식으로만 하면 그 캐릭터다운 맛이 빠집니다. 두 관점을 함께 쓰면 둘 다 풀립니다.", "새 캐릭터·새 의상 디자인, 굿즈용 꼬마 캐릭터, 설정 시트, 팀에 디자인 맡기기, AI 그림 요청문과 검수에 씁니다.", ABBR)}</div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 부마다 실험을 눌러 보며 25~35분, 전체 4시간 안팎입니다.</li>
<li><b>단계마다 같은 짜임</b>: 왜 이렇게 하나 → <b>작화 선생님의 풀이</b>와 <b>주판봇의 풀이</b> → 실험 → <b>초파리의 판정</b>(선생님 승 · 주판봇 승 · 합작) → <b>모델 다섯 명의 그림</b>.</li>
<li><b>앞 편과의 관계</b>: 두 관점과 판정 방식은 <a href="{FACE_SITE}">10 얼굴 기본편</a>과 같습니다. 이 편만 봐도 읽히도록 낱말을 다시 설명합니다. 8부의 규칙서는 <a href="{NEXT_SITE}">12편(작화선생의 인체 교실)</a>이 이어받습니다.</li>
<li><b>AI로 바로 쓰고 싶다면</b>: 1부 2단계(주문서) → 2부 2단계(튀는 곳 하나) → 4부 1단계(3색) → 9부 런웨이. <b>굿즈를 만든다면</b>: 1부 3단계 → 2부 → 4부 3단계(흑백).</li>
<li>1~6부와 8부마다 <b>프롬프트로 직접 만들어 보기 2개</b>, 9부 런웨이에 <b>1세트·2세트와 심사</b>가 있습니다. 그림이 들어오면 A·B의 실제 차이를 그대로 적습니다.</li></ul></div></div></section>
<section id="play"><div class="wrap"><h2>디자인 조종판 — 같은 디자인, 두 가지 설명</h2>
<p class="muted">인물·두신·보기 방식을 바꾸면, 작화 선생님은 말로, 주판봇은 숫자로 그 디자인을 설명합니다.</p>
<div class="panel"><div class="ph"><b>디자인 조종판</b><small>인물·두신·보기 방식·코스튬·각도를 바꿔 보세요</small></div><div data-panel="p0_fig"></div><div class="ctrl"><label>인물 <select name="who">{who}</select></label><label>두신 <input type="range" name="heads" min="2" max="8" step="0.5" value="7"></label><label>보기 <select name="mode"><option value="color">색</option><option value="gray">회색(조형)</option><option value="black">검정(실루엣)</option></select></label><label><input type="checkbox" name="cos" checked> 축제 코스튬</label><label>몸을 튼 각도 <input type="range" name="turn" min="0" max="60" step="5" value="0"></label><label><input type="checkbox" name="back"> 뒷모습</label></div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2><div class="cards">{cardh}</div></div></section>
<section id="score"><div class="wrap"><h2>초파리의 판정표 — 스무 단계의 결과</h2>
<p class="muted">한쪽이 늘 이기지 않도록 짠 것이 아니라, 단계마다 실험 결과로 판정했습니다. 결론은 "둘 다 필요하다"입니다. 무엇을 튀게 하고 어디를 비울지는 눈이 정했고, 빈 줄·거리·비율·밝기·각도는 숫자가 쟀습니다.</p>
{tally_html()}</div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 9부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>핵심</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">오늘의 주문서 — 다섯 명의 축제 코스튬</h3>
<div class="tbl"><table><thead><tr><th>모델</th><th>코스튬</th><th>주인공 특징</th><th>실루엣 방법</th><th>대표색</th></tr></thead><tbody>{costab}</tbody></table></div>
<p class="hint">연구실 캐릭터의 얼굴·머리 모양·고유 장식(외형 고정값)은 바꾸지 않고, 축제 코스튬과 소품만 새로 디자인합니다.</p>
<h3 style="margin-top:22px">한눈에 보는 숫자 (예시값)</h3>
<div class="tbl"><table><thead><tr><th>무엇</th><th>숫자</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>색부터 칠했을 때 다시 하는 시간</td><td>+80분 (순서대로면 0)</td><td><a href="01_order.html#s1">1부 1단계</a></td></tr>
<tr><td>주문서의 빈 줄 두 개</td><td>4 × 12 = 48갈래</td><td><a href="01_order.html#s2">1부 2단계</a></td></tr>
<tr><td>실루엣만으로 알아보기</td><td>평소 옷 0/5 → 코스튬 5/5</td><td><a href="02_silhouette.html#s1">2부 1단계</a></td></tr>
<tr><td>세 안을 그리면</td><td>1 − 0.7³ = 0.657</td><td><a href="02_silhouette.html#s4">2부 4단계</a></td></tr>
<tr><td>시아의 첫 배색</td><td>벗어난 정도 80 → 망토 하나로 4</td><td><a href="04_color.html#s1">4부 1단계</a></td></tr>
<tr><td>모아의 크림–연두 밝기 차이</td><td>0.165 → 풀색으로 0.407</td><td><a href="04_color.html#s3">4부 3단계</a></td></tr>
<tr><td>디자인 그림의 각도</td><td>cos 20° = 0.94, cos 45° = 0.71</td><td><a href="05_turn_pose.html#s4">5부 4단계</a></td></tr>
<tr><td>다음 버전에서 방패만 검으로</td><td>같은 캐릭터 점수 1.0 → 0.9 (실루엣 주인공이면 0.6)</td><td><a href="08_next_version.html#s1">8부 1단계</a></td></tr>
</tbody></table></div></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["teacher","jupanbot","fruitfly","doctor","haru","sia","moa","x1","x2","x3"])}</div>
<p class="hint" style="margin-top:10px">작화 선생님의 대화 얼굴은 10편에서 만든 설정 시트에서 잘라 냈습니다(설정 시트는 저장소 assets/refs/). {E(NOTE_CAST)}</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>{E(BOOK)}에서 원리만 가져왔습니다. 캐릭터 디자인 여섯 단계(주문서·소체·실루엣·조형 정리·색·2면도), 꼬마 캐릭터로 시작하기, 실루엣을 만드는 방법, 3색(70·25·5)으로 좁히기, 대표색을 보조색으로, 캐릭터다운 자세(잘하는 것 또는 못하는 것), 그리고 맺음말의 '아는 것과 이해하는 것은 다르다'입니다. 책의 그림·문장·도식·구성 순서·예시 캐릭터는 옮기지 않았고, 같은 원리를 연구실의 성인 인물과 축제 코스튬으로 새로 만들었습니다. 책의 꼬마 체형 예시는 이 시리즈 규칙에 따라 아크릴 스탠드 같은 물건으로 바꿨습니다. 8부의 '다음 버전'은 회원님이 보내 준 참고 그림(같은 디자인을 다듬은 Then → Now 비교 등)에서 '같은 옷을 유지하고 선·디테일·다리 차림·자세로 다듬는다'는 원리만 가져왔고, 참고 그림의 인물·의상·디자인은 쓰지 않았습니다.</p>
<p>밝기 근사식의 무게는 ITU-R BT.709, 밝기 차이로 구별을 점검하는 원리는 W3C WCAG 2.1, AI 부분 수정은 Rombach 외(2022)를 참고해 쉽게 풀었습니다. 실루엣 특징·거리 기준·확률·가중치·장식 범위 등은 이 편이 원리를 보이려고 만든 예시 모형입니다.</p>
<p>실험의 인형과 실루엣은 모두 페이지 안에서 숫자로 직접 그립니다. 그림 {len(PROMPTS)}장(축제 코스튬 설정 시트 5장·다음 버전 설정 시트 5장, 표지 10장은 16비트 RPG 픽셀풍, 본문 120장·다섯 명 단체 비교 1장·직접 만들기 28장·실패 8장·런웨이 1·2세트 6장은 애니풍)의 요청문과 GPT 이미지 API 작업 꾸러미는 저장소 docs/에 있습니다. 그림이 들어오기 전에는 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

def build_practice():
    pre = "../"
    t = f"{SERIES} 7부 — 실전 연습장"
    d = "주문서 공방(다섯 줄 채우기), 실루엣 판독대(검게 칠해도 알아보게), 3색 저울(70·25·5와 밝기), 2면도 작업대(각도와 뒤에만 있는 것) 네 곳에서 1~6부를 함께 연습합니다."
    s = head(t, d, "og_07.jpg", "practice/index.html", pre)
    s += nav([("#brief", "주문서 공방"), ("#sil", "실루엣 판독대"), ("#col", "3색 저울"), ("#turn", "2면도 작업대"), ("#wrap", "마무리")], pre)
    s += cover("cover_07", PROMPTS["cover_07"][3], [("haru", "e19"), ("moa", "e14"), ("fruitfly", "e09")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">7부 · 실전 연습장</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 작업대를 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 환경(인물), <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist"><button type="button" data-t="brief">주문서 공방</button><button type="button" data-t="sil">실루엣 판독대</button><button type="button" data-t="col">3색 저울</button><button type="button" data-t="turn">2면도 작업대</button></div>
"""
    def sc(id_, title, situ, env, me, missions, back):
        ms = "".join(f"<li>{E(m)}</li>" for m in missions)
        bk = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in back)
        return f"""<div class="scene" id="{id_}"><h2>{E(title)}</h2><div class="box"><b>상황</b> — {E(situ)}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 주어진 환경 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{env}</div><div class="ctrl ctl-me">{me}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1"></div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    who = '<label>인물 <select name="who">' + "".join(f'<option value="{k}"{" selected" if k == "haru" else ""}>{model.NAME[k]}</option>' for k in MODELS) + "</select></label>"
    rng = lambda name, lab, mn, mx, st, v: f'<label>{lab} <input type="range" name="{name}" min="{mn}" max="{mx}" step="{st}" value="{v}"></label>'
    cb = lambda name, lab, on=False: f'<label><input type="checkbox" name="{name}"{" checked" if on else ""}> {lab}</label>'
    s += sc("brief", "주문서 공방 — 다섯 줄 채우기", "인물이 주어집니다. 주문서 다섯 줄을 채우고, 대표색을 어느 역할에 둘지 정하세요. 다섯 줄이 다 차면 남은 갈래가 1이 됩니다.",
            who, "".join(cb("f_" + k, n, k == "one") for k, n, _ in model.BRIEF) + '<label>대표색의 자리 <select name="role"><option value="base">바탕 70%</option><option value="assort">보조 25%</option><option value="accent">강조 5%</option></select></label>',
            ["한 사람의 주문서 다섯 줄 채우기", "대표색을 보조색 자리에 두기", "다섯 명 모두 주문서 완성"],
            [("01_order.html#s2", "1부 2단계 주문서 다섯 줄"), ("04_color.html#s2", "4부 2단계 대표색의 자리")])
    s += sc("sil", "실루엣 판독대 — 검게 칠해도 알아보게", "인물이 주어집니다(다른 네 명은 코스튬 실루엣). 키와 머리 모양은 외형 고정값이라 바꿀 수 없습니다. 머리 위 돌출·왼쪽·오른쪽 덩어리·아래 퍼짐을 정해, 가장 닮은 사람과의 거리 0.35 이상, 튀는 곳(0.6 이상) 정확히 하나를 만드세요. 양옆이 같은 크기로 나온 덩어리(모아의 나비 리본)는 장식 하나로 셉니다.",
            who, rng("top", "머리 위 돌출", 0, 1, 0.05, 0.1) + rng("L", "왼쪽 덩어리", 0, 1, 0.05, 0.2) + rng("R", "오른쪽 덩어리", 0, 1, 0.05, 0.2) + rng("hem", "아래 퍼짐", 0, 1, 0.05, 0.3),
            ["한 사람을 실루엣만으로 알아보게", "튀는 곳을 정확히 하나로", "다섯 명 모두 알아보게"],
            [("02_silhouette.html#s1", "2부 1단계 실루엣 판독"), ("02_silhouette.html#s2", "2부 2단계 튀는 곳 하나")])
    s += sc("col", "3색 저울 — 70 · 25 · 5와 밝기", "인물이 주어집니다. 바탕·보조 면적을 정해 벗어난 정도를 10 이하로, 바탕–보조 밝기 차이를 0.2 이상으로 만드세요. 흑백에서 붙으면 '고친 색'을 켭니다.",
            who, rng("b", "바탕 %", 30, 90, 1, 50) + rng("a", "보조 %", 5, 60, 1, 40) + cb("fix", "고친 색 쓰기(모아·박사)"),
            ["비율을 10 이하로 맞추기", "한 사람의 비율과 밝기를 모두 맞추기", "다섯 명 모두 맞추기"],
            [("04_color.html#s1", "4부 1단계 3색 비율"), ("04_color.html#s3", "4부 3단계 밝기")])
    s += sc("turn", "2면도 작업대 — 각도와 뒤에만 있는 것", "인물이 주어집니다. 디자인 그림의 각도를 정하고(앞면 너비 0.94 이상), 뒤에서만 정할 것을 모두 체크하세요.",
            who, rng("t", "몸을 튼 각도(°)", 0, 60, 5, 40) + "".join(f'<label class="hid{i}"><input type="checkbox" name="h{i}"> <span></span></label>' for i in range(4)),
            ["디자인 그림 각도를 20° 안쪽으로", "한 사람의 앞뒤 디자인 완성", "다섯 명 모두 완성"],
            [("05_turn_pose.html#s1", "5부 1단계 2면도"), ("05_turn_pose.html#s4", "5부 4단계 각도")])
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 작업대를 하나로 묶으면</h2>
<div class="box"><p>주문서 공방에서 정한 다섯 줄이 실루엣 판독대의 주인공 특징이 되고, 3색 저울의 대표색이 되며, 2면도 작업대에서 앞뒤 디자인으로 굳습니다. 6부 진단 순서(주문서 → 실루엣 → 조형 → 색 → 2면도·자세)와 같은 차례입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① 주문서 다섯 줄을 영어 문장 다섯 개로 옮깁니다. ② 실루엣의 주인공 특징 하나를 크게 적습니다. ③ 3색 역할과 %를 적습니다. ④ 2면도를 요청할 때 뒤에서만 정할 것을 적습니다. ⑤ <a href="{pre}09_drawing_rules.html">9부 런웨이의 규칙 카드</a>를 앞에 붙이고, 다섯 줄로 결과를 채점합니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(거리 0.35, 비율 10, 밝기 0.2, 각도 0.94)과 모든 특징 값은 원리를 보이기 위한 예시입니다.</p></div>
<div class="next"><a href="{pre}06_failure_lab.html">← 6부 실패 사례 실험실</a><a href="{pre}08_next_version.html">8부 다음 버전 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

if __name__ == "__main__":
    JS = ["js_base.js", "@M", "js_practice_util.js", "js_tools.js", "js_fig.js", "js_panels.js", "js_practice.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "rules"), exist_ok=True)
    open(os.path.join(ROOT, "rules", "DRAWING_RULES.md"), "w", encoding="utf-8").write(rules.as_markdown())
    json.dump(rules.as_json(), open(os.path.join(ROOT, "rules", "drawing_rules.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    MX = model.export(); MX["DIAG"] = DIAG; MX["FAILAT"] = [f["at"] for f in FAILS]
    MX["RW"] = {k: dict(name=runway.NAME[k], role=runway.ROLE[k][0], cards=[[r[0], r[1], r[2], r[3]] for r in runway.CARD[k]], fixed=list(runway.IDENTITY[k])) for k in runway.MODELS3}; MX["RW_BASE"] = list(runway.BASE); MX["RW_LINES"] = list(runway.LINES5)
    parts = []
    for f in JS:
        parts.append("var M=" + json.dumps(MX, ensure_ascii=False) + ";\n" if f == "@M" else open(os.path.join(ROOT, "build", f)).read())
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(parts))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 2, "pages")
