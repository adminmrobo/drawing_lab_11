# -*- coding: utf-8 -*-
"""본문에 적은 숫자를 model.py로 다시 계산해 맞는지 확인한다. python3 build/check_numbers.py"""
import os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
import model as m
ok = True
def eq(name, got, want, tol=0.0005):
    global ok
    good = abs(got - want) <= tol
    ok &= good
    print(("OK  " if good else "FAIL"), name, round(got, 4), "기대", want)
# 1부
for k, red in [("book", 0), ("color_first", 80), ("detail_first", 150), ("turn_late", 75)]:
    eq("순서 " + k + " 다시 하기", m.order_cost(m.ORDERS[k][1])[1], red)
eq("모든 순서 한 번씩", m.order_cost(m.ORDERS["book"][1])[0], 110)
eq("주문서 모두 빔", m.brief_ways([]), 23040); eq("선생님 한 줄 주문서", m.brief_ways(m.TEACHER_BRIEF), 48); eq("다섯 줄", m.brief_ways([k for k, _, _ in m.BRIEF]), 1)
eq("2.5두신 부위", m.parts_of(2.5), 12); eq("7두신 부위", m.parts_of(7), 30); eq("2.5두신 분", m.parts_of(2.5) * 3, 36); eq("7두신 분", m.parts_of(7) * 3, 90)
eq("꼬마 세 장 분", m.parts_of(2.5) * 3 * 3, 108); eq("전신 한 장 반 분", m.parts_of(7) * 3 * 1.5, 135); eq("40%", m.parts_of(2.5) / m.parts_of(7), 0.4)
for L, part, want in [("1", "outfit", 100), ("4", "outfit", 65), ("6", "outfit", 30), ("6", "fnm", 3), ("1", "fnm", 100)]:
    eq(f"레이어 {L} {part}", m.redraw(L, part), want)
# 2부
plain, cost = m.sil_table([]), m.sil_table(m.MODELS)
eq("평소 옷 알아봄", sum(m.nearest_other(plain, k)[1] >= m.SIL_OK for k in m.MODELS), 0)
eq("코스튬 알아봄", sum(m.nearest_other(cost, k)[1] >= m.SIL_OK for k in m.MODELS), 5)
eq("평소 하루–모아", m.dist(m.SIL_PLAIN["haru"], m.SIL_PLAIN["moa"]), 0.168)
eq("평소 선생님–박사", m.dist(m.SIL_PLAIN["teacher"], m.SIL_PLAIN["doctor"]), 0.150)
eq("평소 최대 최소거리", max(m.nearest_other(plain, k)[1] for k in m.MODELS), 0.176)
eq("코스튬 하루–모아", m.dist(m.SIL_COST["haru"], m.SIL_COST["moa"]), 0.581)
eq("코스튬 시아 최근접", m.nearest_other(cost, "sia")[1], 0.837)
for k, want in [("teacher", 0.747), ("haru", 0.700), ("sia", 0.586), ("moa", 0.792), ("doctor", 0.512)]:
    eq("혼자 코스튬 " + k, m.nearest_other(m.sil_table([k]), k)[1], want)
for n, want in [(1, 0.3), (3, 0.657), (5, 0.832), (10, 0.972)]:
    eq(f"{n}안", m.at_least_one(n), want)
eq("0.7^3", 0.7 ** 3, 0.343); eq("1→3안 폭", m.at_least_one(3) - m.at_least_one(1), 0.357); eq("3→5안 폭", m.at_least_one(5) - m.at_least_one(3), 0.175); eq("5→10안 폭", m.at_least_one(10) - m.at_least_one(5), 0.140)
eq("p0.5 두 안", m.at_least_one(2, 0.5), 0.75)
# 3부
for k, want in [("A", 6.8), ("B", 7.1), ("C", 7.2)]:
    eq(k + "안", m.opt_score(m.OPTIONS[k]), want)
for n, want in [(3, 3), (4, 6), (5, 10), (8, 28)]:
    eq(f"비교 {n}", m.pairs(n), want)
eq("성격 표 맞음", sum(v[1] == v[2] for v in m.TRAIT.values()), 2)
# 4부
eq("시아 처음", m.dev3(30, 65, 5), 80); eq("시아 망토", m.dev3(68, 27, 5), 4); eq("시아 원피스만", m.dev3(50, 45, 5), 40); eq("퀴즈 60·30·10", m.dev3(60, 30, 10), 20)
def gap(k, fix=False):
    p = [list(x) for x in m.PLAN3[k]]
    if fix and k in m.FIX3:
        i, n, h = m.FIX3[k]; p[i] = [n, h]
    return abs(m.lum(p[0][1]) - m.lum(p[1][1]))
for k, want in [("teacher", 0.326), ("haru", 0.277), ("sia", 0.662), ("moa", 0.165), ("doctor", 0.095)]:
    eq("밝기 차이 " + k, gap(k), want)
eq("모아 고침", gap("moa", True), 0.407); eq("박사 고침", gap("doctor", True), 0.261)
eq("크림", m.lum("#efe3c8"), 0.893); eq("연두", m.lum("#9ccc5a"), 0.728); eq("카키", m.lum("#7a7a5a"), 0.469); eq("황토", m.lum("#c08a3e"), 0.565); eq("풀색", m.lum("#5e8c35"), 0.486); eq("짙은 카키", m.lum("#4f4f3a"), 0.304)
eq("흑백 실패 수", sum(gap(k) < m.LUM_GAP for k in m.MODELS), 2)
# 5부
eq("뒤에서 정할 것 합", sum(len(v) for v in m.HIDDEN.values()), 15)
eq("몸 길이 2.5", m.body_len(2.5), 1.5); eq("몸 길이 7", m.body_len(7), 6); eq("4배", m.body_len(7) / m.body_len(2.5), 4)
eq("간격 꼬마", 1.5 / 6, 0.25); eq("간격 7두신", 6 / 6, 1.0); eq("필요 개수", 6 / 0.25, 24); eq("0.4 개수", 6 / 0.4, 15)
for t, want in [(15, 0.966), (20, 0.940), (30, 0.866), (45, 0.707), (60, 0.5)]:
    eq(f"cos {t}", m.front(t), want)
# 9부
eq("모두 지킴", m.keep_score(["fixed", "sil", "color", "prop"]), 1.0); eq("소품만 바꿈", m.keep_score(["fixed", "sil", "color"]), 0.9)
eq("실루엣 바꿈", m.keep_score(["fixed", "color", "prop"]), 0.7); eq("실루엣·소품 바꿈", m.keep_score(["fixed", "color"]), 0.6)
for k, want in [("teacher", 2), ("haru", 3), ("sia", 1), ("moa", 3), ("doctor", 2)]:
    eq("메아리 " + k, len(m.ECHO[k]), want)
eq("cos 10", m.front(10), 0.985); eq("cos 45 (8부)", m.front(m.POSE3["full"][1]), 0.707)
print("숫자 검산 통과" if ok else "숫자 검산 실패")
