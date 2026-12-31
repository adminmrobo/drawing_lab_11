**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 11 · 캐릭터 디자인편 — 주문서에서 2면도까지

연구실 가을 축제에서 다섯 명이 판타지 직업 코스튬을 입습니다. 같은 디자인 과제를 **작화 선생님**(눈과 손)과 **주판봇**(숫자와 표)이 서로 다르게 풀고, **초파리**가 단계마다 실험 결과로 판정합니다. 판정 결과는 선생님 7 · 주판봇 7 · 합작 6입니다. 8부에서는 배운 원리를 **AI에게 건네는 드로잉 규칙서**로 묶고, 마지막 9부에서는 완성한 다섯 벌을 **다음 버전(Then → Now)**으로 다듬습니다.

- 사이트: https://adminmrobo.github.io/drawing_lab_11/ (GitHub Pages, main 루트)
- 모델: 작화 선생님(1부, 화가 마법사) · 하루(2부, 별빛 기사) · 모아(3부, 정원 요정) · 시아(4부, 밤하늘 마법사) · 박사(5부, 탐험가). 그림은 단계마다 다섯 명 모두
- 평가단: X1 · X2 · X3

| 부 | 파일 | 단계 |
|---|---|---|
| 1 주문서와 순서 | 01_order.html | 여섯 단계의 순서 · 주문서 다섯 줄 · 꼬마 시안부터 · 회색 소체와 레이어 |
| 2 실루엣 | 02_silhouette.html | 검게 칠해도 누군지 · 튀는 곳 하나 · 다섯 가지 방법 · 세 안 이상 |
| 3 조형 정리 | 03_shape.html | 형태만 보기 · 가중 점수로 고르기 · 성격을 형태로 · 장식 양 |
| 4 색 세 가지 | 04_color.html | 70·25·5 · 대표색은 보조로 · 밝기 먼저 · 넓은 곳부터 |
| 5 2면도와 자세 | 05_turn_pose.html | 뒤집고 숨은 곳 정하기 · 키를 올리면 빈 곳 · 캐릭터다운 자세 · 디자인 그림의 각도 |
| 6 실패 사례 실험실 | 06_failure_lab.html | 진단 순서 + 실패 8종 + 꼬마 체형과 나이 |
| 7 실전 연습장 | practice/index.html | 주문서 공방 · 실루엣 판독대 · 3색 저울 · 2면도 작업대 |
| 8 다음 버전 — Then → Now | 08_next_version.html | 지킬 것과 바꿀 것 · 메아리 디테일 · 몸은 정면, 팔과 손으로 성격 · v1과 v2 두 줄 비교와 기록 |
| 9 런웨이 — AI에게 건네는 드로잉 규칙 | 09_drawing_rules.html | 하루·시아·모아의 규칙 카드 · 1세트(그대로) · 심사(X1·X2·X3·작화 선생님) · 2세트(보강판) · 최종 프롬프트와 클로징(박사·주판봇·초파리) |

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## 드로잉 규칙서

- `rules/DRAWING_RULES.md` — 사람과 AI가 함께 읽는 판(영어 규칙 + 한국어 요약)
- `rules/drawing_rules.json` — 프로그램에서 쓰는 판
- 현재 판 v2.0 (9부 런웨이 형식으로 바꿈)
- 짜임: ① 기준선 ② 다섯 명의 외형 고정값 ③ 모델별 규칙 카드(하루 형태 · 시아 표현 · 모아 마감, 2세트 문장과 1세트 참고) ④ 피할 실패 ⑤ 끝내기 전 점검
- 12편(작화선생의 인체 교실)과 GPT 이미지 작업 꾸러미의 금지 조건이 이 규칙서를 이어받습니다.

## 원리와 출처

さいとうなおき(사이토 나오키) 저서 Chapter 6 「オリジナルキャラの作り方」(p.221~237)에서 원리만 가져왔습니다(책 제목·출판사는 확인 중). 책의 그림·문장·도식·구성 순서·예시 캐릭터는 옮기지 않았고, 같은 원리를 연구실의 성인 인물과 축제 코스튬으로 새로 만들었습니다. 꼬마 체형은 이 시리즈 규칙에 따라 아크릴 스탠드·피규어 같은 물건으로만 그립니다. 연구실 캐릭터의 외형 고정값은 바꾸지 않습니다.

실험 패널의 숫자(실루엣 특징, 거리 기준, 확률, 가중치, 장식 범위, 3색 계획, 평가단 점수 등)는 모두 원리를 보이기 위한 예시값입니다.

## 그림

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- 순서: 축제 코스튬 설정 시트 5장 → 표지 10장(16비트 RPG 픽셀풍) → 본문 100장(1~5부 20단계 × 다섯 명) → 9부 다음 버전 설정 시트 5장·단체 비교 1장·본문 20장 → 직접 만들기 28장 → 실패 8장 → 규칙 시험대 10장
- 9부는 회원님이 보내 준 참고 그림(Then → Now 비교 등)에서 원리만 가져왔고, 참고 그림의 인물·의상·디자인은 쓰지 않았으며 그림 요청에 첨부하지도 않습니다.
- 받은 그림은 `python3 build/import_images.py <out 폴더>`로 WebP로 바꿔 넣습니다. 그림이 없으면 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.

- 인형으로 직접 돌려 보기: 2·3·5·8부 끝에 그 부의 자세나 표정을 한 일곱 인형을 두고 [캐릭터 엔진](https://adminmrobo.github.io/drawing_lab_engine_part01/)의 같은 장면으로 연결합니다(한국어판과 여섯 외국어판). 자료 `build/dolls.json`, 그림 `assets/dolls/`, 넣는 코드 `build/add_dolls.py`

## 빌드와 점검

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

기획안: `docs/SPEC.md` · 페르소나 검사: `docs/persona_review.md`

글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)
캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.

---

<a id="en"></a>

# Structure first drawing lab 11 · Character design volume — from order sheet to two-view sheet

At the autumn festival, five people wear fantasy job costumes. The same design task is solved differently by the **Illustrator** (eyes and hands) and **AbaBot** (numbers and tables), and the **Fruit Fly Researcher** judges each step with experimental results. The judgment result is Illustrator 7 · AbaBot 7 · joint 6. In Part 8, the principles learned are bundled into a **rule guide to hand to AI**, and in the final Part 9, the five finished outfits are refined as a **next version (Then → Now)**.

- Site: https://adminmrobo.github.io/drawing_lab_11/index.en.html (GitHub Pages, main root)
- Models: the Illustrator (Part 1, painter mage) · Haru (Part 2, starlight knight) · Moa (Part 3, garden fairy) · Sia (Part 4, night sky mage) · the Doctor (Part 5, explorer). Drawings are made for all five people at each step.
- Review panel: X1 · X2 · X3

| Part | Files | Step |
|---|---|---|
| 1 Order sheet and sequence | 01_order.html | The six-step sequence · five lines of the order sheet · starting from a chibi sketch · gray body and layers |
| 2 Silhouette | 02_silhouette.html | Recognizable in black · one standout spot · five methods · at least three versions |
| 3 조형 정리 | 03_shape.html | Look only at the shape · choose by weighted score · turn personality into form · amount of decoration |
| 4 Three colors | 04_color.html | 70·25·5 · the main color as the accent · brightness first · big areas first |
| 5 Two-view sheet and pose | 05_turn_pose.html | Turn it over and decide what is hidden · empty space when raising height · character-specific pose · angle of the design drawing |
| 6 Failure case lab | 06_failure_lab.html | Diagnostic sequence + 8 failures + chibi body and age |
| 7 Practice workshop | practice/index.html | Order sheet workshop · silhouette reading board · three-color scale · two-view workbench |
| 8 Next version — Then → Now | 08_next_version.html | What to keep and change · echo details · body faces front, arms and hands carry personality · compare and record v1 and v2 in two lines |
| 9 Runway — drawing rules for the AI | 09_drawing_rules.html | Rule cards for Haru, Sia, and Moa · Set 1 (as is) · review (X1·X2·X3·Illustrator) · Set 2 (reinforced) · final prompt and closing (the Doctor, AbaBot, Fruit Fly Researcher) |

## Language

This series is available in the original Korean and in six translations.

- How to choose: pick it from the 🌐 language selector at the top of the menu or from the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on first visiting a Korean page, if your browser language is a supported language, you are moved to that language version. If you open a translation address, it opens as is.
- Add `?lang=en` (or similar) at the end of the address to open it directly in that language.
- Translation files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## Drawing rules guide

- `rules/DRAWING_RULES.md` — the version both people and AI read (English rules + Korean summary)
- `rules/drawing_rules.json` — the version used by programs
- Current version v2.0 (reformatted into the Part 9 Runway format)
- Structure: ① baseline ② fixed appearance values for the five people ③ rule cards per model (Haru's form · Sia's expression · Moa's finish; Set 2 sentences and Set 1 reference) ④ failures to avoid ⑤ checks before finishing
- Volume 12 (The Illustrator's Figure Drawing Class) and the prohibitions in the GPT image job package carry over this rule guide.

## Principles and sources

From Chapter 6 「オリジナルキャラの作り方」(pp. 221–237) of the book by Saito Naoki, only the principles were taken (the book title and publisher are being verified). The book's drawings, text, diagrams, order of composition, and example characters were not copied; the same principles were rebuilt with adult lab characters and festival costumes. Chibi bodies are drawn only as objects such as acrylic stands and figures, following this series' rules. The fixed appearance values of the lab characters are not changed.

All numbers in the experiment panels (silhouette features, distance thresholds, probabilities, weights, decoration ranges, three-color plans, review scores, etc.) are example values to illustrate the principles.

## Figure

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- Order: festival costume reference sheets 5 → cover 10 (16-bit RPG pixel style) → body images 100 (20 steps of Parts 1–5 × five people) → Part 8 next-version reference sheets 5, group comparison 1, body images 20 → hands-on 28 → failures 8 → rule test 10
- Part 9 takes only the principles from the reference drawings you sent (such as a Then → Now comparison); the figures, outfits, and designs in the reference drawings are not used and are not attached to the drawing requests.
- 받은 그림은 `python3 build/import_images.py <out 폴더>`로 WebP로 바꿔 넣습니다. 그림이 없으면 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.

## Build and checks

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

Plan: `docs/SPEC.md` · persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and drawings may not be used without the permission of the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 先画结构 设计实验室 11 · 角色设计篇 — 从订单到二视图

在大学实验室的秋季庆典上，五人穿上奇幻职业的 cosplay。同一个设计课题由**作画老师**（眼与手）和**算盘宝**（数字与表格）各自以不同方式解答，**果蝇研究员**在每个阶段以实验结果判定。判定结果为：老师 7 · 算盘宝 7 · 合作 6。第8部将学到的原理整理为**交给 AI 的绘图规则书**，最后的第9部则把完成的五套服装用**下一版本（Then → Now）**再打磨。

- 网站：https://adminmrobo.github.io/drawing_lab_11/（GitHub Pages，main 根目录）
- 模特：作画老师（第1部，画家魔法师）· 哈鲁（第2部，星光骑士）· 茉雅（第3部，花园妖精）· 西娅（第4部，夜空魔法师）· 博士（第5部，探险家）。每个阶段五人都有画作。
- 评审团：X1 · X2 · X3

| 部 | 文件 | 步骤 |
|---|---|---|
| 1 脚本与顺序 | 01_order.html | 六个阶段的顺序 · 脚本五行 · 从小型草图开始 · 灰色体型与图层 |
| 2 剪影 | 02_silhouette.html | 涂黑也认得出是谁 · 一处突出 · 五种方法 · 三个以上方案 |
| 3 造型整理 | 03_shape.html | 只看形态 · 按加权分数选择 · 性格落到形态上 · 装饰的量 |
| 4 三种颜色 | 04_color.html | 70·25·5 · 代表色作辅助 · 先看明度 · 从大面积开始 |
| 5 两面图与姿态 | 05_turn_pose.html | 翻过来确定隐藏之处 · 抬头后的空白 · 角色式姿态 · 设计图角度 |
| 6 失败案例实验室 | 06_failure_lab.html | 诊断顺序 + 失败8种 + 小型体型与年龄 |
| 7 实战练习场 | practice/index.html | 脚本工坊 · 剪影判读台 · 三色天平 · 两面图工作台 |
| 8 下一版本 — Then → Now | 08_next_version.html | 保留什么与改什么 · 重复细节 · 身体正面，性格靠手臂与手 · v1与v2两行对比与记录 |
| 9 T台 — 交给AI的绘图规则 | 09_drawing_rules.html | 哈鲁、西娅、茉雅的规则卡 · 第1套（照原样）· 评审（X1·X2·X3·作画老师）· 第2套（加强版）· 最终提示词与收尾（博士·算盘宝·果蝇研究员） |

## 语言

本系列有韩文原版与外文译本六种可以阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框，或右下角的🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言为支持的语言，则会转到该语言版本。以译本地址进入则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## 绘图规则书

- `rules/DRAWING_RULES.md` —— 人与AI共同阅读的版本（英文规则 + 韩文摘要）
- `rules/drawing_rules.json` —— 程序使用的版本
- 当前版本 v2.0（改为第9部T台格式）
- 结构：① 基准线 ② 五人的外形固定值 ③ 各模特规则卡（哈鲁形态 · 西娅表现 · 茉雅收尾，第2套句子与第1套参考）④ 需避免的失败 ⑤ 完成前检查
- 第12篇（作画先生的人体教室）与 GPT 图像工作包中的禁止条件，接续本规则书。

## 原理与出处

仅取自斋藤直树（さいとうなおき）著作 Chapter 6「オリジナルキャラの作り方」（p.221~237）的原理（书名与出版社仍在确认中）。书中的插图、文字、示意图、结构顺序与示例角色未予引用，同样的原理以研究室的成年人物与庆典服装重新创作。小型体型依本系列规则仅以亚克力立牌、手办等物品绘制。研究室角色的外形固定值不做更改。

实验面板中的数字（剪影特征、距离标准、概率、权重、装饰范围、三色计划、评审分数等）均为展示原理的示例值。

## 图

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- 顺序：庆典服装设定图 5张 → 封面 10张（16位RPG像素风）→ 正文 100张（第1~5部 20个阶段 × 五人）→ 第9部下一版本设定图 5张·合照对比 1张·正文 20张 → 动手制作 28张 → 失败 8张 → 规则检验 10张
- 第9部的原理取自您提供的参考图（Then → Now 对比等），参考图中的人物、服装、设计均未使用，也未附在图片请求中。
- 받은 그림은 `python3 build/import_images.py <out 폴더>`로 WebP로 바꿔 넣습니다. 그림이 없으면 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.

## 构建与检查

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

企划书：`docs/SPEC.md` · 角色审查：`docs/persona_review.md`

文字 · 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 構造から描く 研究室11 · キャラクターデザイン編 — 依頼文から二面図まで

研究室の秋祭りで5人がファンタジーの職業コスチュームを着ます。同じデザインの課題を**作画先生**（目と手）と**アバボット**（数字と表）がそれぞれ違うやり方で解き、**ショウジョウバエ**が各段階を実験結果で判定します。判定結果は先生7・アバボット7・合作6です。8部では学んだ原理を**AIに渡す描画規則書**にまとめ、最後の9部では完成した5着を**次のバージョン（Then → Now）**で仕上げ直します。

- サイト: https://adminmrobo.github.io/drawing_lab_11/（GitHub Pages、main のルート）
- モデル: 作画先生（1部、画家の魔法使い）· ハル（2部、星明かりの騎士）· モア（3部、庭の妖精）· シア（4部、夜空の魔法使い）· 博士（5部、探検家）。絵は各段階で5人全員
- 評価団: X1 · X2 · X3

| 部 | ファイル | 段階 |
|---|---|---|
| 1 注文書と順序 | 01_order.html | 6段階の順序 · 注文書5行 · ミニ案から · 灰色の体型とレイヤー |
| 2 シルエット | 02_silhouette.html | 黒く塗っても誰か · 目立つ所一つ · 5つの方法 · 3案以上 |
| 3 Shape cleanup | 03_shape.html | 形だけ見る · 加重点数で選ぶ · 性格を形に · 飾りの量 |
| 4 色3つ | 04_color.html | 70・25・5 · 代表色は補助に · 明るさを先に · 広い所から |
| 5 2面図と姿勢 | 05_turn_pose.html | 裏返して隠れた所を決める · 頭身を上げると空いた所 · キャラクターらしい姿勢 · デザイン絵の角度 |
| 6 失敗事例の実験室 | 06_failure_lab.html | 診断の順序 + 失敗8種 + ミニキャラの体型と年齢 |
| 7 実践の練習場 | practice/index.html | 注文書工房 · シルエット判読台 · 3色の秤 · 2面図の作業台 |
| 8 次のバージョン — Then → Now | 08_next_version.html | 守ること・変えること · こだまのディテール · 体は正面、腕と手で性格 · v1とv2の二行比較と記録 |
| 9 ランウェイ — AIに渡す描画規則 | 09_drawing_rules.html | ハル・シア・モアの規則カード · 1セット（そのまま） · 審査（X1・X2・X3・作画先生） · 2セット（補強版） · 最終プロンプトと締めくくり（博士・アバボット・ショウジョウバエ） |

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選んでください。選んだ言語はブラウザに記憶されます。
- 自動切替：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## 描画規則書

- `rules/DRAWING_RULES.md` — 人とAIが一緒に読む版（英語の規則＋韓国語の要約）
- `rules/drawing_rules.json` — プログラムで使う版
- 現在の版 v2.0（9部ランウェイの形式に変更）
- 構成：① 基準線 ② 5人の外見の固定値 ③ モデル別の規則カード（ハルの形・シアの表現・モアの仕上げ、2セットの文と1セットの参考）④ 避ける失敗 ⑤ 終える前の点検
- 12編（作画先生の人体教室）とGPT画像の作業パッケージの禁止条件が、この規則書を引き継ぎます。

## 原理と出典

さいとうなおき（齊藤直樹）著 Chapter 6「オリジナルキャラの作り方」（p.221〜237）から原理のみを取り入れました（本のタイトル・出版社は確認中です）。本の絵・文章・図・構成の順序・例のキャラクターは転載していません。同じ原理を研究室の成人の人物と文化祭のコスチュームで新たに作りました。ミニキャラの体型はこのシリーズの規則に従い、アクリルスタンドやフィギュアのような物としてのみ描きます。研究室キャラクターの外見の固定値は変えません。

実験パネルの数字（シルエットの特徴、距離の基準、確率、重み、飾りの範囲、3色の計画、評価団の点数など）は、すべて原理を示すための例示値です。

## 図

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- 順序: 文化祭コスチュームの設定シート5枚 → 表紙10枚（16ビットRPGのピクセル風） → 本文100枚（1〜5部の20段階 × 5人） → 9部 次のバージョンの設定シート5枚・比較1枚・本文20枚 → 自分で作る28枚 → 失敗8枚 → 規則の試験台10枚
- 9部は会員の方から送っていただいた参考絵（Then → Nowの比較など）から原理のみを取り入れ、参考絵の人物・衣装・デザインは使っておらず、絵の依頼にも添付していません。
- 받은 그림은 `python3 build/import_images.py <out 폴더>`로 WebP로 바꿔 넣습니다. 그림이 없으면 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.

## ビルドと点検

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

企画書: `docs/SPEC.md` · ペルソナ検査: `docs/persona_review.md`

文 · アン・サンソン（株式会社M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。

---

<a id="uz"></a>

# Avval tuzilishni chizing — laboratoriya 11 · Personaj dizayni qismi: buyurtmadan 2-ko‘rinishgacha

Tadqiqot laboratoriyasi kuzgi festivalida besh kishi fantaziya kasblari kostyumlarini kiyadi. Bir xil dizayn vazifasini **Rassom ustoz** (koʻz va qoʻl) va **AbaBot** (raqamlar va jadval) oʻzicha hal qiladi, **Meva pashshasi tadqiqotchisi** esa har bosqichda tajriba natijasi bilan hukm chiqaradi. Hukm natijasi: ustoz 7 · AbaBot 7 · hamkorlik 6. 8-bobda oʻrganilgan tamoyillar **AI ga topshiriladigan chizish qoidalari kitobi** sifatida jamlanadi, 9-bobda esa tayyor besh kostyum **keyingi versiya (Then → Now)** bilan takomillashtiriladi.

- Sayt: https://adminmrobo.github.io/drawing_lab_11/index.uz.html (GitHub Pages, main ildizi)
- Modellar: Rassom ustoz (1-bob, sehrgar rassom) · Haru (2-bob, yulduzli ritsar) · Moa (3-bob, bogʻ perisi) · Sia (4-bob, tungi osmon sehrgari) · Doktor (5-bob, sayohatchi). Rasmlar har bosqichda besh kishining hammasi uchun chiziladi
- Baholovchilar: X1 · X2 · X3

| Bob | Fayllar | Bosqich |
|---|---|---|
| 1 Buyurtma varaqasi va tartib | 01_order.html | Olti bosqich tartibi · buyurtma varaqasining besh qatori · kichik eskizdan boshlash · kulrang tana va qatlamlar |
| 2 Siluet | 02_silhouette.html | Qora boʻlsa ham kim ekanini tanish · bitta ajralib turadigan joy · besh usul · kamida uchta variant |
| 3 Shakl tartibi | 03_shape.html | Faqat shaklni koʻrish · ogʻirlikli ball bilan tanlash · xarakterni shaklga aylantirish · bezak miqdori |
| 4 Uch rang | 04_color.html | 70·25·5 · asosiy rang yordamchi sifatida · avval yorqinlik · keng joydan boshlash |
| 5 Ikki tomonlama koʻrinish va poza | 05_turn_pose.html | Aylantirib yashiringan joyni belgilash · balandlik oshsa boʻsh joy · personajga xos poza · dizayn rasmining burchagi |
| 6 Xatolar laboratoriyasi | 06_failure_lab.html | Tashxis tartibi + 8 ta xato + kichik tana va yosh |
| 7 Amaliyot maydoni | practice/index.html | Buyurtma ustaxonasi · siluet tahlili · 3 rang tarozisi · 2 tomonlama ish stoli |
| 8 Keyingi versiya — Then → Now | 08_next_version.html | Saqlanadigan va oʻzgartiriladigan joylar · aks-sado detali · tana old tomondan, qoʻl va oyoq bilan xarakter · v1 va v2 ni ikki qatorda solishtirish va yozib qoʻyish |
| 9 Podium — AI ga topshiriladigan chizish qoidalari | 09_drawing_rules.html | Haru, Sia va Moa qoida kartochkalari · 1-toʻplam (aynan) · baholash (X1, X2, X3, Rassom ustoz) · 2-toʻplam (kuchaytirilgan) · yakuniy prompt va xulosa (Doktor, AbaBot, Meva pashshasi tadqiqotchisi) |

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrish mumkin.

- Tanlash: sahifaning eng yuqorisidagi 🌐 til tanlash oynasidan yoki pastki oʻng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi versiyaga oʻtadi. Tarjima manzili orqali kirsangiz, shu holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.til_kodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## Chizish qoidalari kitobi

- `rules/DRAWING_RULES.md` — odam va AI birga oʻqiydigan variant (ingliz qoidalari + koreyscha qisqacha mazmun)
- `rules/drawing_rules.json` — dasturda ishlatiladigan variant
- Joriy variant v2.0 (9-bob Podium shakliga oʻtkazilgan)
- Tuzilishi: ① asosiy chiziq ② besh kishining tashqi qiyofa qiymatlari ③ modellar boʻyicha qoida kartochkalari (Haru shakli · Sia ifodasi · Moa tugallanishi, 2-toʻplam jumlalari va 1-toʻplam havolasi) ④ qochish kerak boʻlgan xatolar ⑤ tugatishdan oldingi tekshiruv
- 12-qism (Rassom ustozning tana darsi) va GPT Image ish toʻplamidagi taqiqlar shu qoidalar kitobini davom ettiradi.

## Tamoyillar va manba

Saytō Naoki (さいとうなおき) «Oʻriginal personajlarni yaratish» (6-bob, p.221–237) kitobidan faqat tamoyillar olingan (kitob nomi va nashriyoti tekshirilmoqda). Kitobning rasmlari, matni, sxemalari, bob tartibi va namunaviy personajlari olinmagan; xuddi shu tamoyillar bilan laboratoriyaning kattalar personajlari va festival kostyumlari yangidan yaratilgan. Kichik tana faqat akril stend yoki figurka kabi buyumlar bilan chiziladi. Laboratoriya personajlarining tashqi qiyofa qiymatlari oʻzgarmaydi.

Tajriba panelidagi raqamlar (siluet xususiyatlari, masofa mezonlari, ehtimollar, ogʻirliklar, bezak diapazonlari, 3 rang rejasi, baholovchi ballari va hokazo) hammasi tamoyilni koʻrsatish uchun misoliy qiymatlardir.

## Rasm

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- Tartib: festival kostyumi sozlash varaqlari 5 ta → muqova 10 ta (16-bit RPG piksel uslubi) → asosiy matn 100 ta (1–5-boblarning 20 bosqichi × besh kishi) → 9-bob keyingi versiya sozlash varaqlari 5 ta, jamoaviy solishtirma 1 ta, matn 20 ta → oʻzi yasash 28 ta → xatolar 8 ta → qoidalar sinovi 10 ta
- 9-bob uchun Meva pashshasi tadqiqotchisining (Then → Now solishtirma va boshqalar) havola rasmlaridan faqat tamoyil olingan; havola rasmlaridagi personaj, kiyim va dizayn ishlatilmagan va soʻrovlarga ilova qilinmagan.
- 받은 그림은 `python3 build/import_images.py <out 폴더>`로 WebP로 바꿔 넣습니다. 그림이 없으면 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.

## Qurish va tekshirish

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

Reja: `docs/SPEC.md` · Persona tekshiruvi: `docs/persona_review.md`

Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personajlarning nomlari, sozlamalari va rasmlari huquq egasi Ahn Sangsunning ruxsatisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Сначала структура · Лаборатория 11 · Дизайн персонажа — от заказа до вида с двух сторон

На осеннем фестивале лаборатории пятеро наденут костюмы фэнтези-профессий. Одну и ту же задачу дизайна **Учитель-художник** (глаза и руки) и **АбаБот** (цифры и таблицы) решают по-разному, а **Исследователь-дрозофила** на каждом этапе выносит вердикт по результатам эксперимента. Итог вердикта: Учитель 7 · АбаБот 7 · совместно 6. В части 8 изученные принципы собираются в **свод правил для ИИ**, а в части 9 готовые пять образов дорабатываются по схеме **«Then → Now»**.

- Сайт: https://adminmrobo.github.io/drawing_lab_11/index.ru.html (GitHub Pages, корень main)
- Модели: Учитель-художник (часть 1, маг-художник) · Хару (часть 2, рыцарь звёздного света) · Моа (часть 3, фея сада) · Сия (часть 4, маг ночного неба) · Доктор (часть 5, исследователь). Рисунки на каждом этапе — все пятеро
- Экспертная комиссия: X1 · X2 · X3

| Часть | Файлы | Этап |
|---|---|---|
| 1 Заказ и порядок | 01_order.html | Шесть этапов по порядку · пять строк заказа · от мини-эскиза · серое тело и слои |
| 2 Силуэт | 02_silhouette.html | Узнаваемость в чёрном · одна выделяющаяся деталь · пять способов · три варианта и больше |
| 3 Структурное оформление | 03_shape.html | Смотреть форму · выбирать по взвешенным баллам · характер через форму · количество украшений |
| 4 Три цвета | 04_color.html | 70·25·5 · акцентный цвет — вспомогательным · сначала яркость · сначала большие области |
| 5 Вид с двух сторон и поза | 05_turn_pose.html | Перевернуть и найти скрытое · пустые места при росте · поза в духе персонажа · угол дизайн-рисунка |
| 6 Лаборатория ошибок | 06_failure_lab.html | Порядок диагностики + восемь ошибок + детское телосложение и возраст |
| 7 Практический полигон | practice/index.html | Мастерская заказа · пульт силуэта · весы трёх цветов · верстак вида с двух сторон |
| 8 Следующая версия — Then → Now | 08_next_version.html | Что сохранить и что менять · детали-отголоски · тело спереди, характер через руки и кисти · сравнение v1 и v2 в две строки и запись |
| 9 Подиум — свод правил для ИИ | 09_drawing_rules.html | Карточки правил Хару, Сии и Моа · набор 1 (как есть) · оценка (X1·X2·X3·Учитель-художник) · набор 2 (усиленный) · итоговый промпт и заключение (Доктор, АбаБот, Дрозофила) |

## Язык

Эта серия доступна на корейском (оригинал) и ещё на 6 языках.

- Как выбрать: в верхнем меню нажмите выбор языка 🌐 или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующую языковую версию. Если открыт адрес переводной версии, она откроется как есть.
- Добавьте в конец адреса `?lang=en` (или другой код), чтобы открыть нужный язык сразу.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## Свод правил рисования

- `rules/DRAWING_RULES.md` — версия для людей и ИИ (английские правила + краткое резюме на корейском)
- `rules/drawing_rules.json` — версия для программ
- Текущая версия v2.0 (переформатирована как часть 9 «Подиум»)
- Структура: ① базовая линия ② фиксированные внешние черты пяти персонажей ③ карточки правил для каждой модели (форма Хару · выражение Сии · отделка Моа, фразы для набора 2 и справка для набора 1) ④ ошибки, которых нужно избегать ⑤ проверка перед завершением
- Запреты из выпуска 12 (Анатомия персонажа Учителя) и пакета задач GPT Images продолжают этот свод правил.

## Принципы и источники

Взяты только принципы из книги さいとうなおき (Сайто Наоки), Chapter 6 「オリジナルキャラの作り方」 (стр. 221–237) (название книги и издательство уточняются). Рисунки, тексты, схемы, порядок изложения и пример персонажа из книги не перенесены; те же принципы применены заново к взрослым персонажам лаборатории и фестивальным костюмам. Детское телосложение по правилам этой серии показано только на акриловых подставках и фигурках. Фиксированные внешние черты персонажей лаборатории не меняются.

Все числа на экспериментальных панелях (признаки силуэта, пороги расстояний, вероятности, веса, диапазон украшений, план трёх цветов, баллы экспертной комиссии и т.п.) — учебные значения, созданные для демонстрации принципов.

## Рисунок

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- Порядок: листы фестивальных костюмов 5 → обложка 10 (пиксельный стиль 16-бит RPG) → основной текст 100 (20 этапов частей 1–5 × пятеро) → листы следующей версии 5, сводный лист 1, основной текст 20 → «сделай сам» 28 → ошибки 8 → проверка правил 10
- Часть 9 взяла из присланных автором рисунков-референсов (сравнение Then → Now и т.п.) только принцип; персонажи, одежда и дизайн из референсов не использованы и в запросы не прилагаются.
- Полученные рисунки конвертируются в WebP и вставляются командой `python3 build/import_images.py <out 폴더>`. Если рисунков нет, ставится заглушка «рисунок готовится», а эксперименты работают и без них.

## Сборка и проверка

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

План: `docs/SPEC.md` · Проверка персонажами: `docs/persona_review.md`

Текст — Ан Санъсон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, описания персонажей и рисунки не могут использоваться без разрешения правообладателя Ан Санъсона.

---

<a id="vi"></a>

# Vẽ cấu trúc trước Phòng nghiên cứu 11 · Thiết kế nhân vật — Từ phiếu yêu cầu đến hai mặt

Vào lễ hội mùa thu của phòng nghiên cứu, năm người sẽ mặc trang phục hóa trang nghề nghiệp kỳ ảo. Cùng một bài toán thiết kế được **Thầy vẽ** (mắt và tay) và **AbaBot** (số liệu và bảng) giải theo cách khác nhau, còn **Ruồi giấm** phán theo kết quả thí nghiệm ở từng bước. Kết quả phán quyết là Thầy 7 · AbaBot 7 · hợp tác 6. Ở Phần 8, các nguyên lý đã học được gộp thành **bộ quy tắc vẽ trao cho AI**, và ở Phần 9 cuối cùng, bộ năm trang phục đã hoàn thành được chỉnh sửa theo **phiên bản tiếp theo (Then → Now)**.

- Trang web: https://adminmrobo.github.io/drawing_lab_11/index.vi.html (GitHub Pages, gốc của nhánh main)
- Người mẫu: Thầy vẽ (Phần 1, pháp sư họa sĩ) · Haru (Phần 2, kỵ sĩ ánh sao) · Moa (Phần 3, tiên vườn) · Sia (Phần 4, pháp sư bầu trời đêm) · Tiến sĩ (Phần 5, nhà thám hiểm). Mỗi bước đều có tranh của cả năm người
- Hội đồng đánh giá: X1 · X2 · X3

| Phần | Tệp | Bước |
|---|---|---|
| 1 Phiếu yêu cầu và trình tự | 01_order.html | Sáu bước theo thứ tự · năm dòng phiếu yêu cầu · từ bản phác chibi · thân xám và lớp phủ |
| 2 Hình bóng | 02_silhouette.html | Tô đen vẫn nhận ra · một điểm nổi bật · năm cách · từ ba phương án trở lên |
| 3 Tổng hợp hình dáng | 03_shape.html | Chỉ nhìn hình dáng · chọn bằng điểm có trọng số · đưa tính cách vào hình dạng · lượng trang trí |
| 4 Ba màu | 04_color.html | 70·25·5 · màu đại diện làm màu phụ · độ sáng trước · bắt đầu từ diện tích lớn |
| 5 Hình hai mặt và dáng đứng | 05_turn_pose.html | Lật mặt và chọn chỗ giấu · chỗ trống khi tăng chiều cao · dáng đặc trưng · góc của bản vẽ thiết kế |
| 6 Phòng thí nghiệm lỗi | 06_failure_lab.html | Trình tự chẩn đoán + 8 lỗi + thể hình và tuổi của chibi |
| 7 Phòng luyện tập thực hành | practice/index.html | Xưởng phiếu yêu cầu · bảng đọc hình bóng · cân ba màu · bàn làm việc hai mặt |
| 8 Phiên bản tiếp theo — Then → Now | 08_next_version.html | Giữ gì và đổi gì · chi tiết tiếng vọng · thân nhìn thẳng, tay và tư thế thể hiện tính cách · so sánh v1 và v2 trong hai dòng và ghi lại |
| 9 Runway — quy tắc vẽ trao cho AI | 09_drawing_rules.html | Thẻ quy tắc của Haru, Sia và Moa · bộ 1 (giữ nguyên) · thẩm định (X1·X2·X3·Thầy vẽ) · bộ 2 (bản tăng cường) · lời nhắc cuối cùng và lời kết (Tiến sĩ, AbaBot, Ruồi giấm) |

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: Chọn trong hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: Khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_11/index.vi.html) |
<!-- /i18n:langtable -->

## Bộ quy tắc vẽ

- `rules/DRAWING_RULES.md` — bản để người và AI cùng đọc (quy tắc tiếng Anh + tóm tắt tiếng Hàn)
- `rules/drawing_rules.json` — bản dùng trong chương trình
- Phiên bản hiện tại v2.0 (đã chuyển sang định dạng Runway Phần 9)
- Cấu trúc: ① đường chuẩn ② giá trị cố định ngoại hình của năm người ③ thẻ quy tắc theo từng người mẫu (hình dáng của Haru · cách thể hiện của Sia · phần hoàn thiện của Moa; câu bộ 2 và tham chiếu bộ 1) ④ lỗi cần tránh ⑤ kiểm tra trước khi kết thúc
- Bài 12 (Lớp học cơ thể người của Thầy vẽ) và các điều kiện cấm trong gói việc GPT Image kế thừa bộ quy tắc này.

## Nguyên lý và nguồn

Chỉ lấy nguyên lý từ Chapter 6 「オリジナルキャラの作り方」 (p.221–237) trong sách của さいとうなおき (Saito Naoki) (tên sách và nhà xuất bản đang được xác nhận). Tranh, văn, sơ đồ, trình tự sắp xếp và nhân vật ví dụ của sách không được chép lại; cùng nguyên lý đó được dựng lại bằng nhân vật trưởng thành của phòng nghiên cứu và trang phục lễ hội. Thể hình chibi chỉ vẽ bằng đồ vật như tượng acrylic hay figure theo quy tắc của loạt bài. Giá trị cố định ngoại hình của nhân vật phòng nghiên cứu không đổi.

Các con số trong bảng thí nghiệm (đặc điểm hình bóng, mốc khoảng cách, xác suất, trọng số, phạm vi trang trí, kế hoạch ba màu, điểm hội đồng đánh giá, v.v.) đều là giá trị ví dụ để minh họa nguyên lý.

## Hình

- 요청문 187장: `docs/image_requests/`(37개 대화), `docs/구조먼저그리기연구실_11_캐릭터디자인편_그림요청_전체187장.zip`
- GPT 이미지 API 꾸러미: `docs/gpt_jobs/jobs.jsonl` + `tools/gpt_images.py`, `docs/구조먼저그리기연구실_11_캐릭터디자인편_GPT작업_187장.zip`
- Thứ tự: tranh thiết lập trang phục lễ hội 5 · bìa 10 (pixel RPG 16-bit) → nội dung 100 (20 bước của Phần 1–5 × năm người) → tranh thiết lập phiên bản tiếp theo ở Phần 9 5 · so sánh nhóm 1 · nội dung 20 → tự làm 28 → lỗi 8 → thử nghiệm quy tắc 10
- Phần 9 chỉ lấy nguyên lý từ tranh tham khảo (so sánh Then → Now, v.v.) do bạn đọc gửi; nhân vật, trang phục và thiết kế trong tranh tham khảo không được dùng và cũng không đính kèm vào yêu cầu vẽ.
- 받은 그림은 `python3 build/import_images.py <out 폴더>`로 WebP로 바꿔 넣습니다. 그림이 없으면 '그림 준비 중' 자리로 두며, 실험은 그림 없이도 모두 동작합니다.

## Xây dựng và kiểm tra

```
python3 build/build.py            # 페이지 + panels.js + rules/
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/check_pages.py      # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (file:// 로 연다)
python3 build/check_missions.py   # 연습장 미션 판정
python3 build/make_requests.py    # 그림 요청 꾸러미
python3 build/make_gpt_jobs.py    # GPT 이미지 작업 꾸러미
```

Bản kế hoạch: `docs/SPEC.md` · Rà soát persona: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên nhân vật, thiết lập và tranh thuộc bản quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép.
