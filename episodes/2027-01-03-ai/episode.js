// AI 工程师系统课 第 7 课 · 注意力机制：一分钟的直觉版
// Facts checked against "Attention Is All You Need" (arXiv 1706.03762): query/key/value, dot product → softmax → weighted sum of values,
// multi-head, masked self-attention (a position only sees itself and earlier ones), O(n²) per layer.
// All attention weights on screen are illustrative and labelled 示意.
window.EPISODE = {
  n: 7,
  scenes: [
    { title: ['只改一个字，“它”指的就变了', 'Change one word, and "it" flips'],
      cap: [{zh: '只改一个字，“它”指的东西就变了。', en: 'Change one word, and "it" means something else.', say_zh: '只改一个字，它指的东西就变了。'},
            {zh: '小猫没跳上桌子，因为它太高。', en: "The cat didn't jump on the table because it was too tall.", say_zh: '小猫没跳上桌子，因为它太高。'},
            {zh: '把“高”改成“累”，它就成了小猫。', en: 'Swap "tall" for "tired", and now "it" is the cat.', say_zh: '把高改成累它就成了小猫。'},
            ['模型能分清，靠的就是注意力。', 'Models can tell the two apart thanks to attention.']],
      build() {
        const line = (y, cap, w, c, who, d) => {
          H(`<div class="r card" data-cap="${cap}" ${d} style="left:0;right:0;top:${y}px;height:290px;padding:34px 36px;border-color:${c};border-width:3px">
            <div style="font-size:${T(42, 36)}px;font-weight:800;line-height:1.4;white-space:nowrap">${T('小猫没跳上桌子，', "The cat didn't jump on the table")}</div>
            <div style="font-size:${T(42, 36)}px;font-weight:800;line-height:1.4;white-space:nowrap">${T('因为', 'because ')}<span style="color:var(--yel)">${T('它', 'it')}</span>${T('太', ' was too ')}<span style="color:${c};font-size:${T(64, 52)}px">${w}</span></div></div>`);
          H(`<div class="r card center" data-cap="${cap}" data-delay="1.1" data-in="stamp" style="left:560px;width:370px;top:${y + 175}px;height:92px;gap:16px;border-color:${c};background:#0E1015">
            <span class="h yel" style="font-size:36px">${T('它', 'it')} =</span><span class="h" style="font-size:40px;color:${c}">${who}</span></div>`);
        };
        line(20, 0, T('高', 'tall'), 'var(--acc)', T('桌子', 'the table'), 'data-hl="1"');
        line(350, 2, T('累', 'tired'), 'var(--acc2)', T('小猫', 'the cat'), 'data-in="left"');
        H(`<div class="r center" data-cap="3" data-in="pop" style="left:0;right:0;top:695px;height:120px"><span class="h acc" style="font-size:${T(76, 72)}px">${T('注意力 Attention', 'Attention')}</span></div>`);
      } },

    { title: ['单看一个字，分不清', 'One word alone is not enough'],
      cap: [{zh: '单看一个“它”，谁也不知道指什么。', en: 'Look at "it" alone, and nobody knows what it means.', say_zh: '单看一个它，谁也不知道指什么。'},
            {zh: '线索都在别的词里，得去看上下文。', en: 'The clues are in the other words, in the context.', say_zh: '线索都在别的词里得去看上下文。'},
            ['注意力做的，也是从上下文里取信息。', 'Attention does the same: it pulls information from context.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:360px;width:240px;top:300px;height:200px;border-color:var(--yel);border-width:4px"><span class="h yel" style="font-size:100px">${T('它', 'it')}</span></div>`);
        H(`<div class="r h red" data-cap="0" data-delay="0.7" data-in="stamp" style="left:630px;top:320px;font-size:100px">?</div>`);
        H(`<div class="r" data-cap="0" data-delay="1.0" style="left:300px;width:360px;top:560px;text-align:center;font-size:${T(30, 26)}px;font-weight:800">${T('先看人怎么判断', 'How a person works it out')}</div>`);
        [['小猫', 'the cat', 40, 40, 'M 170 160 L 370 300'], ['桌子', 'the table', 660, 40, 'M 790 160 L 590 300'],
         ['没跳上', "didn't jump", 40, 640, 'M 170 640 L 370 500'], ['太高', 'too tall', 660, 640, 'M 790 640 L 590 500']].forEach(([z, e, x, y, p], i) => {
          H(`<div class="r card center" data-cap="1" data-delay="${i * 0.25}" data-in="pop" style="left:${x}px;width:260px;top:${y}px;height:120px;border-color:var(--blue)"><span class="h" style="font-size:${T(44, 38)}px">${T(z, e)}</span></div>`);
          H(`<svg class="r" data-cap="2" data-delay="${i * 0.2}" data-draw="0.7" style="left:0;top:0" width="960" height="900"><path d="${p}" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`);
        });
      } },

    { title: ['第一步：打分', 'Step 1: score every word'],
      cap: [['比如问模型，谁太高？模型得接着答。', 'Ask the model what was too tall. The model answers next.'],
            ['这时模型会回头，给前面每个词打分。', 'Now the model looks back and scores every earlier word.'],
            ['跟眼下越相关的词，分数就越高。', 'The more relevant a word is right now, the higher its score.']],
      build() {
        words(20, 0);
        H(`<div class="r card center" data-cap="0" data-delay="0.6" data-in="pop" style="left:180px;width:600px;top:640px;height:130px;gap:28px;border-color:var(--yel);border-width:3px">
          <span class="h" style="font-size:${T(42, 36)}px">${T('谁太高？', 'What was too tall?')}</span><span class="h yel" style="font-size:54px">▁</span></div>`);
        const w = [6, 3, 4, 20, 3, 7, 11];
        w.forEach((k, i) => H(`<svg class="r" data-cap="1" data-delay="${0.12 * i}" data-draw="0.7" style="left:0;top:0;z-index:${i === 3 ? 2 : 1}" width="960" height="900"><path d="M 480 632 C 480 420 ${64 + i * 138} 420 ${64 + i * 138} 136" stroke="${i === 3 ? 'var(--acc)' : 'var(--blue)'}" stroke-width="${k}" fill="none" stroke-opacity="${i === 3 ? 1 : .65}"/></svg>`));
        H(`<div class="r card center" data-cap="2" data-in="stamp" style="left:705px;width:255px;top:490px;height:90px;border-color:var(--acc);background:#0E1015"><span class="h acc" style="font-size:${T(34, 28)}px">${T('桌子：分最高', 'table: top score')}</span></div>`);
        note(800, 2, ['分数为示意，不是真实模型的数值', 'Illustrative scores, not from a real model']);
      } },

    { title: ['分数是怎么算的', 'Where the score comes from'],
      cap: [{zh: '其实每个词，都会先生成三组数字。', en: 'Each word first produces three sets of numbers.', say_zh: '其实每个词都会先生成三组数字。'},
            {zh: '查询代表在找什么，键用来被匹配，', en: 'The query is what it looks for; the key is what gets matched.', say_zh: '查询代表在找什么、键用来被匹配，'},
            ['值，是匹配之后真正交出去的信息。', 'The value is the information it actually hands over.'],
            ['拿查询和每个键做点积，就得到分数。', 'The dot product of the query and each key is the score.']],
      build() {
        const c = (x, cap, k, z, e, dz, de, col, hl) => H(`<div class="r card" data-cap="0" data-delay="${x / 900}" data-hl="${hl}" style="left:${x}px;width:300px;top:20px;height:330px;border-color:${col};border-width:3px;text-align:center;padding-top:26px">
          <div class="mono" style="font-size:84px;font-weight:800;line-height:1.1;color:${col}">${k}</div><div class="h" style="font-size:38px;margin-top:8px">${B(z, e, 26)}</div>
          <div style="font-size:28px;font-weight:500;margin-top:22px">${T(dz, de)}</div></div>`);
        c(0, 1, 'Q', '查询', 'Query', '我在找什么', 'what I look for', 'var(--yel)', '1');
        c(330, 1, 'K', '键', 'Key', '用来被匹配', 'what gets matched', 'var(--blue)', '1');
        c(660, 2, 'V', '值', 'Value', '交出去的信息', 'what I hand over', 'var(--acc2)', '2');
        H(`<div class="r card center" data-cap="3" data-in="pop" style="left:0;right:0;top:420px;height:170px;gap:30px;border-color:var(--acc);border-width:3px">
          <span class="mono yel" style="font-size:72px;font-weight:800">Q</span><span class="mono" style="font-size:60px">·</span><span class="mono blue" style="font-size:72px;font-weight:800">K</span><span class="mono" style="font-size:56px">=</span><span class="h acc" style="font-size:56px">${T('分数', 'score')}</span></div>`);
        H(`<div class="r" data-cap="3" data-delay="0.9" style="left:0;right:0;top:650px;text-align:center;font-size:${T(34, 26)}px;font-weight:800">${T('点积：对应的数相乘再相加，越对得上分越高', 'Dot product: multiply pairs, add up; better match, higher score')}</div>`);
      } },

    { title: ['第二步：变成权重', 'Step 2: turn scores into weights'],
      cap: [['接着，这些分数会换算成一组权重。', 'Next, the scores are converted into weights.'],
            {zh: '权重都是正数，加起来正好等于 1。', en: 'Every weight is positive, and together they add up to 1.', say_zh: '权重都是正数，加起来正好等于一。', say_en: 'Every weight is positive, and together they add up to one.'},
            ['桌子占得最多，模型就主要参考它。', 'The table gets the most, so the model leans on it.']],
      build() {
        [['桌子', 'the table', 0.6, 'var(--acc)'], ['太高', 'too tall', 0.2, 'var(--blue)'], ['小猫', 'the cat', 0.1, 'var(--blue)'], ['其他词', 'the rest', 0.1, 'var(--blue)']].forEach(([z, e, v, c], i) => {
          const y = 30 + i * 130;
          H(`<div class="r h" data-cap="0" data-delay="${i * 0.15}" style="left:0;width:180px;top:${y + 18}px;text-align:right;font-size:${T(38, 34)}px">${T(z, e)}</div>`);
          H(`<div class="r" data-cap="0" data-delay="${0.2 + i * 0.15}" data-in="left" ${i ? '' : 'data-hl="2"'} style="left:210px;width:${v * 980}px;top:${y}px;height:90px;border-radius:14px;background:${c}"></div>`);
          H(`<div class="r mono" data-cap="0" data-delay="${0.3 + i * 0.15}" data-count="0.9" style="left:${230 + v * 980}px;top:${y + 16}px;font-size:46px;font-weight:800;color:${c}">${v.toFixed(1)}</div>`);
        });
        H(`<div class="r card center mono" data-cap="1" data-in="pop" style="left:0;right:0;top:590px;height:140px;border-color:var(--acc2);border-width:3px;font-size:46px;font-weight:800">0.6 + 0.2 + 0.1 + 0.1 =&nbsp;<span class="ok" style="font-size:66px">1</span></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="1.2" data-in="pop" style="left:510px;width:450px;top:320px;height:90px;border-color:var(--yel)"><span class="h yel" style="font-size:${T(34, 28)}px">${T('这一步叫 softmax', 'This step is called softmax')}</span></div>`);
        note(770, 0);
      } },

    { title: ['第三步：按权重混合', 'Step 3: mix by weight'],
      cap: [['最后按权重，把各个词的值加起来。', "Finally, add up the words' values, scaled by weight."],
            ['权重大的多拿一点，小的就少拿一点。', 'Take more from big weights, less from small ones.'],
            ['这样混出来的结果，就带上了上下文。', 'The result now carries the context with it.']],
      build() {
        [['桌子', 'the table', '0.6', 'var(--acc)', 20], ['太高', 'too tall', '0.2', 'var(--blue)', 9], ['小猫', 'the cat', '0.1', 'var(--blue)', 5], ['其他词', 'the rest', '0.1', 'var(--blue)', 5]].forEach(([z, e, v, c, k], i) => {
          const y = 20 + i * 165;
          H(`<div class="r card center" data-cap="0" data-delay="${i * 0.15}" data-in="left" style="left:0;width:390px;top:${y}px;height:130px;gap:18px;border-color:${c}">
            <span class="mono" style="font-size:44px;font-weight:800;color:${c}">${v}</span><span class="h">×</span><span class="h" style="font-size:${T(38, 34)}px">${T(z, e)}</span></div>`);
          H(`<svg class="r" data-cap="1" data-delay="${i * 0.2}" data-draw="0.7" style="left:0;top:0" width="960" height="900"><path d="M 400 ${y + 65} C 500 ${y + 65} 500 332 605 332" stroke="${c}" stroke-width="${k}" fill="none"/></svg>`);
        });
        H(`<div class="r card" data-cap="2" data-in="pop" style="left:610px;width:350px;top:200px;height:265px;border-color:var(--acc2);border-width:4px;text-align:center;padding-top:42px">
          <div class="h ok" style="font-size:${T(44, 40)}px">${T('混合结果', 'Mixed result')}</div><div style="font-size:30px;font-weight:800;margin-top:24px;line-height:1.5">${T('里面大部分<br>是桌子的信息', 'mostly information<br>about the table')}</div></div>`);
        H(`<div class="r center" data-cap="2" data-delay="0.9" data-in="stamp" style="left:610px;width:350px;top:520px"><span class="h yel" style="font-size:${T(40, 34)}px">${T('→ 回答“桌子”', '→ "The table"')}</span></div>`);
        note(700, 0);
      } },

    { title: ['真实模型：多头，也有代价', 'Many heads, and a cost'],
      cap: [['真实的模型，会同时做很多遍注意力。', 'Real models run attention many times in parallel.'],
            ['每一遍叫一个头，能学到不同的关系。', 'Each run is a head, and can learn a different relation.'],
            ['可是每个词，都要跟前面的词比一遍。', 'But every word is compared with the words before it.'],
            {zh: '所以文本长一倍，比较次数约是四倍。', en: 'So twice the text means about four times the comparisons.', say_zh: '所以文本长一倍比较次数约是四倍。'}],
      build() {
        const g = (x, y, n, s, c, cap, d) => { let r = ''; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) r += `<rect x="${j * s}" y="${i * s}" width="${s - 4}" height="${s - 4}" rx="3" fill="${c}"/>`;
          H(`<svg class="r" data-cap="${cap}" data-delay="${d}" data-in="zoom" style="left:${x}px;top:${y}px" width="${n * s}" height="${n * s}">${r}</svg>`); };
        [['头 1', 'Head 1'], ['头 2', 'Head 2'], ['头 3', 'Head 3'], ['……', '...']].forEach(([z, e], i) => H(`<div class="r card center" data-cap="0" data-delay="${i * 0.2}" data-hl="1" data-in="pop" style="left:${i * 245}px;width:225px;top:20px;height:120px;border-color:var(--blue);border-width:3px"><span class="h blue" style="font-size:40px">${T(z, e)}</span></div>`));
        H(`<div class="r" data-cap="1" style="left:0;right:0;top:165px;text-align:center;font-size:${T(32, 30)}px;font-weight:800">${T('各看各的，最后合到一起', 'Each looks on its own, then results are combined')}</div>`);
        g(120, 440, 6, 32, '#6EA8FF', 2, 0.1);
        H(`<div class="r" data-cap="2" data-delay="0.4" style="left:20px;width:400px;top:250px;text-align:center"><div class="h" style="font-size:${T(38, 34)}px">${T('原来的长度', 'Original length')}</div><div class="mono blue" style="font-size:52px;font-weight:800;margin-top:12px">1×</div></div>`);
        g(520, 440, 12, 32, '#FF8A4C', 3, 0.1);
        H(`<div class="r" data-cap="3" data-delay="0.3" style="left:512px;width:400px;top:250px;text-align:center"><div class="h" style="font-size:${T(38, 34)}px">${T('长度翻倍', 'Twice the length')}</div><div class="mono acc" style="font-size:52px;font-weight:800;margin-top:12px">≈ 4×</div></div>`);
        H(`<div class="r s" data-cap="2" data-delay="0.6" style="left:20px;width:400px;top:680px;text-align:center;color:var(--ink)">${T('一格 = 比较一次', '1 cell = 1 comparison')}</div>`);
      } },

    { title: ['一张图记住注意力', 'Attention in one picture'],
      cap: [['所以注意力，其实就是连着做三步。', 'So attention is really three steps in a row.'],
            {zh: '先打分，再换成权重，最后按权重混合。', en: 'Score, turn scores into weights, then mix by weight.', say_zh: '先打分再换成权重，最后按权重混合。'}],
      build() {
        [['打分', 'Score', '查询和每个键做点积', 'query · each key', 'var(--yel)'], ['换成权重', 'Weights', '都是正数，加起来等于 1', 'positive, adding up to 1', 'var(--acc)'], ['混合', 'Mix', '按权重把值加起来', 'weighted sum of values', 'var(--acc2)']].forEach(([z, e, dz, de, c], i) => {
          H(`<div class="r card" data-cap="0" data-delay="${i * 0.3}" data-hl="1" style="left:0;right:0;top:${20 + i * 215}px;height:165px;display:grid;grid-template-columns:80px 290px 1fr;align-items:center;gap:20px;padding:0 36px;border-color:${c};border-width:3px">
            ${num(i + 1, c)}<div class="h" style="font-size:48px;color:${c}">${T(z, e)}</div><div style="font-size:${T(34, 32)}px;font-weight:800">${T(dz, de)}</div></div>`);
        });
        H(`<div class="r card center" data-cap="1" data-delay="0.6" data-in="pop" style="left:0;right:0;top:680px;height:130px;background:#0E1015;border-color:var(--ink)"><span class="h" style="font-size:${T(40, 32)}px">${T('结果：每个词都带上了上下文', 'Result: each word now carries its context')}</span></div>`);
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [{zh: '下一课，我们聊聊模型怎么“学乖”。', en: 'Next lesson: how a model learns to behave.', say_zh: '下一课我们聊聊模型怎么学乖。'}],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:560px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:60px">
          <div style="font-size:34px;font-weight:800">${T('第 8 课', 'Lesson 8')}</div>
          <div class="h" style="font-size:${T(72, 54)}px;margin-top:24px">${T('模型是怎么“学乖”的', 'How models learn to behave')}</div></div>`);
        [['预训练', 'Pretraining', 'var(--blue)'], ['SFT', 'SFT', 'var(--yel)'], ['RLHF', 'RLHF', 'var(--acc2)']].forEach(([z, e, c], i) => H(`<div class="r card center" data-cap="0" data-delay="${0.6 + i * 0.5}" data-in="left" style="left:${85 + i * 270}px;width:250px;top:430px;height:140px;border-color:${c};border-width:3px"><span class="h" style="font-size:${T(44, 36)}px;color:${c}">${T(z, e)}</span></div>`));
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [['考考你，注意力一共看了三个词。', 'Quick quiz: attention looks at three words in total.'],
            {zh: '前两个权重是 0.6 和 0.3，', en: 'The first two weights are 0.6 and 0.3.', say_zh: '前两个权重是零点六和零点三，', say_en: 'The first two weights are zero point six and zero point three.'},
            ['那第三个是多少？评论区告诉我。', 'So what is the third? Tell me in the comments.']],
      build() {
        [['0.6', 'var(--acc)', 1], ['0.3', 'var(--blue)', 1], ['?', 'var(--yel)', 2]].forEach(([v, c, k], i) => {
          H(`<div class="r card" data-cap="0" data-delay="${i * 0.2}" data-in="pop" ${i === 2 ? 'data-hl="2"' : ''} style="left:${i * 330}px;width:300px;top:40px;height:300px;border-color:${c};border-width:3px;text-align:center;padding-top:36px"><div class="h" style="font-size:38px">${T('词', 'Word')} ${i + 1}</div></div>`);
          H(`<div class="r mono center" data-cap="${k}" data-delay="${k === 1 ? i * 0.5 : 0}" data-in="stamp" style="left:${i * 330}px;width:300px;top:150px;height:150px;font-size:96px;font-weight:800;color:${c}">${v}</div>`);
        });
        [['A', '0.1', 'var(--blue)'], ['B', '0.3', 'var(--acc)']].forEach(([k, v, c], i) => H(`<div class="r card center h" data-cap="2" data-delay="${0.3 + i * 0.2}" style="left:${40 + i * 460}px;width:420px;top:430px;height:150px;font-size:56px;border-color:${c};border-width:3px">${k} · ${v}</div>`));
        H(`<div class="r h acc" data-cap="2" data-delay="0.8" style="left:0;right:0;top:670px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// the example sentence as a row of 7 cells; cell i is centred on x = 64 + i * 138
function words(top, cap) {
  [['小猫', 'the cat'], ['没', "didn't"], ['跳上', 'jump on'], ['桌子', 'the table'], ['因为', 'because'], ['它', 'it was'], ['太高', 'too tall']].forEach(([z, e], i) =>
    H(`<div class="r card center" data-cap="${cap}" data-delay="${i * 0.07}" ${i === 3 ? 'data-hl="2"' : ''} style="left:${i * 138}px;width:128px;top:${top}px;height:110px;border-width:3px;border-color:${i === 3 ? 'var(--acc)' : '#4A5160'}"><span style="font-weight:800;white-space:nowrap;font-size:${T(38, 24)}px">${T(z, e)}</span></div>`));
}
// every scene that shows weights says they are made up for the example
function note(top, cap, t = ['权重为示意，不是真实模型的数值', 'Illustrative weights, not from a real model']) {
  H(`<div class="r" data-cap="${cap}" data-delay="0.6" style="left:0;right:0;top:${top}px;text-align:center"><span class="chip" style="font-size:28px;color:var(--ink)">${T(t[0], t[1])}</span></div>`);
}
