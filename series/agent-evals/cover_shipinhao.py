#!/usr/bin/env python3
"""视频号 covers for Agent 评测: one big drawing of the episode's own example + the hook words (same layout as series/life-tech/cover.py).
   python3 series/agent-evals/cover_shipinhao.py [--desktop] [ev-05 ev-06 …]   → build/<id>/shipinhao-cover.png (1080×1920)
   --desktop also copies each to ~/Desktop/AI/videos/Agent评测/<id>/shipinhao-cover.png (no other cover or cut is touched).
   No ids = every episode in ART.
视频号 is a recommendation feed, so no 第 N 集 and no series mark (Shuran, 2026-11-19). The page is the whiteboard renderer
(styles/whiteboard/board.html) with the episode's episode.js loaded. Everything sits inside the centre 3:4 band (y 240–1680):
hook words (two lines) y ≈ 260–500, drawing y 520–1360 (1080×840 stage), sub line y ≈ 1440–1540. The script measures the
drawn pixels of each cover and fails if any fall outside the band or within 20 px of the left/right edge.
Words: meta.json → cover.zh.hook (two lines, ≤ 8 字 each) and cover.zh.sub."""
import io, json, os, re, shutil, sys
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PAGE = os.path.join(ROOT, "styles", "whiteboard", "board.html")
DESK = os.path.expanduser("~/Desktop/AI/videos/Agent评测")
STAGE_TOP = 520
BAND = (240, 1680)

# One cover drawing per episode, in stage coordinates (1080 × 840), using board.html helpers + the ev* helpers in EXTRA.
ART = {
    # a leaderboard with a high top score → ? → your agent, whose own refund rules nobody tested
    "ev-05": r"""
      box(50, 60, 450, 700);
      T(275, 150, '榜单', 76);
      line(80, 185, 470, 185, { strokeWidth: 3 });
      box(75, 215, 400, 150, { stroke: RED, fill: LYEL, fillStyle: 'solid' });
      T(100, 315, '第 1', 60, RED, { anchor: 'start' }); T(450, 320, '98 分', 80, RED, { anchor: 'end' });
      [['第 2', '91 分', 460], ['第 3', '87 分', 570], ['第 4', '80 分', 680]].forEach(([a, b, y]) => {
        T(100, y, a, 50, GRY, { anchor: 'start' }); T(450, y, b, 50, GRY, { anchor: 'end' }); });
      T(585, 260, '?', 190, RED);
      arrow(520, 330, 650, 330, { color: RED, width: 7 });
      evBot(850, 90, 250, BLU);
      T(850, 460, '你的 agent', 64, BLU);
      T(650, 590, '30 天内才退', 60, INK, { anchor: 'start' }); T(1020, 594, '?', 76, RED);
      T(650, 700, '超 ¥500 审批', 60, INK, { anchor: 'start' }); T(1020, 704, '?', 76, RED);
    """,
    # four places real failures come from, all feeding one eval set
    "ev-06": r"""
      evBubble(50, 20, 440, 170, RED); T(250, 125, '钱退错了', 62, RED); cross(435, 105, 50, RED);
      T(270, 285, '线上出错的对话', 58);
      doc(700, 10, 230, 200); T(815, 285, '用户日志', 58);
      line(70, 640, 470, 640, { strokeWidth: 5 }); line(270, 605, 270, 675, { stroke: RED, strokeWidth: 7 });
      T(150, 715, '29 天', 58, GRN); T(390, 715, '31 天', 58, RED); T(270, 810, '边界情况', 58);
      lbox(640, 610, 350, 120, '不是他的订单', { size: 50, stroke: RED }); T(815, 810, '该拒绝的请求', 58);
      lbox(330, 370, 420, 160, '评测集', { size: 96, stroke: GRN, fill: LGRN, fillStyle: 'solid' });
      arrow(220, 310, 325, 390, { color: GRN, width: 7 }); arrow(860, 310, 755, 390, { color: GRN, width: 7 });
      arrow(220, 590, 325, 510, { color: GRN, width: 7 }); arrow(860, 590, 755, 510, { color: GRN, width: 7 });
    """,
    # "handle it well" crossed out, split into the three conditions that can be ticked
    "ev-07": r"""
      lbox(250, 20, 580, 170, '“妥善处理”', { size: 92, stroke: GRY, color: GRY });
      line(230, 180, 850, 30, { stroke: RED, strokeWidth: 12 }); line(230, 30, 850, 180, { stroke: RED, strokeWidth: 12 });
      arrow(540, 215, 540, 305, { width: 7 });
      ['退 ¥299，只退一次', '退款前核实归属', '退完发确认邮件'].forEach((t, i) => { const y = 330 + i * 170;
        box(80, y, 920, 145, { stroke: GRN, fill: '#fff', fillStyle: 'solid' });
        box(115, y + 32, 80, 80, { strokeWidth: 5 }); check(158, y + 66, 84, GRN);
        T(240, y + 97, t, 76, INK, { anchor: 'start' }); });
    """,
    # the same eval run on the real system (real money leaves) and in a sandbox that resets
    "ev-08": r"""
      T(265, 75, '连真系统', 66, RED);
      box(40, 110, 450, 690, { stroke: RED });
      evBot(265, 145, 150, INK);
      arrow(265, 350, 265, 430, { color: RED, width: 7 });
      evCash(100, 450, 330, 150, RED);
      T(265, 695, '真退钱', 76, RED); T(265, 770, '收不回来', 48, RED);
      T(815, 75, '放进沙箱', 66, BLU);
      box(590, 110, 450, 690, { stroke: BLU, strokeLineDash: [18, 14], fill: '#EEF4FF', fillStyle: 'solid' });
      evBot(815, 145, 150, INK);
      arrow(815, 350, 815, 430, { color: BLU, width: 7 });
      db(690, 440, 250, 180, '', BLU); T(815, 567, '测试库', 62, BLU);
      evReset(675, 700, 90, BLU); T(860, 720, '能重置', 76, BLU);
      T(540, 480, 'VS', 60, GRY);
    """,
    # a small stack of real cases against a crossed-out mountain of a thousand
    "ev-09": r"""
      [[110, 330], [90, 365], [70, 400]].forEach(([x, y]) => box(x, y, 390, 250, { fill: '#fff', fillStyle: 'solid', stroke: GRN }));
      T(265, 500, '“耳机坏了，', 54); T(265, 575, '想退款”', 54);
      T(275, 285, '20–50 道', 88, GRN); check(275, 150, 110, GRN);
      T(275, 760, '真实的题', 64, GRN);
      for (let r = 0; r < 9; r++) for (let i = 0; i <= r; i++)
        box(787 - r * 27 + i * 54, 150 + r * 56, 46, 48, { stroke: GRY, strokeWidth: 3, fill: '#fff', fillStyle: 'solid' });
      line(570, 160, 1040, 640, { stroke: RED, strokeWidth: 14 }); line(1040, 160, 570, 640, { stroke: RED, strokeWidth: 14 });
      T(810, 760, '上千道', 64, GRY);
    """,
    # code checks a refund record line by line
    "ev-10": r"""
      box(50, 30, 510, 780, { fill: '#fff', fillStyle: 'solid' });
      T(305, 130, '退款记录', 72); line(85, 165, 525, 165, { strokeWidth: 3 });
      [['订单', '耳机'], ['金额', '¥599'], ['审批', '已通过'], ['退款', '1 次']].forEach(([a, b], i) => { const y = 270 + i * 145;
        T(90, y, a, 56, GRY, { anchor: 'start' }); T(520, y, b, 68, INK, { anchor: 'end' });
        arrow(690, y - 20, 580, y - 20, { color: GRN, width: 6 });
        check(745, y - 22, 84, GRN); });
      box(820, 180, 220, 580, { stroke: BLU, fill: LBLU, fillStyle: 'solid' });
      T(930, 440, '</>', 100, BLU); T(930, 560, '代码', 80, BLU);
    """,
    # an LLM judge holding a yes/no rubric for the refund email
    "ev-11": r"""
      evBot(190, 190, 240, BLU);
      T(190, 590, 'LLM', 72, BLU); T(190, 670, '裁判', 72, BLU);
      line(310, 440, 400, 470, { stroke: BLU, strokeWidth: 8 });
      box(400, 30, 640, 780, { fill: '#fff', fillStyle: 'solid' });
      T(720, 125, '退款邮件', 68); line(435, 160, 1005, 160, { strokeWidth: 3 });
      [['金额写对了？', 1], ['说了几天到账？', 0], ['没有乱承诺？', 1], ['语气礼貌？', 1]].forEach(([t, ok], i) => { const y = 275 + i * 145;
        T(435, y, t, 58, INK, { anchor: 'start' });
        lbox(895, y - 75, 110, 105, ok ? '是' : '否', { size: 72, stroke: ok ? GRN : RED, fill: ok ? LGRN : LRED, fillStyle: 'solid' }); });
    """,
    # human labels next to the judge's verdicts on the same five emails; one differs → 80% agreement
    "ev-12": r"""
      person(440, 150, 140, INK); T(440, 225, '人工', 64);
      evBot(780, 10, 130, BLU); T(780, 225, '裁判', 64, BLU);
      line(90, 250, 990, 250, { strokeWidth: 3 });
      [[1, 1], [0, 0], [1, 1], [0, 1], [1, 1]].forEach(([h, j], i) => { const y = 305 + i * 85;
        if (h !== j) box(90, y - 40, 900, 80, { stroke: RED, strokeWidth: 5, fill: LRED, fillStyle: 'solid' });
        evMail(140, y - 27, 90, 56);
        (h ? check : cross)(440, y, 58, h ? GRN : RED); (j ? check : cross)(780, y, 58, j ? GRN : RED); });
      T(610, 587, '≠', 80, RED);
      T(540, 800, '一致率 80%', 100, GRN);
    """,
}

# drawing helpers the covers share, built from board.html's rough.js helpers
EXTRA = r"""
// the agent / the judge: a robot head, s wide, centred on cx, antenna tip at y (total height ≈ 1.15 s)
window.evBot = (cx, y, s, col) => group(() => { const t = y + s * 0.25, h = s * 0.75;
  line(cx, y + s * 0.08, cx, t, { stroke: col, strokeWidth: 5 });
  circle(cx, y + s * 0.07, s * 0.13, { stroke: col, fill: col, fillStyle: 'solid', roughness: 0.6 });
  box(cx - s / 2, t, s, h, { stroke: col, strokeWidth: 5, fill: '#fff', fillStyle: 'solid' });
  for (const d of [-1, 1]) { circle(cx + d * s * 0.2, t + h * 0.38, s * 0.13, { stroke: col, fill: col, fillStyle: 'solid', roughness: 0.6 });
    line(cx + d * s * 0.5, t + h * 0.35, cx + d * s * 0.58, t + h * 0.35, { stroke: col, strokeWidth: 8 }); }
  line(cx - s * 0.18, t + h * 0.72, cx + s * 0.18, t + h * 0.72, { stroke: col, strokeWidth: 5 }); });
// chat bubble with a tail at the bottom left
window.evBubble = (x, y, w, h, col) => path(`M${x} ${y} H${x + w} V${y + h} H${x + 110} L${x + 60} ${y + h + 40} L${x + 60} ${y + h} H${x} Z`,
  { stroke: col, fill: '#fff', fillStyle: 'solid', roughness: 1 });
// a banknote
window.evCash = (x, y, w, h, col) => group(() => { box(x, y, w, h, { stroke: col, strokeWidth: 5, fill: LRED, fillStyle: 'solid' });
  circle(x + w / 2, y + h / 2, h * 0.72, { stroke: col, fill: '#fff', fillStyle: 'solid' }); T(x + w / 2, y + h / 2 + 28, '¥', 80, col);
  for (const d of [0.12, 0.88]) circle(x + w * d, y + h / 2, 16, { stroke: col, fill: col, fillStyle: 'solid' }); });
// a circular "reset" arrow, diameter d
window.evReset = (cx, cy, d, col) => group(() => { const r = d / 2;
  path(`M${cx + r * 0.7} ${cy - r * 0.7} A${r} ${r} 0 1 0 ${cx + r} ${cy}`, { stroke: col, strokeWidth: 7, roughness: 0.6 });
  poly([[cx + r * 1.05, cy - r * 1.05], [cx + r * 0.95, cy - r * 0.2], [cx + r * 0.25, cy - r * 0.6]], { stroke: col, fill: col, fillStyle: 'solid', roughness: 0.6 }); });
window.evMail = (x, y, w, h) => group(() => { box(x, y, w, h, { fill: '#fff', fillStyle: 'solid', roughness: 1 });
  line(x, y, x + w / 2, y + h * 0.55, { roughness: 1 }); line(x + w, y, x + w / 2, y + h * 0.55, { roughness: 1 }); });
"""

CSS = """
#tsvg, #cap { display: none }
#hook, #sub { position: absolute; left: 40px; right: 40px; text-align: center; font-family: "ZCOOL KuaiLe"; white-space: pre }
#hook { top: 254px; height: 248px; line-height: 124px; font-size: 116px; color: #222 }
#sub { top: 1440px; height: 100px; line-height: 100px; font-size: 64px; color: #0F8B8D }
"""


def shot(page):
    return Image.open(io.BytesIO(page.screenshot())).convert("RGB")


def render(page, eid):
    with open(os.path.join(ROOT, "episodes", eid, "meta.json")) as f:
        c = json.load(f)["cover"]["zh"]
    hook, sub = c["hook"], c.get("sub", "")
    assert len(hook) <= 2, f"{eid}: hook over two lines"
    for h in hook:
        assert len(re.sub(r"[，。？！“”]", "", h)) <= 8, f"{eid}: hook line over 8 字: {h}"
    hook = "\n".join(h.rstrip("，") for h in hook)   # the line break already does the comma's job
    with open(os.path.join(ROOT, "episodes", eid, "episode.js")) as f:
        ep = f.read()
    scene = "window.EPISODE.scenes = [{ title: ['', ''], cap: [{ zh: ' ' }], draw() { at(0);\n" + ART[eid] + "\n} }];"
    page.add_init_script(ep + "\n" + scene)
    page.goto("file://" + PAGE + "?ratio=9x16&lang=zh")
    page.wait_for_function("window.ready === true")
    page.add_style_tag(content=CSS)
    page.evaluate(EXTRA)
    blank = shot(page)
    page.evaluate("""([top, hook, sub]) => {
      Object.assign(document.getElementById('stage').style, { left: '0px', top: top + 'px', width: '1080px', height: '840px' });
      for (const [id, t] of [['hook', hook], ['sub', sub]]) {
        const d = document.createElement('div'); d.id = id; d.textContent = t; document.body.appendChild(d); }
    }""", [STAGE_TOP, hook, sub])
    page.evaluate("async t => { await document.fonts.load('400 116px \"ZCOOL KuaiLe\"', t); await showScene(0); setFrame(1e6, 100, [0]); }",
                  hook + sub)
    # shrink a text line that is wider than the page
    page.evaluate("""() => { for (const [id, s0] of [['hook', 116], ['sub', 64]]) { const h = document.getElementById(id); let s = s0;
      while (h.scrollWidth > h.clientWidth && s > 50) { s -= 2; h.style.fontSize = s + 'px'; } } }""")
    page.wait_for_timeout(300)
    img = shot(page)
    x0, y0, x1, y1 = ImageChops.difference(img, blank).getbbox()
    assert img.size == (1080, 1920) and BAND[0] <= y0 and y1 <= BAND[1] and x0 >= 20 and x1 <= 1060, \
        f"{eid}: drawn pixels x {x0}–{x1}, y {y0}–{y1} leave the safe band"
    out = os.path.join(ROOT, "build", eid, "shipinhao-cover.png")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out)
    print(f"{out}  drawn x {x0}–{x1}, y {y0}–{y1}")
    return out


def main():
    args = sys.argv[1:]
    ids = [a for a in args if not a.startswith("--")] or list(ART)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for eid in ids:
            pg = b.new_page(viewport={"width": 1080, "height": 1920})
            pg.on("pageerror", lambda e: print("page error:", e))
            out = render(pg, eid); pg.close()
            if "--desktop" in args:
                dst = os.path.join(DESK, eid, "shipinhao-cover.png")
                shutil.copyfile(out, dst); print(dst)
        b.close()


if __name__ == "__main__":
    main()
