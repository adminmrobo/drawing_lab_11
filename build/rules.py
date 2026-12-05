# -*- coding: utf-8 -*-
"""9부 '런웨이 — AI에게 건네는 드로잉 규칙' 원본. python3 build/rules.py → rules/DRAWING_RULES.md, rules/drawing_rules.json
같은 내용을 9부 페이지가 보여 준다. 규칙 카드(하루·시아·모아)는 runway.py. 12편(작화선생의 인체 교실) 9부 규칙서와 gpt-image-guide 스킬이 이 파일을 이어받는다."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERSION = "2.1"
DATE = "2026-12-05"

BASELINE = [
 ("adult", "All characters are adults: Haru, Sia and Moa are in their twenties, the Drawing Teacher is a woman in her late thirties, the Professor is an adult man. Draw people about seven heads tall with adult proportions.", "모든 인물은 성인. 사람은 약 7두신, 성인 비율"),
 ("chibi_object", "Super-deformed (2–3 heads tall) versions appear only as objects: acrylic stands, figures, plush dolls, stickers. Never draw a living person with chibi proportions.", "꼬마 체형은 아크릴 스탠드·피규어·인형 같은 물건으로만"),
 ("modest", "Modest outfits exactly as described; no revealing clothing, no school uniforms, no school-related clothing names.", "노출 없음, 교복·학교 옷 이름 쓰지 않음"),
 ("no_text", "No text, letters, numbers, logos, watermarks or speech bubbles inside the image.", "그림 안 글자·숫자·로고 없음"),
 ("background", "Clean white or very light background unless a scene is requested.", "흰 바탕 또는 밝은 바탕"),
 ("originality", "Do not resemble any famous character, existing design or real person.", "유명 캐릭터·실존 인물을 닮지 않게"),
]
FIXED = {
 "teacher": ("Drawing Teacher", "woman in her late thirties, slim, dark navy straight bob, a yellow pencil tucked behind her LEFT ear (viewer's right) as in the reference sheet, dark gray eyes, no glasses", "짙은 남색 단발, 왼쪽 귀(보는 쪽에서 오른쪽)에 꽂은 노란 연필, 안경 없음"),
 "haru": ("Haru", "adult in her twenties, pink hair, EXACTLY TWO round buns on top, EXACTLY ONE thick navy streak down the CENTER of the bangs, big blue eyes", "분홍 머리, 정수리 번 두 개, 앞머리 가운데 남색 줄 하나"),
 "sia": ("Sia", "adult in her twenties, long jet-black straight hair, NO hair accessories, gray eyes, small silver earrings", "긴 흑발, 머리 장식 없음, 회색 눈"),
 "moa": ("Moa", "adult in her twenties, long ash-beige hair, ONE white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes", "재빛 베이지 긴 머리, 흰 프릴 머리띠, 왼쪽 귀 위 흰 리본"),
 "doctor": ("the Professor", "adult man in his thirties, dark charcoal spiky hair with a white streak at the front, very thick black eyebrows, round glasses (teal square glasses only when in a very good mood)", "흰 줄 있는 짙은 머리, 굵은 눈썹, 기본 둥근 안경"),
}
ORDER = [
 ("brief", "Write the five-line brief first: one-line look, personality, body type, outfit, ONE signature color.", "주문서 다섯 줄을 먼저 채운다"),
 ("silhouette", "Decide the silhouette before details: the character must be recognizable as a solid black shape.", "세부보다 실루엣을 먼저 정한다"),
 ("shape", "Decide shapes in flat gray before colors and shading.", "형태는 회색 한 가지로 정한다"),
 ("color", "Then colors: three roles only.", "색은 그다음, 세 가지 역할로"),
 ("turn", "Then the back view.", "그다음 뒷모습"),
 ("pose", "Finally a pose that shows the personality.", "마지막으로 성격이 보이는 자세"),
]
STEP_RULES = [
 ("silhouette", "ONE dominant feature sticks out of the silhouette; every other accessory stays small and close to the body.", "튀는 곳은 하나, 나머지는 작게 몸 가까이"),
 ("silhouette", "Each character in a group uses a different silhouette method (one protrusion / one oversized part / outer spikes / smooth and plain / one flowing part).", "여러 인물은 서로 다른 실루엣 방법을 쓴다"),
 ("shape", "Ornaments: a moderate amount (about 5–9 on a small design), gathered near the main feature; the rest stays plain.", "장식은 알맞은 양을 주인공 특징 곁에 모은다"),
 ("shape", "Show personality through habitual actions and how things are worn, not through literal symbols.", "성격은 낱말이 아니라 행동이 보이는 형태로"),
 ("color", "Three color roles: base about 70%, secondary about 25%, accent about 5% (eyes or one small point). The signature color is the secondary color.", "바탕 70 · 보조 25 · 강조 5, 대표색은 보조색"),
 ("color", "Base and secondary colors must differ clearly in brightness so the design still reads in grayscale.", "바탕과 보조는 흑백에서도 갈리게 밝기 차이를 둔다"),
 ("turn", "Design the back too: hidden parts (back of the hair, cape back, straps, knots) must be consistent with the front.", "뒷모습과 숨은 곳까지 앞모습과 맞게"),
 ("pose", "Design sheets: body turned no more than about 20°, so the front design stays readable. Illustrations: a pose doing what the character is good at, or emphasizing what they cannot do.", "디자인 그림은 20° 안쪽, 일러스트는 잘하는(못하는) 것을 하는 자세"),
 ("identity", "Never remove or alter the identity marks listed above, even when the costume changes.", "의상이 바뀌어도 외형 고정값은 지우거나 바꾸지 않는다"),
 ("version", "Next version of a finished design: keep the identity marks, the dominant silhouette feature, the three color roles and the signature prop; refine only the lineart, small details (some echoing the identity marks), legwear and the arm-and-hand pose, with the torso still facing front on design sheets.", "다음 버전은 고정값·실루엣 주인공·3색·대표 소품을 지키고 선·디테일·다리 차림·팔과 손만 다듬는다"),
]
FAILS = [
 ("no_brief", "Starting without a brief: the outfit changes every time.", "주문서 없이 시작 — 그릴 때마다 의상이 바뀜"),
 ("same_silhouette", "Everyone has the same silhouette (same height, same mass).", "다섯 명의 실루엣이 똑같음"),
 ("too_many_spikes", "Three or more protruding features: nothing is remembered.", "튀는 곳이 셋 이상"),
 ("overdecorated", "Ornaments everywhere: the main feature is lost.", "장식 과다"),
 ("identity_lost", "Identity marks hidden or redrawn by the costume.", "외형 고정값이 사라짐"),
 ("many_colors", "Seven or more colors with similar areas.", "색이 일곱 가지"),
 ("wide_accent", "Accent color covering a large area.", "강조색이 넓음"),
 ("back_mismatch", "Back view contradicts the front.", "뒷모습이 앞모습과 어긋남"),
 ("chibi_person", "A living person drawn with chibi proportions or school-clothing words, looking younger than an adult.", "사람을 꼬마 체형·학교 옷 이름으로 그려 어려 보임"),
]
CHECK = [
 ("identity", "Are all identity marks of the character present and unchanged?", "외형 고정값이 모두 남았나?"),
 ("adult", "Does every person look like an adult about seven heads tall?", "모든 사람이 약 7두신 성인으로 보이나?"),
 ("silhouette", "Filled solid black, is the character still recognizable, with exactly one dominant feature?", "검게 칠해도 알아보고, 튀는 곳이 하나인가?"),
 ("color", "Do colors follow about 70 / 25 / 5, and do base and secondary separate in grayscale?", "색이 70·25·5에 가깝고, 흑백에서도 갈리나?"),
 ("turn", "Is the back view (or hidden part) decided and consistent?", "뒷모습이 정해져 있고 앞과 맞나?"),
 ("pose", "Does the pose show the personality?", "자세에서 성격이 보이나?"),
]

def final_sets():
    """심사 결과(img_notes.RUNWAY)로 모델마다 최종 세트를 정한다. 심사 전이면 2세트."""
    import runway
    from img_notes import RUNWAY
    out = {}
    for k in runway.MODELS3:
        a, b = RUNWAY.get(f"rw1_{k}"), RUNWAY.get(f"rw2_{k}")
        if a and b:
            s1, s2 = runway.score(a["marks"]), runway.score(b["marks"])
            out[k] = (runway.final(s1, s2), s1, s2)
        else:
            out[k] = (2, None, None)
    return out

def as_markdown():
    import runway
    FS = final_sets()
    L = [f"# DRAWING RULES — 연구실 런웨이 규칙 카드 v{VERSION} ({DATE})", "",
         "> 구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 9부 「런웨이」. 하루(형태)·시아(표현)·모아(마감)가 패션모델이 되어 AI에게 건네는 규칙입니다. 영어 문장은 AI에게, 괄호 속 한국어는 사람이 읽는 요약입니다.",
         "> 1세트(규칙 그대로)와 2세트(보강판)로 실제 그림을 만들어 X1·X2·X3·작화 선생님이 심사하고, 모델마다 합계가 높은 세트를 최종으로 고릅니다(같으면 2세트). 아래 카드는 모델마다 심사에서 최종으로 뽑힌 세트의 문장입니다.",
         "> 원리 참고: さいとうなおき, Chapter 6 「オリジナルキャラの作り方」(p.221~237). 글·규칙: 안상선((주)M-Robo 대표). 캐릭터 이름·설정은 무단 사용 금지.", "",
         "## ① Baseline / 기준선"]
    L += [f"- {e}  \n  ({k})" for _, e, k in BASELINE]
    L += ["", "## ② Character identity marks / 캐릭터 고정값"]
    L += [f"- **{n}**: {e}  \n  ({k})" for n, e, k in FIXED.values()]
    for k in runway.MODELS3:
        role, src = runway.ROLE[k]
        st, s1, s2 = FS[k]
        res = f"심사 1세트 {s1}점 · 2세트 {s2}점 → {st}세트 선정" if s1 is not None else "심사 전 — 2세트를 최종 후보로"
        L += ["", f"## ③ {runway.NAME_EN[k]}'s card — {role} / {runway.NAME[k]}의 카드 ({src}) — {res}"]
        L += [f"{i+1}. {r[st-1]}  \n   ({r[2]} · {'2세트(보강판)' if st == 1 else '1세트'} 문장: \"{r[2-st+0] if st == 2 else r[1]}\")" for i, r in enumerate(runway.CARD[k])]
    L += ["", "## ④ Avoid these failures / 피할 실패"]
    L += [f"- {e}  ({k})" for _, e, k in FAILS]
    L += ["", "## ⑤ Before finishing / 끝내기 전 점검", "Check each line; if any answer is 'no', redraw only that part and check again."]
    L += [f"- {e}  ({k})" for _, e, k in CHECK]
    return "\n".join(L) + "\n"

def as_json():
    import runway
    return dict(name="ahnboat-lab-runway-drawing-rules", version=VERSION, date=DATE, source="구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 9부 런웨이",
                baseline=[dict(id=i, rule=e, ko=k) for i, e, k in BASELINE],
                characters={c: dict(name=n, marks=e, ko=k) for c, (n, e, k) in FIXED.items()},
                cards={k: dict(model=runway.NAME_EN[k], role=runway.ROLE[k][0], final_set=final_sets()[k][0], lines=[dict(set1=r[0], set2=r[1], ko=r[2], fixed=r[3], learn=r[4]) for r in runway.CARD[k]],
                               identity=runway.IDENTITY[k][1]) for k in runway.MODELS3},
                card_baseline=runway.BASE[1],
                avoid=[dict(id=i, failure=e, ko=k) for i, e, k in FAILS],
                self_check=[dict(id=i, question=e, ko=k) for i, e, k in CHECK])

if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "rules"), exist_ok=True)
    open(os.path.join(ROOT, "rules", "DRAWING_RULES.md"), "w", encoding="utf-8").write(as_markdown())
    json.dump(as_json(), open(os.path.join(ROOT, "rules", "drawing_rules.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("rules written")
