# -*- coding: utf-8 -*-
"""GPT 이미지 API 작업 꾸러미 만들기 — jobs.jsonl + tools/gpt_images.py + 참고 그림. python3 build/make_gpt_jobs.py
프롬프트 원본은 make_requests.py의 PROMPTS (Genspark 요청문과 같은 문장)."""
import os, sys, json, zipfile
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import PROMPTS, WHO_OF, REFS, ROOT
from content_make import SPEC
OUTD = os.path.join(ROOT, "docs", "gpt_jobs")
SHEET = {k: "out:ref_cos_" + k for k in ["teacher", "haru", "sia", "moa", "doctor"]}
def refs_for(key):
    fn, page, part, alt, pr, st = PROMPTS[key]
    chars = WHO_OF[key]
    r = []
    if key.startswith("ref_v2_"):
        r.append("out:ref_cos_" + key[7:])            # v2 설정 시트는 v1 설정 시트를 바탕으로 다듬는다
    if key.startswith(("b9_", "m9_")) and key != "b9_lineup":
        r += ["out:ref_v2_" + c for c in chars if c in SHEET]
    sp = SPEC.get(key[:-1] + "a", {}) if key[0] == "m" else {}
    if key[0] == "m" and key.endswith("b") and sp.get("new"):
        if sp.get("who") == "all":
            return []                                # 실루엣 시트 B는 참고 그림 없이(검게 번지는 일 방지)
    elif key[0] == "m" and key.endswith("b"):
        r.append("out:" + key[:-1] + "a")           # B는 A 결과를 바탕으로 한 가지만 바꾼다
    for c in chars:
        if key.startswith("ref_"):
            r += ["refs/" + x for x in REFS.get(c, [])]
            continue
        if c in SHEET and not key.startswith(("cover", "r_")):   # 규칙 시험대는 A·B 모두 코스튬 시트 없이(공정한 비교)
            r.append(SHEET[c])
        lst = REFS.get(c, [])
        r += ["refs/" + x for x in (lst[:1] if len(chars) > 2 else lst)]
    if st == "pixel":
        r.append("refs/pixel_style_ref_prev_cover.png")
    out = []
    for x in r:
        if x not in out:
            out.append(x)
    return out[:10]
jobs = []
for key, (fn, page, part, alt, pr, st) in PROMPTS.items():
    size = "1536x1024" if pr.startswith(("Illustration, wide", "Website top cover", "Character turnaround")) else "1024x1536"
    jobs.append(dict(key=key, page=page, part=part, alt=alt, size=size, refs=refs_for(key), prompt=pr))
os.makedirs(OUTD, exist_ok=True)
with open(os.path.join(OUTD, "jobs.jsonl"), "w", encoding="utf-8") as f:
    for j in jobs:
        f.write(json.dumps(j, ensure_ascii=False) + "\n")
readme = f"""구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 — GPT 이미지 API 작업 꾸러미 ({len(jobs)}장)

1) 이 폴더에서:  pip install openai pillow
2) API 키는 환경 변수로만:  export OPENAI_API_KEY=...   (PowerShell: $env:OPENAI_API_KEY="...")
3) 목록 확인(비용 0):        python gpt_images.py --dry-run
4) 2장만 시험:               python gpt_images.py --limit 2
5) 전체:                     python gpt_images.py
   - 축제 코스튬 설정 시트(ref_cos_*) 5장, 9부 v2 설정 시트(ref_v2_*) 5장과 각 A 그림이 먼저 만들어지고, 뒤 그림은 그 결과를 참고 그림으로 씁니다.\n   - 그림 수가 많으니({len(jobs)}장) --limit으로 나눠 돌려도 됩니다. 다시 실행하면 이미 만든 그림은 건너뜁니다.
   - 중간에 멈춰도 다시 실행하면 이미 만든 그림은 건너뜁니다.
   - 화질: --quality low / medium(기본) / high,  모델: --model gpt-image-2.5-sunburst(기본, 참고 그림 편집에 강함). 없으면 gpt-image-2.5-flare → gpt-image-2 순서로 자동으로 바꿉니다
6) 끝나면 out 폴더와 log.csv를 zip으로 묶어 보내 주세요. 웹용 WebP 변환·16:9 자르기·페이지 반영은 이쪽에서 합니다.

크기: 가로 1536×1024, 세로 1024×1536 (표지·16:9 그림은 받은 뒤 16:9로, 3:2 그림은 그대로 1200×800으로 씁니다).
"""
open(os.path.join(OUTD, "README.txt"), "w", encoding="utf-8").write(readme)
zp = os.path.join(ROOT, "docs", f"구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_{len(jobs)}장.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(OUTD, "jobs.jsonl"), "gpt_jobs/jobs.jsonl")
    z.write(os.path.join(OUTD, "README.txt"), "gpt_jobs/README.txt")
    z.write(os.path.join(ROOT, "tools", "gpt_images.py"), "gpt_jobs/gpt_images.py")
    used = sorted({r[5:] for j in jobs for r in j["refs"] if r.startswith("refs/")})
    for r in used:
        z.write(os.path.join(ROOT, "assets", "refs", r), "gpt_jobs/refs/" + r)
print("jobs", len(jobs), "refs", len(used), "→", os.path.basename(zp))
