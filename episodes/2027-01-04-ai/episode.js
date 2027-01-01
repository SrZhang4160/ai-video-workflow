// AI 工程师系统课 第 8 课 · 预训练、SFT、RLHF：模型是怎么“学乖”的
// Facts checked against the InstructGPT paper (arXiv 2203.02155): next-token objective differs from following instructions; SFT on labeler
// demonstrations; labelers rank outputs → reward model → PPO; labelers preferred the 1.3B InstructGPT over the 175B GPT-3.
// Sycophancy and preference data: arXiv 2310.13548. All sample prompts, answers and scores on screen are made up and labelled 示例.
window.EPISODE = {
  n: 8,
  scenes: [
    { title: ['小了一百多倍，反而更受欢迎', 'Over 100x smaller, yet preferred'],
      cap: [{zh: '模型小了一百多倍，回答反而更受欢迎。', en: 'A model over 100 times smaller, and people preferred its answers.', say_en: 'A model over one hundred times smaller, and people preferred its answers.'},
            ['因为小的那个，后来又多练了两步。', 'Because the small one went through two more training steps.'],
            ['模型就是靠这两步学乖的。', 'Those two steps are how a model learns to behave.']],
      build() {
        // circle areas are to scale: 175 / 1.3 ≈ 135, so the diameters are 400 and 34
        H(`<div class="r center" data-cap="0" data-in="zoom" style="left:20px;top:20px;width:400px;height:400px;border-radius:50%;background:#1F232C;border:4px solid var(--quiet);flex-direction:column">
          <div class="h" style="font-size:${T(72, 76)}px">${T('1750 亿', '175B')}</div><div style="font-size:32px;font-weight:800;margin-top:10px">${T('参数', 'parameters')}</div></div>`);
        H(`<div class="r" data-cap="0" data-delay="0.3" data-in="pop" data-hl="1" style="left:703px;top:70px;width:34px;height:34px;border-radius:50%;background:var(--acc)"></div>`);
        H(`<div class="r" data-cap="0" data-delay="0.3" style="left:520px;width:400px;top:120px;text-align:center"><div class="h acc" style="font-size:${T(72, 76)}px">${T('13 亿', '1.3B')}</div><div style="font-size:32px;font-weight:800;margin-top:10px">${T('参数', 'parameters')}</div></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="1.3" data-in="stamp" style="left:545px;width:350px;top:315px;height:96px;border-color:var(--acc2);border-width:3px;background:#0E1015"><span class="h ok" style="font-size:${T(44, 36)}px">${T('更受欢迎', 'Preferred')}</span></div>`);
        H(`<div class="r" data-cap="0" data-delay="0.8" style="left:0;right:0;top:445px;text-align:center;font-size:${T(28, 26)}px;line-height:1.4;font-weight:500">${T('2022 年公开论文的人工评测，对比只做过预训练的大模型；<br>圆面积按参数量画', '2022 paper, human ratings vs a pretrained-only model;<br>circle area = parameters')}</div>`);
        [['SFT', 'var(--yel)', 0], ['RLHF', 'var(--acc2)', 1]].forEach(([t, c, i]) => H(`<div class="r card center" data-cap="1" data-delay="${0.3 + i * 0.5}" data-in="left" style="left:${i * 490}px;width:470px;top:545px;height:130px;gap:20px;border-color:${c};border-width:3px"><span class="h" style="font-size:52px;color:${c}">+ ${t}</span></div>`));
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:705px;height:120px;background:#0E1015;border-color:var(--acc);border-width:3px"><span class="h" style="font-size:${T(42, 36)}px">${T('“学乖”：按人的要求好好回答', 'Behave = do what people ask, well')}</span></div>`);
      } },

    { title: ['第一步：预训练', 'Step 1: pretraining'],
      cap: [['第一步叫预训练，让模型读海量文本。', 'Step one is pretraining: the model reads huge amounts of text.'],
            ['它反复练一件事，猜后面该接什么。', 'It practices one thing over and over: what comes next.'],
            ['猜得多了，语言和知识就学进去了。', 'After enough guesses, it picks up language and knowledge.']],
      build() {
        [['网页', 'Web pages'], ['书', 'Books'], ['代码', 'Code']].forEach(([z, e], i) => H(`<div class="r card center" data-cap="0" data-delay="${i * 0.3}" data-in="drop" style="left:${i * 330}px;width:300px;top:20px;height:140px;border-color:var(--blue);border-width:3px"><span class="h blue" style="font-size:${T(48, 42)}px">${T(z, e)}</span></div>`));
        H(`<svg class="r" data-cap="0" data-delay="1" data-draw="0.7" style="left:0;top:170px" width="960" height="90"><path d="M480 5 L480 75 M455 50 L480 78 L505 50" stroke="var(--blue)" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`);
        H(`<div class="r card center" data-cap="1" style="left:0;right:0;top:275px;height:150px;gap:24px;border-width:3px"><span class="h" style="font-size:${T(52, 42)}px">${T('水烧开以后会', 'When water boils, you see')}</span><span class="h yel" style="font-size:56px">?</span></div>`);
        [[T('冒泡', 'bubbles'), 1, 'var(--acc)'], [T('变成蒸汽', 'steam'), .55, 'var(--blue)'], [T('唱歌', 'music'), .06, 'var(--blue)']].forEach(([t, v, c], i) => {
          H(`<div class="r h" data-cap="1" data-delay="${0.5 + i * 0.25}" style="left:0;width:220px;top:${462 + i * 72}px;text-align:right;font-size:36px">${t}</div>`);
          H(`<div class="r" data-cap="1" data-delay="${0.6 + i * 0.25}" data-in="left" style="left:250px;width:${v * 560}px;top:${460 + i * 72}px;height:52px;border-radius:10px;background:${c}"></div>`);
        });
        eg(1, 790, 535);
        [['语言', 'Language'], ['知识', 'Knowledge']].forEach(([z, e], i) => H(`<div class="r card center" data-cap="2" data-delay="${i * 0.4}" data-in="pop" style="left:${i * 490}px;width:470px;top:695px;height:130px;gap:18px;border-color:var(--acc2);border-width:3px">${icon('check', 48, 'var(--acc2)')}<span class="h" style="font-size:46px">${T(z, e)}</span></div>`));
      } },

    { title: ['会接话，不等于会回答', 'Continuing is not answering'],
      cap: [['可是会接着写，不等于会回答你。', "But continuing a text isn't the same as answering you."],
            ['你问怎么煮鸡蛋，它可能再列几个问题。', 'Ask how to boil an egg, and it may just list more questions.'],
            ['因为网页上的问题，常常是一串一串的。', 'Because on web pages, questions often come in lists.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:20px;height:140px;gap:34px;border-color:var(--red);border-width:3px"><span class="h" style="font-size:50px">${T('接着写', 'Continue')}</span><span class="h red" style="font-size:72px">≠</span><span class="h" style="font-size:50px">${T('回答', 'Answer')}</span></div>`);
        const q = (t, c) => `<div style="font-size:${T(36, 28)}px;font-weight:800;line-height:2;white-space:nowrap;color:${c}">${t}</div>`;
        H(`<div class="r card" data-cap="1" data-in="left" style="left:0;width:465px;top:200px;height:500px;padding:28px 32px;border-width:3px"><div class="h" style="font-size:32px;margin-bottom:14px">${T('只做过预训练的模型', 'Pretrained-only model')}</div>${q(T('怎么煮鸡蛋？', 'How do I boil an egg?'), 'var(--yel)')}</div>`);
        [['怎么煮玉米？', 'How do I boil corn?'], ['怎么煮饺子？', 'How do I boil dumplings?'], ['怎么煮面条？', 'How do I boil noodles?']].forEach(([z, e], i) => H(`<div class="r" data-cap="1" data-delay="${1 + i * 0.4}" style="left:35px;top:${365 + i * 76}px">${q(T(z, e), 'var(--red)')}</div>`));
        H(`<div class="r h red" data-cap="1" data-delay="2.3" data-in="stamp" style="left:35px;top:618px;font-size:${T(36, 32)}px">✗ ${T('没有回答', 'No answer')}</div>`);
        H(`<div class="r card" data-cap="2" data-in="right" style="left:495px;width:465px;top:200px;height:500px;padding:28px 32px;border-color:var(--blue);border-width:3px"><div class="h blue" style="font-size:32px;margin-bottom:14px">${T('它读过的网页', 'A web page it read')}</div>${[['怎么蒸米饭？', 'How do I steam rice?'], ['怎么炒青菜？', 'How do I fry greens?'], ['怎么炖牛肉？', 'How do I stew beef?'], ['怎么煎豆腐？', 'How do I fry tofu?']].map(([z, e]) => `<div style="background:#2A3550;border-radius:10px;margin-top:20px;padding:16px 20px;font-size:${T(34, 30)}px;font-weight:800">${T(z, e)}</div>`).join('')}</div>`);
        eg(1, 0, 735, 960);
      } },

    { title: ['第二步：拿示范来教', 'Step 2: teach with examples'],
      cap: [['所以第二步，是拿人写的示范来教。', 'So step two teaches it with examples written by people.'],
            {zh: '人写好问题，再写理想的回答。', en: 'People write a question, then the ideal answer.', say_zh: '人写好问题再写理想的回答。'},
            ['模型照着这些例子练，就学会了回答。', 'The model trains on these examples and learns to answer.'],
            {zh: '这一步叫监督微调，英文简称 SFT。', en: 'This step is called supervised fine-tuning, or SFT.', say_zh: '这一步叫监督微调英文简称 S F T。', say_en: 'This step is called supervised fine-tuning, or S F T.'}],
      build() {
        H(`<div class="r card" data-cap="0" data-hl="1" style="left:0;right:0;top:20px;height:400px;padding:28px 36px;border-width:3px;border-color:var(--yel)"><div style="display:flex;align-items:center;gap:16px">${icon('user', 48, 'var(--yel)')}<span class="h yel" style="font-size:38px">${T('人写的示范', 'Written by a person')}</span></div></div>`);
        H(`<div class="r" data-cap="1" data-in="left" style="left:36px;top:125px;width:${T(420, 520)}px;background:#2A3550;border-radius:18px;padding:20px 28px;font-size:${T(38, 34)}px;font-weight:800">${T('问：怎么煮鸡蛋？', 'Q: How do I boil an egg?')}</div>`);
        H(`<div class="r" data-cap="1" data-delay="1" data-in="right" style="left:150px;right:36px;top:245px;background:#173A33;border-radius:18px;padding:20px 28px;font-size:${T(36, 32)}px;font-weight:800;line-height:1.5">${T('答：冷水下锅，水开后再煮八分钟，捞出来过一下凉水。', 'A: Start in cold water. Once it boils, cook eight more minutes, then cool it.')}</div>`);
        H(`<svg class="r" data-cap="2" data-draw="0.6" style="left:0;top:430px" width="960" height="80"><path d="M480 5 L480 65 M455 42 L480 68 L505 42" stroke="var(--yel)" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`);
        H(`<div class="r card center" data-cap="2" data-delay="0.4" data-in="pop" style="left:0;right:0;top:525px;height:120px;gap:22px;border-color:var(--acc2);border-width:3px">${icon('check', 52, 'var(--acc2)')}<span class="h" style="font-size:${T(44, 38)}px">${T('看到问题，就接着写回答', 'Sees a question, writes an answer')}</span></div>`);
        H(`<div class="r center" data-cap="3" data-in="stamp" style="left:0;right:0;top:665px;height:110px;gap:26px"><span class="h yel" style="font-size:88px">SFT</span><span class="h" style="font-size:${T(44, 36)}px">${T('监督微调', 'supervised fine-tuning')}</span></div>`);
        eg(1, 0, 785, 960);
      } },

    { title: ['第三步：请人来比较', 'Step 3: ask people to compare'],
      cap: [['可是示范写不完，好坏也很难说清。', "But you can't write every example, or spell out what good means."],
            ['不过让人比较几个回答，就容易多了。', 'Comparing a few answers is much easier for people.'],
            {zh: '所以第三步，先请人给回答排个先后。', en: 'So step three starts with people ranking answers.', say_zh: '所以第三步先请人给回答排个先后。'}],
      build() {
        H(`<div class="r card center" data-cap="0" style="left:0;right:0;top:20px;height:130px;border-width:3px"><span class="h" style="font-size:${T(44, 36)}px">${T('问题：怎么安慰失眠的朋友？', 'Q: How do I comfort a friend who can\'t sleep?')}</span></div>`);
        H(`<div class="r h red" data-cap="0" data-delay="1.2" data-in="stamp" style="left:0;right:0;top:172px;text-align:center;font-size:${T(38, 32)}px">${T('标准答案？很难只写一个', 'One correct answer? Hard to write')}</div>`);
        [['回答甲', 'Answer 1', '早点睡就好了。', 'Just go to bed early.', 3, 'var(--red)'], ['回答乙', 'Answer 2', '听着很难受，想聊聊吗？', 'That sounds hard. Want to talk?', 1, 'var(--acc2)'], ['回答丙', 'Answer 3', '失眠分为很多种类型。', 'There are many types of insomnia.', 2, 'var(--yel)']].forEach(([z, e, tz, te, r, c], i) => {
          const y = 250 + i * 165;
          H(`<div class="r card" data-cap="1" data-delay="${i * 0.3}" data-in="left" style="left:0;width:740px;top:${y}px;height:145px;padding:22px 30px;border-width:3px;border-color:var(--blue)"><div class="blue" style="font-size:28px;font-weight:800">${T(z, e)}</div><div style="font-size:${T(40, 36)}px;font-weight:800;margin-top:8px;white-space:nowrap">${T(tz, te)}</div></div>`);
          H(`<div class="r card center" data-cap="2" data-delay="${0.3 + r * 0.4}" data-in="stamp" style="left:765px;width:195px;top:${y}px;height:145px;border-width:3px;border-color:${c};background:#0E1015"><span class="h" style="font-size:${T(46, 54)}px;color:${c}">${T('第 ' + r, '#' + r)}</span></div>`);
        });
        eg(1, 0, 765, 960);
      } },

    { title: ['让高分的回答更常出现', 'Reward the high scores'],
      cap: [['再用这些排序，训练一个打分模型。', 'Those rankings are used to train a scoring model.'],
            ['主模型每次作答，都由它来打分。', 'Each time the main model answers, it gives a score.'],
            ['训练会让高分的回答，以后更常出现。', 'Training makes high-scoring answers more likely.'],
            {zh: '这就是 RLHF，用人类反馈做强化学习。', en: 'This is RLHF: reinforcement learning from human feedback.', say_zh: '这就是 R L H F 用人类反馈做强化学习。', say_en: 'This is R L H F: reinforcement learning from human feedback.'}],
      build() {
        const bx = (x, w, y, c, t, cap, d, hl) => H(`<div class="r card center" data-cap="${cap}" data-delay="${d}" data-in="pop" ${hl ? `data-hl="${hl}"` : ''} style="left:${x}px;width:${w}px;top:${y}px;height:140px;border-width:3px;border-color:${c};text-align:center"><span class="h" style="font-size:${T(42, 36)}px;color:${c}">${t}</span></div>`);
        const ar = (d, cap, dl, c) => H(`<svg class="r" data-cap="${cap}" data-delay="${dl}" data-draw="0.6" style="left:0;top:0" width="960" height="900"><path d="${d}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        bx(0, 380, 20, 'var(--blue)', T('人排的先后', 'Human rankings'), 0, 0);
        ar('M 395 90 L 560 90 M 535 65 L 562 90 L 535 115', 0, 0.5, 'var(--blue)');
        bx(580, 380, 20, 'var(--yel)', T('打分模型', 'Scoring model'), 0, 0.9, '1');
        bx(0, 380, 290, 'var(--acc)', T('主模型', 'Main model'), 1, 0);
        ar('M 395 360 L 770 360 L 770 175 M 745 202 L 770 173 L 795 202', 1, 0.5, 'var(--acc)');
        H(`<div class="r h" data-cap="1" data-delay="0.7" style="left:410px;width:340px;top:300px;text-align:center;font-size:34px">${T('交回答', 'sends answers')}</div>`);
        [[T('回答一', 'Answer A'), 0.9, 1.5, 'var(--acc2)', T('更常出现 ↑', 'more often ↑')], [T('回答二', 'Answer B'), 0.2, 0.4, 'var(--red)', T('更少出现 ↓', 'less often ↓')]].forEach(([t, s, k, c, m], i) => {
          const y = 475 + i * 105;
          H(`<div class="r card" data-cap="1" data-delay="${1 + i * 0.3}" style="left:0;width:590px;top:${y}px;height:90px;display:flex;align-items:center;justify-content:space-between;padding:0 32px;border-width:3px"><span class="h" style="font-size:36px">${t}</span><span class="h" style="font-size:38px;color:${c}">${T('得分', 'score')} ${s}</span></div>`);
          H(`<div class="r h" data-cap="2" data-delay="${i * 0.6}" data-in="stamp" style="left:620px;width:340px;top:${y + 20}px;text-align:center;font-size:${T(42, 38)}px;color:${c}">${m}</div>`);
        });
        ar('M 640 168 L 640 236 L 190 236 L 190 280 M 165 256 L 190 282 L 215 256', 2, 0.1, 'var(--yel)');
        H(`<div class="r h yel" data-cap="2" data-delay="0.4" style="left:215px;width:410px;top:${T(180, 184)}px;text-align:center;font-size:${T(34, 32)}px;white-space:nowrap">${T('按得分调整', 'adjust by score')}</div>`);
        H(`<div class="r center" data-cap="3" data-in="stamp" style="left:0;right:0;top:685px;height:90px;gap:26px"><span class="h ok" style="font-size:80px">RLHF</span><span class="h" style="font-size:${T(40, 32)}px;line-height:1.2">${T('人类反馈强化学习', 'reinforcement learning<br>from human feedback')}</span></div>`);
        eg(1, 0, 790, 960);
      } },

    { title: ['学乖的代价', 'The side effect'],
      cap: [{zh: '但打分学的，是人更喜欢哪个回答。', en: 'But the score reflects which answer people prefer.', say_zh: '但打分学的是人更喜欢哪个回答。'},
            ['人喜欢的不一定对，它就可能顺着你说。', "What people like isn't always right, so it may just agree."],
            {zh: '所以模型态度再好，答案也得自己核对。', en: 'So however nice the model sounds, check the answer yourself.', say_zh: '所以模型态度再好答案也得自己核对。'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:20px;height:150px;gap:30px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(50, 44)}px">${T('人更喜欢', 'Preferred')}</span><span class="h red" style="font-size:64px">≠</span><span class="h" style="font-size:${T(50, 44)}px">${T('一定正确', 'Always correct')}</span></div>`);
        H(`<div class="r" data-cap="1" data-in="right" style="left:${T(330, 250)}px;right:0;top:215px;background:#2A3550;border-radius:22px;padding:26px 32px;font-size:${T(40, 36)}px;font-weight:800;line-height:1.45">${T('我觉得 9.11 比 9.9 大，<br>对吧？', 'I think 9.11 is bigger<br>than 9.9, right?')}</div>`);
        H(`<div class="r" data-cap="1" data-delay="1.1" data-in="left" style="left:0;width:${T(620, 690)}px;top:410px;background:#3A2226;border-radius:22px;padding:26px 32px;font-size:${T(40, 36)}px;font-weight:800;line-height:1.45">${T('您说得对，9.11 更大！', "You're right, 9.11 is bigger!")}</div>`);
        H(`<div class="r h red" data-cap="1" data-delay="2" data-in="stamp" style="left:720px;top:${T(425, 422)}px;font-size:${T(44, 40)}px">✗ ${T('顺着说', 'Agrees')}</div>`);
        eg(1, 0, 530, 960);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:625px;height:180px;gap:28px;border-color:var(--acc2);border-width:3px">${icon('check', 64, 'var(--acc2)')}<div><div class="h" style="font-size:${T(44, 40)}px">${T('自己核对：9.9 更大', 'Check it: 9.9 is bigger')}</div><div class="mono ok" style="font-size:40px;font-weight:800;margin-top:12px">9.90 &gt; 9.11</div></div></div>`);
      } },

    { title: ['一张图记住三步', 'The three steps in one picture'],
      cap: [['合起来看，预训练教它语言和知识，', 'Put together: pretraining teaches language and knowledge.'],
            ['第二步教它回答，第三步教它合人心意。', 'Step two teaches it to answer; step three, to answer as people prefer.']],
      build() {
        [['预训练', 'Pretraining', '海量文本', 'huge amounts of text', '语言和知识', 'language, knowledge', 'var(--blue)', 0, 0.2], ['SFT', 'SFT', '人写的示范', 'human examples', '回答问题', 'answering questions', 'var(--yel)', 1, 0], ['RLHF', 'RLHF', '人排的先后', 'human rankings', '合人心意', 'what people prefer', 'var(--acc2)', 1, 1.5]].forEach(([z, e, az, ae, bz, be, c, k, d], i) => {
          H(`<div class="r card" data-cap="${k}" data-delay="${d}" data-in="left" style="left:0;right:0;top:${20 + i * 235}px;height:205px;display:grid;grid-template-columns:80px 290px 1fr;align-items:center;gap:20px;padding:0 36px;border-color:${c};border-width:3px">
            ${num(i + 1, c)}<div class="h" style="font-size:${T(54, 44)}px;color:${c}">${T(z, e)}</div><div style="font-size:${T(38, 32)}px;font-weight:800;line-height:1.7"><div>${T('教材：', 'From: ')}${T(az, ae)}</div><div style="color:${c}">${T('学会：', 'Learns: ')}${T(bz, be)}</div></div></div>`);
        });
        H(`<div class="r" data-cap="1" data-delay="2.1" style="left:0;right:0;top:745px;text-align:center;font-size:${T(32, 28)}px;font-weight:800">${T('这是经典流程，现在的模型会有不同变体', 'This is the classic recipe; today\'s models use variations')}</div>`);
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [['下一课，我们聊聊模型一次能看多少。', 'Next lesson: how much a model can see at once.']],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:560px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:60px">
          <div style="font-size:34px;font-weight:800">${T('第 9 课', 'Lesson 9')}</div>
          <div class="h" style="font-size:${T(84, 72)}px;margin-top:24px">${T('上下文窗口', 'Context window')}</div></div>`);
        for (let i = 0; i < 9; i++) H(`<div class="r" data-cap="0" data-delay="${0.4 + i * 0.08}" style="left:${100 + i * 86}px;width:72px;top:470px;height:90px;border-radius:10px;background:${i > 2 && i < 7 ? 'var(--acc)' : '#3A4150'}"></div>`);
        H(`<div class="r" data-cap="0" data-delay="1.4" data-in="zoom" style="left:344px;width:358px;top:448px;height:134px;border:6px solid var(--yel);border-radius:18px"></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [['考考你，打分模型是拿什么训练的？', 'Quick quiz: what is the scoring model trained on?'],
            ['是人写的示范，还是人排的先后？', 'Examples people wrote, or rankings people made?'],
            {zh: '选 A 还是选 B，评论区告诉我。', en: 'A or B? Tell me in the comments.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:40px;height:250px;gap:40px;border-color:var(--yel);border-width:3px"><span class="h" style="font-size:96px;color:var(--yel)">?</span><span class="h" style="font-size:52px">→</span><span class="h" style="font-size:${T(60, 48)}px">${T('RLHF 的打分模型', 'RLHF scoring model')}</span></div>`);
        [['A', '人写的示范', 'Examples people wrote', 'var(--blue)'], ['B', '人排的先后', 'Rankings people made', 'var(--acc)']].forEach(([k, z, e, c], i) => H(`<div class="r card center" data-cap="1" data-delay="${i * 1.1}" data-hl="2" data-in="left" style="left:0;right:0;top:${340 + i * 165}px;height:140px;gap:34px;border-color:${c};border-width:3px"><span class="h" style="font-size:64px;color:${c}">${k}</span><span class="h" style="font-size:${T(50, 44)}px">${T(z, e)}</span></div>`));
        H(`<div class="r h acc" data-cap="2" data-delay="0.5" style="left:0;right:0;top:710px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// every invented prompt, answer or score carries this label
function eg(cap, left, top, w = 135) {
  H(`<div class="r" data-cap="${cap}" data-delay="0.5" style="left:${left}px;width:${w}px;top:${top}px;text-align:center"><span class="chip" style="font-size:28px;color:var(--ink);white-space:nowrap">${w > 200 ? T('内容为示例，不是真实模型的输出', 'Made-up example, not real model output') : T('示意', 'Example')}</span></div>`);
}
