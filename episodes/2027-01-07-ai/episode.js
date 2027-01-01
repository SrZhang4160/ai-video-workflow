// AI 工程师系统课 第 11 课 · 推理模型：“先想再答”多花的是什么
// Facts checked 2027-01-01 against the official docs: Anthropic "Thinking", OpenAI "Reasoning models", Google Gemini "Thinking":
// thinking/reasoning tokens are generated before the answer, billed as output tokens, hidden or only summarized, count toward the
// output limit (a reply can be cut off before the answer and still be billed), and effort / thinking level is adjustable.
// All token counts on screen are made up for the example and labelled 示例 / 示意.
window.EPISODE = {
  n: 11,
  scenes: [
    { title: ['看不见的输出，也要收钱', 'Hidden output still costs you'],
      cap: [{zh: '模型有些输出你看不见，却照样收钱。', en: "Some of a model's output is hidden, yet you still pay for it.", say_zh: '模型有些输出你看不见，却照样收钱。'},
            {zh: '比如你只看到 100 个 token，账单却算 2000。', en: 'Say you see 100 tokens, but the bill counts 2,000.', say_zh: '比如你只看到一百个 token，账单却算两千。', say_en: 'Say you see one hundred tokens, but the bill counts two thousand.'},
            ['多出来的，是它回答之前写的思考。', 'The extra ones are the thinking it wrote before answering.']],
      build() {
        const c = (x, cap, d, z, e, v, col) => {
          H(`<div class="r card" data-cap="0" data-delay="${d}" data-hl="1" data-in="pop" style="left:${x}px;width:460px;top:30px;height:330px;border-color:${col};border-width:4px;text-align:center;padding-top:40px"><div class="h" style="font-size:${T(42, 36)}px">${T(z, e)}</div></div>`);
          H(`<div class="r mono center" data-cap="${cap}" data-delay="${d * 2}" data-count="0.9" style="left:${x}px;width:460px;top:130px;height:140px;font-size:110px;font-weight:800;color:${col}">${v}</div>`);
          H(`<div class="r center" data-cap="${cap}" data-delay="${d * 2}" style="left:${x}px;width:460px;top:280px;font-size:32px;font-weight:800">${T('token', 'tokens')}</div>`);
        };
        c(0, 0, 0, '你看到的', 'What you see', '100', 'var(--acc2)');
        c(500, 0, 0.4, '账单算的', 'What you pay for', '2,000', 'var(--acc)');
        H(`<div class="r center" data-cap="2" data-in="left" style="left:0;width:800px;top:440px;height:150px;border-radius:16px;background:var(--yel);color:#0E1015"><span class="h" style="color:#0E1015;font-size:${T(48, 42)}px">${T('回答之前写的思考', 'Thinking, written first')}</span></div>`);
        H(`<div class="r center" data-cap="2" data-delay="0.6" data-in="pop" style="left:815px;width:145px;top:440px;height:150px;border-radius:16px;background:var(--acc2)"><span class="h" style="color:#0E1015;font-size:${T(40, 32)}px">${T('回答', 'Answer')}</span></div>`);
        note(660, 0, ['数字为示例', 'Example numbers']);
      } },

    { title: ['为什么要先想？', 'Why think first?'],
      cap: [['推理模型在回答前，会先写一段思考。', 'A reasoning model writes out its thinking before it answers.'],
            {zh: '因为模型是一个 token 接一个 token 写的。', en: 'Why? Because a model writes one token after another.', say_zh: '因为模型是一个 token，接一个 token 写的。'},
            {zh: '要是直接答，一开口就得给出结论。', en: 'If it answers directly, it must commit from the first words.', say_zh: '要是直接答一开口就得给出结论。'},
            ['中间的步骤都没算过，就容易答错。', 'With no steps worked out, it can easily get things wrong.']],
      build() {
        const box = (x, w, y, cap, d, t, col, fill) => H(`<div class="r card center" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:${x}px;width:${w}px;top:${y}px;height:130px;border-width:3px;border-color:${col};${fill ? `background:${col}` : ''}"><span class="h" style="font-size:${T(40, 32)}px;color:${fill ? '#0E1015' : 'var(--ink)'}">${t}</span></div>`);
        const lab = (y, cap, z, e) => H(`<div class="r h" data-cap="${cap}" style="left:0;top:${y}px;font-size:${T(36, 34)}px">${T(z, e)}</div>`);
        lab(10, 0, '推理模型', 'Reasoning model');
        box(0, 200, 70, 0, 0.1, T('问题', 'Question'), 'var(--blue)');
        box(225, 480, 70, 0, 0.5, T('先写思考', 'Thinking first'), 'var(--yel)', 1);
        box(730, 230, 70, 0, 0.9, T('再回答', 'Answer'), 'var(--acc2)', 1);
        lab(255, 1, '一个 token 接一个 token', 'One token after another');
        for (let i = 0; i < 8; i++) H(`<div class="r card center mono" data-cap="1" data-delay="${0.2 + i * 0.2}" data-in="pop" style="left:${i * 121}px;width:110px;top:310px;height:90px;border-width:3px;border-color:#6A7284;font-size:38px;font-weight:800">${i + 1}</div>`);
        lab(455, 2, '直接答', 'Answering directly');
        box(0, 200, 515, 2, 0.1, T('问题', 'Question'), 'var(--blue)');
        box(730, 230, 515, 2, 0.6, T('结论', 'Conclusion'), 'var(--acc)', 1);
        H(`<div class="r center" data-cap="3" data-in="pop" style="left:225px;width:480px;top:515px;height:130px;border:4px dashed var(--red);border-radius:20px"><span class="h red" style="font-size:${T(40, 34)}px">${T('中间步骤没算', 'Steps not worked out')}</span></div>`);
        H(`<div class="r center" data-cap="3" data-delay="0.7" data-in="stamp" style="left:0;right:0;top:700px"><span class="h red" style="font-size:${T(54, 48)}px">${T('容易答错', 'Easy to get wrong')}</span></div>`);
      } },

    { title: ['最晚几点出门？', 'When must you leave?'],
      cap: [{zh: '比如九点要开会，路上得花四十分钟。', say_zh: '比如九点要开会路上得花四十分钟。', en: 'Say you have a meeting at 9:00, and the trip takes 40 minutes.', say_en: 'Say you have a meeting at nine, and the trip takes forty minutes.'},
            {zh: '到了还要准备一刻钟，最晚几点出门？', en: 'You need 15 minutes to set up there. When must you leave?', say_en: 'You need fifteen minutes to set up there. When must you leave?'},
            {zh: '推理模型会先倒着算，八点四十五要到。', say_zh: '推理模型会先倒着算八点四十五要到。', en: 'A reasoning model first works backward: arrive by 8:45.', say_en: 'A reasoning model first works backward: arrive by eight forty-five.'},
            {zh: '再减去路上的时间，才回答八点零五。', en: 'Then it takes off the trip, and only then answers 8:05.', say_en: 'Then it takes off the trip, and only then answers eight oh five.'}],
      build() {
        [['开会', 'Meeting', '9:00', '9:00', 'var(--blue)', 0, 0], ['路上', 'Trip', '40 分钟', '40 min', 'var(--acc)', 0, 0.8], ['到了准备', 'Setup', '15 分钟', '15 min', 'var(--acc)', 1, 0]].forEach(([z, e, vz, ve, c, k, d], i) =>
          H(`<div class="r card" data-cap="${k}" data-delay="${d}" data-in="pop" style="left:${i * 330}px;width:300px;top:20px;height:190px;border-width:3px;border-color:${c};text-align:center;padding-top:26px"><div style="font-size:34px;font-weight:800">${T(z, e)}</div><div class="h" style="font-size:56px;margin-top:12px;color:${c}">${T(vz, ve)}</div></div>`));
        H(`<div class="r h yel" data-cap="1" data-delay="0.9" data-in="stamp" style="left:0;right:0;top:238px;text-align:center;font-size:${T(46, 42)}px">${T('最晚几点出门？', 'Latest time to leave?')}</div>`);
        [['先算几点要到', 'Arrive by', '9:00 − 0:15 = 8:45', 2], ['再算几点出门', 'Leave by', '8:45 − 0:40 = 8:05', 3]].forEach(([z, e, l, k], i) => {
          H(`<div class="r card" data-cap="${k}" data-in="left" style="left:0;right:0;top:${330 + i * 135}px;height:115px;border-width:3px;border-color:var(--yel);display:grid;grid-template-columns:300px 1fr;align-items:center;padding:0 32px"><span class="h" style="font-size:${T(38, 36)}px">${T(z, e)}</span><span class="mono" style="font-size:44px;font-weight:800;text-align:right">${l}</span></div>`);
        });
        H(`<div class="r center" data-cap="2" style="left:0;right:0;top:600px"><span class="chip" style="font-size:28px;color:var(--ink)">${T('思考过程（示意）', 'Thinking (illustrative)')}</span></div>`);
        H(`<div class="r card center" data-cap="3" data-delay="1" data-in="stamp" style="left:0;right:0;top:680px;height:130px;border-width:4px;border-color:var(--acc2)"><span class="h ok" style="font-size:${T(48, 42)}px">${T('回答：最晚 8:05 出门', 'Answer: leave by 8:05')}</span></div>`);
      } },

    { title: ['多花的第一样：钱', 'Extra cost 1: money'],
      cap: [['这些写出来的步骤，就是思考 token。', 'Those written-out steps are thinking tokens.'],
            ['很多接口只给你看摘要，或者不显示。', 'Many APIs show you only a summary, or nothing at all.'],
            ['可它们也要模型生成，所以按输出计费。', 'But the model still generates them, so they bill as output.'],
            ['算账时，要把思考和答案加起来。', 'So to get your cost, add the thinking and the answer.']],
      build() {
        for (let i = 0; i < 20; i++) H(`<div class="r" data-cap="0" data-delay="${i * 0.07}" data-in="pop" style="left:${(i % 10) * 97}px;top:${20 + Math.floor(i / 10) * 100}px;width:86px;height:86px;border-radius:12px;background:${i < 19 ? 'var(--yel)' : 'var(--acc2)'}"></div>`);
        H(`<div class="r" data-cap="0" data-delay="0.9" style="left:0;right:0;top:232px;display:flex;justify-content:space-between;font-size:30px;font-weight:800"><span class="yel">■ ${T('思考', 'Thinking')}</span><span>${T('示例：一格 100 token', 'Example: 1 cell = 100 tokens')}</span><span class="ok">■ ${T('答案', 'Answer')}</span></div>`);
        H(`<div class="r card center" data-cap="1" data-in="pop" style="left:0;right:0;top:310px;height:120px;border-width:3px;border-color:var(--yel)"><span class="h" style="font-size:${T(40, 36)}px">${T('思考：只有摘要，或不显示', 'Thinking: summary only, or hidden')}</span></div>`);
        H(`<div class="r card center" data-cap="2" data-in="stamp" style="left:0;right:0;top:460px;height:120px;border-width:4px;border-color:var(--acc);background:#0E1015"><span class="h acc" style="font-size:${T(46, 42)}px">${T('照样按输出 token 计费', 'Still billed as output tokens')}</span></div>`);
        [['1,900', '思考', 'Thinking', 'var(--yel)', 0], ['100', '答案', 'Answer', 'var(--acc2)', 345], ['2,000', '输出计费', 'Billed output', 'var(--acc)', 690]].forEach(([v, z, e, c, x], i) => {
          H(`<div class="r card" data-cap="3" data-delay="${i * 0.6}" data-in="pop" style="left:${x}px;width:270px;top:620px;height:190px;border-width:3px;border-color:${c};text-align:center;padding-top:24px"><div class="mono" style="font-size:64px;font-weight:800;line-height:1.2;color:${c}">${v}</div><div style="font-size:32px;font-weight:800;margin-top:10px">${T(z, e)}</div></div>`);
          if (i) H(`<div class="r center h" data-cap="3" data-delay="${i * 0.6}" style="left:${x - 75}px;width:75px;top:680px;font-size:56px">${i === 1 ? '+' : '='}</div>`);
        });
      } },

    { title: ['多花的第二样：时间', 'Extra cost 2: time'],
      cap: [['除了多花钱，你还得多等一会儿。', 'Besides the money, you also wait longer.'],
            ['因为思考写完了，答案才开始出现。', "That's because the answer starts only after the thinking."]],
      build() {
        const lane = (y, cap, z, e, w, aw, d = 0) => {
          H(`<div class="r h" data-cap="${cap}" data-delay="${d}" style="left:0;top:${y}px;font-size:${T(38, 34)}px">${T(z, e)}</div>`);
          if (w) H(`<div class="r center" data-cap="${cap}" data-delay="${d + 0.3}" data-in="left" style="left:0;width:${w}px;top:${y + 60}px;height:120px;border-radius:14px;background:var(--yel)"><span class="h" style="color:#0E1015">${T('思考', 'Thinking')}</span></div>`);
          H(`<div class="r center" data-cap="${cap}" data-delay="${d + (w ? 0.8 : 0.3)}" data-in="left" style="left:${w ? w + 10 : 0}px;width:${aw}px;top:${y + 60}px;height:120px;border-radius:14px;background:var(--acc2)"><span class="h" style="color:#0E1015">${T('答案', 'Answer')}</span></div>`);
        };
        lane(20, 0, '直接答', 'Answering directly', 0, 200);
        lane(250, 1, '先想再答', 'Thinking first', 380, 200);
        lane(480, 1, '想得更久', 'Thinking longer', 740, 200, 1.4);
        H(`<svg class="r" data-cap="0" data-delay="0.6" data-draw="1.2" style="left:0;top:690px" width="960" height="50"><path d="M 5 25 H 940 M 920 8 L 942 25 L 920 42" stroke="#ECEEF3" stroke-width="5" fill="none"/></svg>`);
        H(`<div class="r" data-cap="0" data-delay="0.8" style="left:0;right:0;top:755px;display:flex;justify-content:space-between;font-size:32px;font-weight:800"><span>${T('发出问题', 'Question sent')}</span><span>${T('时间（示意）', 'Time (illustrative)')}</span></div>`);
      } },

    { title: ['第三样：占掉输出上限', 'Extra cost 3: your output limit'],
      cap: [['思考还会占掉你设的输出上限。', 'Thinking also uses up the output limit you set.'],
            ['上限太小，可能还没回答就被截断。', 'Too low a limit, and it may be cut off before answering.'],
            ['这时没拿到答案，思考却照样收费。', 'Then you have no answer, but still pay for the thinking.']],
      build() {
        H(`<div class="r h" data-cap="0" style="left:0;width:700px;top:20px;text-align:center;font-size:${T(40, 36)}px">${T('你设的输出上限', 'The output limit you set')}</div>`);
        H(`<div class="r" data-cap="0" style="left:0;width:700px;top:90px;height:190px;border:5px solid var(--ink);border-radius:20px"></div>`);
        H(`<div class="r center" data-cap="0" data-delay="0.6" data-in="left" style="left:15px;width:400px;top:105px;height:160px;border-radius:12px;background:var(--yel)"><span class="h" style="color:#0E1015">${T('思考', 'Thinking')}</span></div>`);
        H(`<div class="r center" data-cap="1" data-in="left" style="left:405px;width:280px;top:105px;height:160px;border-radius:0 12px 12px 0;background:var(--yel)"><span class="h" style="color:#0E1015;font-size:${T(40, 34)}px">${T('还在思考', 'Still thinking')}</span></div>`);
        H(`<div class="r" data-cap="1" data-delay="0.7" data-in="stamp" style="left:706px;width:10px;top:50px;height:270px;background:var(--red);border-radius:5px"></div>`);
        H(`<div class="r center" data-cap="1" data-delay="1.0" data-in="pop" style="left:735px;width:225px;top:90px;height:190px;border:4px dashed var(--red);border-radius:20px;text-align:center"><span class="h red" style="font-size:${T(38, 32)}px;line-height:1.4">${T('答案<br>没写出来', 'Answer<br>missing')}</span></div>`);
        H(`<div class="r h red" data-cap="1" data-delay="0.9" style="left:560px;width:300px;top:335px;text-align:center;font-size:${T(36, 32)}px">${T('在这里截断', 'Cut off here')}</div>`);
        [['答案', 'Answer', '没有', 'None', 'var(--red)'], ['思考 token', 'Thinking tokens', '照样收费', 'Still billed', 'var(--acc)']].forEach(([z, e, vz, ve, c], i) => H(`<div class="r card" data-cap="2" data-delay="${i * 0.8}" data-in="pop" style="left:${i * 490}px;width:470px;top:450px;height:270px;border-width:4px;border-color:${c};text-align:center;padding-top:44px"><div class="h" style="font-size:38px">${T(z, e)}</div><div class="h" style="font-size:${T(68, 58)}px;margin-top:24px;color:${c}">${T(vz, ve)}</div></div>`));
      } },

    { title: ['什么时候值得多想？', 'When is it worth it?'],
      cap: [{zh: '那什么时候，值得让它多想？', en: 'So when is it worth letting it think more?', say_zh: '那什么时候值得让它多想？'},
            ['要分好几步的任务，比如查复杂的错误。', 'Tasks with several steps, like tracking down a tricky bug.'],
            ['只是查个事实、分个类，少想点就够了。', 'To look up a fact or sort items, a little is enough.'],
            {zh: '很多模型能设思考强度，不够再加。', en: 'Many models let you set the effort. Raise it if needed.', say_zh: '很多模型能设思考强度、不够再加。'}],
      build() {
        [['多想一会儿', 'Think more', [['查复杂的错误', 'Tricky bugs'], ['多步计算', 'Multi-step math'], ['做多步规划', 'Multi-step plans']], 'var(--acc2)', 1], ['少想一点', 'Think less', [['查一个事实', 'Look up a fact'], ['给内容分类', 'Sort into classes']], 'var(--blue)', 2]].forEach(([z, e, l, c, k], i) => {
          H(`<div class="r card" data-cap="0" data-delay="${i * 0.3}" data-hl="${k}" style="left:${i * 490}px;width:470px;top:20px;height:480px;border-width:4px;border-color:${c};text-align:center;padding-top:34px"><div class="h" style="font-size:${T(48, 44)}px;color:${c}">${T(z, e)}</div></div>`);
          l.forEach(([a, b], j) => H(`<div class="r center" data-cap="${k}" data-delay="${0.2 + j * 0.5}" data-in="left" style="left:${i * 490 + 30}px;width:410px;top:${135 + j * 115}px;height:95px;border-radius:14px;background:#2A2F3A"><span class="h" style="font-size:${T(40, 36)}px">${T(a, b)}</span></div>`));
        });
        H(`<div class="r h" data-cap="3" style="left:0;right:0;top:545px;text-align:center;font-size:${T(40, 36)}px">${T('思考强度', 'Thinking effort')}</div>`);
        [['低', 'Low', 'var(--blue)'], ['中', 'Medium', 'var(--yel)'], ['高', 'High', 'var(--acc)']].forEach(([z, e, c], i) => H(`<div class="r center" data-cap="3" data-delay="${0.3 + i * 0.6}" data-in="left" style="left:${i * 325}px;width:310px;top:${690 - i * 35}px;height:${90 + i * 35}px;border-radius:14px;background:${c}"><span class="h" style="font-size:44px;color:#0E1015">${T(z, e)}</span></div>`));
      } },

    { title: ['先想再答，多花三样', 'Thinking first costs three things'],
      cap: [{zh: '所以先想再答，多花的是三样东西。', en: 'So thinking first costs you three things.', say_zh: '所以先想再答多花的是三样东西。'},
            {zh: '要多付钱，要多等，还会占输出上限。', en: 'More money, more waiting, and part of your output limit.', say_zh: '要多付钱、要多等，还会占输出上限。'}],
      build() {
        [['钱', 'Money', '思考也按输出 token 计费', 'thinking bills as output', 'var(--acc)'], ['时间', 'Time', '思考写完，答案才出现', 'answer comes after thinking', 'var(--yel)'], ['输出上限', 'Limit', '思考和答案共用', 'shared with the answer', 'var(--blue)']].forEach(([z, e, dz, de, c], i) =>
          H(`<div class="r card" data-cap="0" data-delay="${i * 0.3}" data-hl="1" style="left:0;right:0;top:${20 + i * 200}px;height:165px;display:grid;grid-template-columns:80px 220px 1fr;align-items:center;gap:20px;padding:0 36px;border-color:${c};border-width:3px">
            ${num(i + 1, c)}<div class="h" style="font-size:48px;color:${c}">${T(z, e)}</div><div style="font-size:${T(36, 34)}px;font-weight:800">${T(dz, de)}</div></div>`));
        H(`<div class="r card center" data-cap="1" data-delay="1.4" data-in="pop" style="left:0;right:0;top:650px;height:140px;background:#0E1015;border-color:var(--acc2);border-width:4px"><span class="h ok" style="font-size:${T(42, 34)}px">${T('步骤多 → 多想　　简单 → 少想', 'Multi-step → think more · Simple → less')}</span></div>`);
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [{zh: '下一课我们聊聊，模型怎么“看”图片。', en: 'Next lesson: how a model "sees" a picture.', say_zh: '下一课我们聊聊，模型怎么看图片。'}],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:560px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:60px">
          <div style="font-size:34px;font-weight:800">${T('第 12 课', 'Lesson 12')}</div>
          <div class="h" style="font-size:${T(72, 54)}px;margin-top:24px">${T('模型怎么“看”图片', 'How models "see" pictures')}</div></div>`);
        [['图片', 'Picture', 'var(--blue)'], ['？', '?', 'var(--yel)'], ['模型', 'Model', 'var(--acc2)']].forEach(([z, e, c], i) => H(`<div class="r card center" data-cap="0" data-delay="${0.6 + i * 0.5}" data-in="left" style="left:${85 + i * 270}px;width:250px;top:430px;height:140px;border-color:${c};border-width:3px"><span class="h" style="font-size:${T(48, 42)}px;color:${c}">${T(z, e)}</span></div>`));
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你，模型思考写了 800 个 token，', en: 'Quick quiz: the model wrote 800 tokens of thinking.', say_zh: '考考你，模型思考写了八百个 token，', say_en: 'Quick quiz: the model wrote eight hundred tokens of thinking.'},
            {zh: '接着又写了 200 个 token 的答案。', en: 'Then it wrote an answer of 200 tokens.', say_zh: '接着又写了两百个 token 的答案。', say_en: 'Then it wrote an answer of two hundred tokens.'},
            {zh: '按 200 还是 1000 计费？评论区告诉我。', en: 'Billed for 200 or 1,000 tokens? Tell me in the comments.', say_zh: '按两百还是一千计费？评论区告诉我。', say_en: 'Billed for two hundred or one thousand tokens? Tell me in the comments.'}],
      build() {
        [['800', '思考', 'Thinking', 'var(--yel)', 0], ['200', '答案', 'Answer', 'var(--acc2)', 1], ['?', '输出计费', 'Billed output', 'var(--acc)', 2]].forEach(([v, z, e, c, k], i) =>
          H(`<div class="r card" data-cap="${k}" data-delay="0.2" data-in="pop" style="left:${i * 330}px;width:300px;top:40px;height:310px;border-color:${c};border-width:3px;text-align:center;padding-top:44px"><div class="h" style="font-size:38px">${T(z, e)}</div><div class="mono" style="font-size:96px;font-weight:800;line-height:1.3;margin-top:20px;color:${c}">${v}</div></div>`));
        [['A', '200', 'var(--blue)'], ['B', '1,000', 'var(--acc)']].forEach(([k, v, c], i) => H(`<div class="r card center h" data-cap="2" data-delay="${0.5 + i * 0.2}" style="left:${40 + i * 460}px;width:420px;top:430px;height:150px;font-size:56px;border-color:${c};border-width:3px">${k} · ${v}</div>`));
        H(`<div class="r h acc" data-cap="2" data-delay="1" style="left:0;right:0;top:670px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// every scene with made-up numbers says so
function note(top, cap, t) {
  H(`<div class="r" data-cap="${cap}" data-delay="0.6" style="left:0;right:0;top:${top}px;text-align:center"><span class="chip" style="font-size:28px;color:var(--ink)">${T(t[0], t[1])}</span></div>`);
}
