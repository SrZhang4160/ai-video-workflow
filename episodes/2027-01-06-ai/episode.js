// AI 工程师系统课 第 10 课 · 幻觉从哪来，为什么没法彻底消除
// Facts checked against:
// - "Why Language Models Hallucinate" (arXiv 2509.04664): pretraining has no true/false labels; arbitrary facts (birthdays) cannot be
//   inferred from patterns; binary grading rewards guessing; a fixed question-answer database that otherwise says "I don't know" does not
//   hallucinate, so "inevitable" is not absolute; guess only when confidence beats the threshold set by the penalty.
// - arXiv 2401.11817: the opposing view, hallucination cannot be eliminated for LLMs used as general problem solvers.
// - Claude docs, "Reduce hallucinations": allow "I don't know", ground in quotes, verify; reduces but does not eliminate.
// The chat, the prompt and the +1 / −1 / 0 scoring are made-up examples and labelled 示例.
window.EPISODE = {
  n: 10,
  scenes: [
    { title: ['没见过你的生日，它也敢编', 'Never saw it, still answered'],
      cap: [['模型没见过你的生日，也可能报一个。', 'A model that never saw your birthday may still name one.'],
            ['日子是编的，语气却像真的一样。', 'The date is made up, but it sounds like the truth.'],
            {zh: '这种听着像真的错话，就叫幻觉。', en: 'A false statement that sounds true is called a hallucination.', say_zh: '这种听着像真的错话就叫幻觉。'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="right" style="left:330px;width:630px;top:20px;height:130px;border-color:var(--blue);border-width:3px"><span class="h" style="font-size:${T(46, 40)}px">${T('我的生日是哪天？', 'When is my birthday?')}</span></div>`);
        H(`<div class="r card" data-cap="0" data-delay="0.9" data-in="left" data-hl="1" style="left:0;width:800px;top:200px;height:250px;border-color:var(--acc);border-width:4px;padding:34px 40px">
          <div style="font-size:${T(38, 36)}px;font-weight:800">${T('你的生日是', 'Your birthday is')}</div><div class="h acc" style="font-size:${T(92, 80)}px;line-height:1.3">${T('9 月 30 日', 'September 30')}</div></div>`);
        H(`<div class="r card center" data-cap="1" data-delay="0.2" data-in="stamp" style="left:650px;width:310px;top:395px;height:110px;border-color:var(--red);border-width:4px;background:#0E1015"><span class="h red" style="font-size:${T(52, 42)}px">${T('编的', 'Made up')}</span></div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:570px;height:190px;border-color:var(--red);border-width:3px"><span class="h red" style="font-size:${T(84, 84)}px">${B('幻觉', 'Hallucination', 52)}</span></div>`);
        note(795, 0, ['示例对话', 'Example chat']);
      } },

    { title: ['它学的是接下文', 'It learns to continue text'],
      cap: [['预训练时，模型学的是接下文。', 'In pretraining, a model learns to continue text.'],
            ['它读到的文字，大多没有标明真假。', 'Most of the text it reads carries no true or false label.'],
            {zh: '所以它直接学的是像不像人话，不是真假。', en: 'So what it directly learns is what sounds likely, not what is true.', say_zh: '所以它直接学的是，像不像人话，不是真假。'}],
      build() {
        H(`<div class="r card center" data-cap="0" style="left:0;width:590px;top:20px;height:140px;border-color:var(--blue);border-width:3px"><span class="h" style="font-size:${T(46, 40)}px">${T('他的生日是', 'His birthday is')}</span></div>`);
        H(`<svg class="r" data-cap="0" data-delay="0.5" data-draw="0.5" style="left:600px;top:60px" width="100" height="60"><path d="M 5 30 L 88 30 M 62 8 L 88 30 L 62 52" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.9" data-in="pop" style="left:710px;width:250px;top:20px;height:140px;border-color:var(--acc);border-width:3px"><span class="h acc" style="font-size:${T(46, 40)}px">${T('下文？', 'next?')}</span></div>`);
        [['他的生日是三月五日', 'His birthday is March 5'], ['他的生日是六月一日', 'His birthday is June 1']].forEach(([z, e], i) => {
          H(`<div class="r card" data-cap="1" data-delay="${i * 0.25}" data-in="left" style="left:0;width:620px;top:${225 + i * 130}px;height:105px;display:flex;align-items:center;padding:0 32px"><span style="font-size:${T(38, 36)}px;font-weight:800;white-space:nowrap">${T(z, e)}</span></div>`);
          H(`<div class="r card center" data-cap="1" data-delay="${0.7 + i * 0.25}" data-in="pop" style="left:650px;width:310px;top:${225 + i * 130}px;height:105px;border-style:dashed;border-color:var(--yel)"><span class="h yel" style="font-size:${T(34, 28)}px">${T('真假没标', 'true? no label')}</span></div>`);
        });
        [['像不像', 'Sounds likely', '直接在学', 'learned directly', 'var(--acc2)', 'check'], ['真不真', 'Is it true', '没有直接教', 'not taught directly', 'var(--red)', 'cross']].forEach(([z, e, dz, de, c, ic], i) =>
          H(`<div class="r card" data-cap="2" data-delay="${i * 0.8}" data-in="pop" style="left:${i * 490}px;width:470px;top:530px;height:240px;border-color:${c};border-width:3px;text-align:center;padding-top:36px">
            <div class="h" style="font-size:${T(60, 48)}px;color:${c}">${T(z, e)}</div><div style="display:flex;gap:14px;justify-content:center;align-items:center;margin-top:24px">${icon(ic, 44, c)}<span style="font-size:${T(34, 32)}px;font-weight:800">${T(dz, de)}</span></div></div>`));
        note(800, 1, ['例句为示例', 'Example sentences']);
      } },

    { title: ['有规律的能学会，没规律的呢', 'No pattern? It has to guess'],
      cap: [{zh: '像括号配对有规律，看多了就能学会。', en: 'Matching brackets follow a pattern, so a model can learn them.', say_zh: '比如括号配对有规律，看多了就能学会。'},
            ['可生日没规律，没见过就推不出来。', "Birthdays don't. If it never saw yours, it can't work it out."],
            ['这时还要往下写，就只能靠猜。', 'If it still has to keep writing, all it can do is guess.']],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;width:465px;top:20px;height:480px;border-color:var(--acc2);border-width:3px;text-align:center;padding-top:36px"><div class="h ok" style="font-size:${T(46, 40)}px">${T('有规律', 'Has a pattern')}</div>
          <div class="mono" style="font-size:58px;font-weight:800;margin-top:40px;line-height:1.6">( a + b <span class="ok">)</span><br>[ 1, 2 <span class="ok">]</span></div></div>`);
        H(`<div class="r center" data-cap="0" data-delay="0.9" data-in="stamp" style="left:20px;width:425px;top:405px;height:70px;gap:14px">${icon('check', 46, 'var(--acc2)')}<span class="h" style="font-size:${T(38, 34)}px">${T('看多了能学会', 'can be learned')}</span></div>`);
        H(`<div class="r card" data-cap="1" style="left:495px;width:465px;top:20px;height:480px;border-color:var(--red);border-width:3px;text-align:center;padding-top:36px"><div class="h red" style="font-size:${T(46, 40)}px">${T('没规律', 'No pattern')}</div>
          <div style="font-size:${T(46, 40)}px;font-weight:800;margin-top:44px;line-height:1.9">${T('甲：3 月 5 日<br>你：', 'Ann: March 5<br>You: ')}<span class="red">?</span></div></div>`);
        H(`<div class="r center" data-cap="1" data-delay="0.9" data-in="stamp" style="left:515px;width:425px;top:405px;height:70px;gap:14px">${icon('cross', 46, 'var(--red)')}<span class="h" style="font-size:${T(38, 34)}px">${T('没见过，推不出', "can't be inferred")}</span></div>`);
        H(`<svg class="r" data-cap="2" data-draw="0.5" style="left:680px;top:510px" width="100" height="90"><path d="M 50 5 L 50 78 M 26 54 L 50 78 L 74 54" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`);
        H(`<div class="r card center" data-cap="2" data-delay="0.4" data-in="pop" style="left:0;right:0;top:615px;height:170px;border-color:var(--acc);border-width:4px"><span class="h acc" style="font-size:${T(56, 48)}px">${T('还要往下写，只能猜', 'Keep writing = guess')}</span></div>`);
      } },

    { title: ['为什么不直接说“不知道”', 'Why not just say "I don\'t know"?'],
      cap: [{zh: '那为什么不直接说“不知道”呢？', en: 'So why doesn\'t it just say "I don\'t know"?', say_zh: '那为什么不直接说不知道呢？'},
            {zh: '一个原因是，很多测评只算答对的分。', en: 'One reason: many benchmarks only give points for right answers.', say_zh: '一个原因是很多测评只算答对的分。'},
            ['说不知道是零分，猜一个还可能得分。', "\"I don't know\" scores zero, while a guess might score."],
            ['一直照这个分数去优化，模型就更爱猜。', 'Tune a model for that score, and it leans toward guessing.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:130px;width:700px;top:20px;height:130px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(50, 46)}px">${T('“不知道” ？', '"I don\'t know" ?')}</span></div>`);
        [['答对', 'Right answer', '1', 'var(--acc2)', 1, 0.2], ['说不知道', '"I don\'t know"', '0', 'var(--blue)', 2, 0], ['猜一个', 'A guess', T('0 或 1', '0 or 1'), 'var(--acc)', 2, 1.1]].forEach(([z, e, v, c, k, d], i) =>
          H(`<div class="r card" data-cap="${k}" data-delay="${d}" data-in="left" ${i === 2 ? 'data-hl="3"' : ''} style="left:0;right:0;top:${195 + i * 140}px;height:118px;border-color:${c};border-width:3px;display:flex;align-items:center;justify-content:space-between;padding:0 44px"><span class="h" style="font-size:${T(44, 40)}px">${T(z, e)}</span><span class="h" style="font-size:54px;color:${c}">${v} ${T('分', i === 0 ? 'point' : 'points')}</span></div>`));
        H(`<div class="r card center" data-cap="3" data-delay="0.3" data-in="stamp" style="left:0;right:0;top:640px;height:140px;border-color:var(--red);border-width:4px;background:#0E1015"><span class="h red" style="font-size:${T(50, 42)}px">${T('按这个分数调 → 更爱猜', 'Tuned for this → guesses more')}</span></div>`);
        note(805, 1, ['只看对错的计分方式，示意', 'Right-or-wrong scoring, simplified']);
      } },

    { title: ['能彻底消除吗？看它要答什么', 'Can it be removed? It depends'],
      cap: [['那能彻底消除吗？研究者也有争论。', 'So can we remove it entirely? Researchers disagree.'],
            ['只答固定题库，别的都说不知道，能做到。', 'For a fixed question set, with "I don\'t know" for the rest: yes.'],
            ['可要它什么都答，就得自己判断把握。', 'But to answer anything, it has to judge how sure it is.'],
            {zh: '判断也会错，所以目前没法保证零幻觉。', en: "That judgment can fail too, so today zero can't be guaranteed.", say_zh: '判断也会错所以目前没法保证零幻觉。'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:20px;height:130px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(50, 44)}px">${T('零幻觉，做得到吗？', 'Zero hallucinations: possible?')}</span></div>`);
        const col = (x, k, c, z, e, rows) => { H(`<div class="r card" data-cap="${k}" style="left:${x}px;width:465px;top:195px;height:590px;border-color:${c};border-width:3px;text-align:center;padding-top:34px"><div class="h" style="font-size:${T(46, 38)}px;color:${c}">${T(z, e)}</div></div>`);
          rows.forEach(([rz, re, d], i) => H(`<div class="r card center" data-cap="${k}" data-delay="${d}" data-in="pop" style="left:${x + 30}px;width:405px;top:${300 + i * 145}px;height:115px;background:#0E1015"><span style="font-size:${T(36, 30)}px;font-weight:800;text-align:center;line-height:1.3">${T(rz, re)}</span></div>`)); };
        col(0, 1, 'var(--acc2)', '只答固定题库', 'Fixed question set', [['题库里有：照答案答', 'In the set:<br>give the stored answer', 0.3], ['题库里没有：说不知道', 'Not in the set:<br>"I don\'t know"', 0.9]]);
        col(495, 2, 'var(--acc)', '什么都答', 'Answer anything', [['有把握：回答', 'Sure: answer', 0.5], ['没把握：说不知道', 'Not sure:<br>"I don\'t know"', 1.0]]);
        H(`<div class="r center" data-cap="1" data-delay="1.6" data-in="stamp" style="left:0;width:465px;top:630px;height:120px;gap:16px">${icon('check', 58, 'var(--acc2)')}<span class="h ok" style="font-size:${T(50, 44)}px">${T('能做到', 'Possible')}</span></div>`);
        H(`<div class="r" data-cap="3" data-delay="0.3" data-in="stamp" style="left:495px;width:465px;top:${T(610, 612)}px;text-align:center"><div style="font-size:${T(34, 30)}px;font-weight:800">${T('把握也会判断错', 'It can misjudge this')}</div><div class="h red" style="font-size:${T(50, 42)}px;margin-top:14px">${T('目前没法保证', 'No guarantee today')}</div></div>`);
      } },

    { title: ['工程师能做的三件事', 'Three fixes for engineers'],
      cap: [{zh: '所以先把资料给它，让它照原文回答。', en: 'So first, give it the source and have it answer from that text.', say_zh: '所以先把资料给它让它照原文回答。'},
            ['再写明资料里没有，就说不知道。', 'Then tell it: if it\'s not in there, just say "I don\'t know".'],
            ['关键事实，还要让代码或人来核对。', 'Key facts still need a check, by code or by a person.']],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;right:0;top:20px;height:470px;border-color:var(--blue);border-width:3px;padding:28px 36px"><div class="h blue" style="font-size:${T(38, 36)}px">${T('提示词（示例）', 'Prompt (example)')}</div></div>`);
        const row = (k, top, n, c, z, e) => H(`<div class="r card" data-cap="${k}" data-in="left" style="left:30px;right:30px;top:${top}px;height:165px;background:#0E1015;border-color:${c};display:grid;grid-template-columns:80px 1fr;align-items:center;gap:20px;padding:0 28px">${num(n, c)}<div style="font-size:${T(38, 34)}px;font-weight:800;line-height:1.45">${T(z, e)}</div></div>`);
        row(0, 110, 1, 'var(--acc)', '只根据下面的资料回答，<br>并引用对应的原文', 'Answer only from the text below,<br>and quote the lines you used');
        row(1, 295, 2, 'var(--yel)', '资料里找不到，<br>就回答“不知道”', 'If the answer is not in there,<br>say "I don\'t know"');
        H(`<svg class="r" data-cap="2" data-draw="0.5" style="left:430px;top:498px" width="100" height="90"><path d="M 50 5 L 50 78 M 26 54 L 50 78 L 74 54" stroke="var(--acc2)" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`);
        H(`<div class="r card" data-cap="2" data-delay="0.4" data-in="pop" style="left:0;right:0;top:600px;height:190px;border-color:var(--acc2);border-width:4px;display:grid;grid-template-columns:80px 1fr 80px;align-items:center;gap:20px;padding:0 58px">${num(3, 'var(--acc2)')}<div><div class="h ok" style="font-size:${T(46, 42)}px">${T('核对关键事实', 'Check the key facts')}</div><div style="font-size:${T(32, 30)}px;font-weight:800;margin-top:12px">${T('金额、日期、引文：代码或人来查', 'Amounts, dates, quotes: code or a person')}</div></div>${icon('shield', 72, 'var(--acc2)')}</div>`);
      } },

    { title: ['评测也别奖励瞎猜', "Evals: don't reward guessing"],
      cap: [['准它说不知道，评测也得跟着改。', 'If you allow "I don\'t know", your evals must allow it too.'],
            ['答错要扣分，说不知道不扣分。', 'Take points off for wrong answers, but not for "I don\'t know".'],
            ['这样把握不大还硬猜，平均分更低。', 'Then guessing with low confidence lowers the average score.']],
      build() {
        const r = (top, z, e, a, b, c, i) => { H(`<div class="r card" data-cap="0" data-delay="${i * 0.2}" style="left:0;right:0;top:${top}px;height:130px"></div>`);
          H(`<div class="r h" data-cap="0" data-delay="${0.1 + i * 0.2}" style="left:36px;top:${top + 38}px;font-size:${T(42, 36)}px">${T(z, e)}</div>`);
          H(`<div class="r mono center" data-cap="0" data-delay="${0.2 + i * 0.2}" style="left:400px;width:240px;top:${top}px;height:130px;font-size:54px;font-weight:800">${a}</div>`);
          H(`<div class="r mono center" data-cap="1" data-delay="${[0, 0.2, 1.2][i]}" data-in="stamp" style="left:690px;width:240px;top:${top}px;height:130px;font-size:64px;font-weight:800;color:${c}">${b}</div>`); };
        H(`<div class="r h" data-cap="0" style="left:400px;width:240px;top:25px;text-align:center;font-size:${T(36, 30)}px">${T('只看对错', 'Accuracy only')}</div>`);
        H(`<div class="r h acc" data-cap="1" style="left:690px;width:240px;top:25px;text-align:center;font-size:${T(36, 30)}px">${T('答错扣分', 'With penalty')}</div>`);
        r(95, '答对', 'Right', '1', '1', 'var(--acc2)', 0);
        r(245, '答错', 'Wrong', '0', '−1', 'var(--red)', 1);
        r(395, '说不知道', '"I don\'t know"', '0', '0', 'var(--blue)', 2);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:590px;height:170px;border-color:var(--acc);border-width:4px"><span class="h acc" style="font-size:${T(50, 42)}px">${T('把握不大还硬猜 → 平均分更低', 'Low-confidence guess → lower score')}</span></div>`);
        note(795, 0, ['分值为示例，扣多少可以自己定', 'Example points; you choose the penalty']);
      } },

    { title: ['一张图记住幻觉', 'Hallucination in one picture'], camera: false,
      cap: [{zh: '很多幻觉，都来自没学到却还在猜。', en: "Many hallucinations come from guessing what it didn't learn.", say_zh: '很多幻觉都来自没学到却还在猜。'},
            {zh: '给资料，准它说不知道，关键处再核对。', en: 'Give sources, allow "I don\'t know", and check what matters.', say_zh: '给资料、准它说不知道，关键处再核对。'}],
      build() {
        const box = (i, x, z, e, c) => H(`<div class="r card center" data-cap="0" data-delay="${i * 0.45}" data-in="pop" style="left:${x}px;width:280px;top:20px;height:180px;border-color:${c};border-width:3px"><span class="h" style="font-size:${T(42, 36)}px;color:${c};text-align:center;line-height:1.35">${T(z, e)}</span></div>`);
        box(0, 0, '没学到', 'Not learned', 'var(--blue)'); box(1, 340, '还在猜', 'Still guesses', 'var(--yel)'); box(2, 680, '幻觉', 'Halluci-<br>nation', 'var(--red)');
        [283, 623].forEach((x, i) => H(`<svg class="r" data-cap="0" data-delay="${0.3 + i * 0.45}" data-draw="0.4" style="left:${x}px;top:80px" width="56" height="60"><path d="M 6 30 L 48 30 M 32 14 L 48 30 L 32 46" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" fill="none"/></svg>`));
        [['给资料', 'Give sources', '照原文回答并引用', 'answer from quotes', 'var(--acc)'], ['准它说不知道', 'Allow "I don\'t know"', '评测里也别扣分', 'no penalty in evals', 'var(--yel)'], ['核对关键处', 'Check key facts', '代码或人来查', 'by code or a person', 'var(--acc2)']].forEach(([z, e, dz, de, c], i) =>
          H(`<div class="r card" data-cap="1" data-delay="${i * 0.6}" data-in="left" style="left:0;right:0;top:${260 + i * 180}px;height:150px;display:grid;grid-template-columns:70px ${T(330, 430)}px 1fr;align-items:center;gap:20px;padding:0 32px;border-color:${c};border-width:3px">${num(i + 1, c)}<div class="h" style="font-size:${T(46, 36)}px;color:${c};white-space:nowrap">${T(z, e)}</div><div style="font-size:${T(36, 30)}px;font-weight:800">${T(dz, de)}</div></div>`));
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [['下一课聊聊，推理模型多花了什么。', 'Next lesson: what reasoning models spend extra on.']],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:560px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:60px"><div style="font-size:34px;font-weight:800">${T('第 11 课', 'Lesson 11')}</div><div class="h" style="font-size:${T(84, 68)}px;margin-top:24px">${T('推理模型', 'Reasoning models')}</div></div>`);
        [['问题', 'Question', 'var(--blue)'], ['先想', 'Think', 'var(--yel)'], ['再答', 'Answer', 'var(--acc2)']].forEach(([z, e, c], i) => H(`<div class="r card center" data-cap="0" data-delay="${0.6 + i * 0.5}" data-in="left" style="left:${85 + i * 270}px;width:250px;top:430px;height:140px;border-color:${c};border-width:3px"><span class="h" style="font-size:${T(48, 42)}px;color:${c}">${T(z, e)}</span></div>`));
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [['考考你，答对加一分，答错扣一分。', 'Quick quiz: plus one if right, minus one if wrong.'],
            ['说不知道是零分，你只有三成把握。', '"I don\'t know" scores zero, and you are only 30% sure.'],
            {zh: '想让平均分最高，该猜还是说不知道？', en: 'For the best average score: guess, or say "I don\'t know"?', say_zh: '想让平均分最高该猜还是说不知道？'},
            ['评论区告诉我你的答案。', 'Tell me your answer in the comments.']].map((c, i) => i === 1 ? { zh: c[0], en: c[1], say_en: '"I don\'t know" scores zero, and you are only thirty percent sure.' } : c),
      build() {
        [['答对', 'Right', '+1', 'var(--acc2)', 0, 0.3], ['答错', 'Wrong', '−1', 'var(--red)', 0, 0.9], ['说不知道', '"I don\'t know"', '0', 'var(--blue)', 1, 0]].forEach(([z, e, v, c, k, d], i) =>
          H(`<div class="r card" data-cap="${k}" data-delay="${d}" data-in="pop" style="left:${i * 330}px;width:300px;top:20px;height:250px;border-color:${c};border-width:3px;text-align:center;padding-top:32px"><div class="h" style="font-size:${T(40, 34)}px">${T(z, e)}</div><div class="mono" style="font-size:96px;font-weight:800;color:${c};line-height:1.3">${v}</div></div>`));
        H(`<div class="r card center" data-cap="1" data-delay="0.9" data-in="pop" style="left:0;right:0;top:310px;height:130px;gap:24px;border-color:var(--yel);border-width:3px"><span class="h" style="font-size:${T(46, 40)}px">${T('猜对的把握', 'Chance a guess is right')}</span><span class="h yel" style="font-size:64px">30%</span></div>`);
        [['A', '猜一个', 'Guess', 'var(--acc)'], ['B', '说不知道', '"I don\'t know"', 'var(--blue)']].forEach(([k, z, e, c], i) => H(`<div class="r card center h" data-cap="2" data-delay="${0.3 + i * 0.3}" style="left:${i * 490}px;width:470px;top:490px;height:150px;font-size:${T(54, 42)}px;border-color:${c};border-width:3px">${k} · ${T(z, e)}</div>`));
        H(`<div class="r h acc" data-cap="3" data-in="pop" style="left:0;right:0;top:700px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

function note(top, cap, t) {
  H(`<div class="r" data-cap="${cap}" data-delay="0.6" style="left:0;right:0;top:${top}px;text-align:center"><span class="chip" style="font-size:28px;color:var(--ink)">${T(t[0], t[1])}</span></div>`);
}
