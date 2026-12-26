// AI 工程师系统课 第 1 课 · AI 工程师到底做什么（和算法工程师、后端的区别）
// One running example: a customer-service bot asked about a return. Tool use: the app runs the tool, the model only asks for it.
window.EPISODE = {
  n: 1,
  scenes: [
    { title: ['AI 工程师，多数不训练模型', "Few AI engineers train models"],
      cap: [{zh: 'AI 工程师，多数并不训练模型。', en: "Most AI engineers don't train models.", say_zh: 'A I 工程师多数并不训练模型。', say_en: "Most A I engineers don't train models."},
            ['模型是现成的，那他们在忙什么？', 'The model already exists. So what do they do?'],
            ['拿一个客服机器人，看看分工。', "Let's use a customer support bot to see who does what."]],
      build() {
        hook({a: ['训练模型', 'Train models'], b: ['用好模型', 'Use models'], top: -50, capB: 1});
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:120px;right:120px;top:570px;height:170px;gap:28px;border-color:var(--blue)">
          ${icon('user', 72, 'var(--blue)')}<span class="h" style="font-size:40px">${T('例子：客服机器人', 'Example: a support bot')}</span></div>`);
      } },

    { title: ['算法工程师：练出模型', 'ML engineer: trains the model'],
      cap: [['算法工程师，负责把模型练出来。', 'The machine learning engineer trains the model.'],
            {zh: '他准备数据，训练，再看效果涨没涨。', en: 'They prepare data, train, and check if it got better.', say_zh: '他准备数据、训练，再看效果涨没涨。'},
            ['所以他交出来的，是一个模型。', 'So what they deliver is a model.']],
      build() {
        const s = (y, z, e, d) => H(`<div class="r card center" data-cap="1" data-delay="${d}" data-in="left" style="left:0;width:400px;top:${y}px;height:150px"><span class="h">${T(z, e)}</span></div>`);
        H(`<div class="r card center" data-cap="0" data-hl="2" data-in="pop" style="left:560px;width:400px;top:460px;height:230px;flex-direction:column;gap:16px;border-color:var(--acc);border-width:4px">${icon('box', 90, 'var(--acc)')}<span class="h acc" style="font-size:48px">${T('模型', 'Model')}</span></div>`);
        s(20, '准备数据', 'Prepare data', 0); s(260, '训练', 'Train', 0.7); s(500, '看效果', 'Check quality', 1.4);
        H(`<svg class="r" data-cap="1" data-delay="0.6" data-draw="1.4" style="left:0;top:0" width="960" height="680"><g fill="none" stroke="#8B93A3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M200 176 V250 M186 236 L200 250 L214 236"/><path d="M200 416 V490 M186 476 L200 490 L214 476"/><path d="M410 575 H548 M534 561 L548 575 L534 589"/></g></svg>`);
        H(`<div class="r" data-cap="2" data-delay="0.4" data-in="stamp" style="left:560px;width:400px;top:370px;text-align:center"><span class="chip" style="font-size:32px;border-color:var(--acc)">${T('交付：一个模型', 'Delivers: a model')}</span></div>`);
      } },

    { title: ['后端：写确定的逻辑', 'Backend: predictable logic'],
      cap: [['后端工程师，写的是规则确定的代码。', 'The backend engineer writes code with fixed rules.'],
            ['比如查订单，给它一个订单号，', 'Take an order lookup: you pass in an order number,'],
            ['它就按规则，返回那条订单。', 'and it returns that order, by the rules in the code.']],
      build() {
        H(`<div class="r card mono" data-cap="0" data-type="1.4" style="left:0;right:0;top:20px;padding:34px 40px;font-size:34px;line-height:1.7">${code(`def get_order(order_id):
    return orders[order_id]`)}</div>`);
        H(`<div class="r card center mono" data-cap="1" data-in="left" style="left:0;width:380px;top:310px;height:240px;flex-direction:column;gap:18px;border-color:var(--blue)"><span class="s" style="font-family:'Noto Sans SC'">${T('订单号', 'Order number')}</span><span class="blue" style="font-size:56px;font-weight:800">A102</span></div>`);
        H(`<svg class="r" data-cap="2" data-draw="0.5" style="left:390px;top:400px" width="120" height="60"><path d="M6 30 H108 M92 14 L108 30 L92 46" fill="none" stroke="#FF8A4C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        H(`<div class="r card center" data-cap="2" data-delay="0.4" data-in="right" style="left:520px;right:0;top:310px;height:240px;flex-direction:column;gap:18px;border-color:var(--acc2)"><span class="h" style="font-size:44px">${T('耳机', 'Headphones')}</span><span class="ok" style="font-size:34px;font-weight:800">${T('5 天前签收', 'Delivered 5 days ago')}</span></div>`);
        H(`<div class="r" data-cap="2" data-delay="1.2" data-in="pop" style="left:0;right:0;top:620px;text-align:center"><span class="chip" style="font-size:32px;border-color:var(--acc2)">${T('交付：稳定的接口', 'Delivers: a reliable API')}</span></div>`);
      } },

    { title: ['直接接上模型，会怎样？', 'Just plug the model in?'],
      cap: [{zh: '那把模型直接接上来，不就行了？', en: "So can't we just plug the model in?", say_zh: '那把模型直接接上来不就行了？'},
            {zh: '客户问：订单 A102 的耳机，能退吗？', en: 'A customer asks: can I return the headphones from order A102?', say_zh: '客户问：订单 A 一零二的耳机，能退吗？', say_en: 'A customer asks: can I return the headphones from order A one oh two?'},
            ['模型没见过订单，也不知道退货规定，', "The model hasn't seen the order or the return policy,"],
            ['所以它很可能，会编一个答案。', 'so it may well make up an answer.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:20px;height:120px;gap:30px"><span class="h">${T('客户', 'Customer')}</span><span class="h acc">↔</span><span class="h">${T('模型', 'Model')}</span></div>`);
        H(`<div class="r card" data-cap="1" data-in="left" style="left:0;width:${T(760, 900)}px;top:180px;padding:30px 36px;border-color:var(--blue)"><span class="h" style="font-size:${T(38, 34)}px">${T('订单 A102 的耳机，能退吗？', 'Can I return the headphones from order A102?')}</span></div>`);
        const m = (x, z, e, d) => H(`<div class="r card center" data-cap="2" data-delay="${d}" data-in="drop" style="left:${x}px;width:465px;top:340px;height:150px;gap:20px;border-color:var(--red);border-style:dashed">${icon('cross', 50, 'var(--red)')}<span class="h" style="font-size:36px">${T(z, e)}</span></div>`);
        m(0, '没有订单', 'No order data', 0); m(495, '没有退货规定', 'No return policy', 0.9);
        H(`<div class="r card" data-cap="3" data-in="right" data-shake="1" style="left:200px;right:0;top:540px;padding:30px 36px;border-color:var(--red)"><div class="h" style="font-size:38px">${T('“可以，90 天内都能退。”', '"Sure, you have 90 days."')}</div><div class="red" style="font-size:32px;font-weight:800;margin-top:14px">${T('编的', 'Made up')}</div></div>`);
      } },

    { title: ['AI 工程师：补上信息', 'AI engineer: supply the facts'],
      cap: [{zh: '补上这一段，就是 AI 工程师的活。', en: "Closing that gap is the AI engineer's job.", say_zh: '补上这一段，就是 A I 工程师的活。', say_en: "Closing that gap is the A I engineer's job."},
            ['他把退货规定，写进给模型的提示里，', 'They put the return policy into the prompt,'],
            ['再把后端查订单的接口，给它当工具。', "and give the model the backend's order lookup as a tool."],
            ['这样它回答的时候，就有依据了。', 'Now its answer has facts to rest on.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-hl="3" data-in="pop" style="left:330px;width:300px;top:20px;height:150px;border-color:var(--acc);border-width:4px"><span class="h acc" style="font-size:46px">${T('模型', 'Model')}</span></div>`);
        H(`<svg class="r" data-cap="1" data-draw="0.6" style="left:0;top:0" width="480" height="290"><path d="M232 270 L340 184 M320 186 L340 184 L334 203" fill="none" stroke="#FF8A4C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        H(`<div class="r card" data-cap="1" data-in="left" style="left:0;width:465px;top:280px;height:230px;padding:30px;border-color:var(--yel)"><div class="s">${T('提示', 'Prompt')}</div><div class="h" style="font-size:36px;margin-top:20px;line-height:1.45">${T('退货规定：<br>签收 7 天内可退', 'Return policy: within<br>7 days of delivery')}</div></div>`);
        H(`<svg class="r" data-cap="2" data-draw="0.6" style="left:480px;top:0" width="480" height="290"><path d="M248 270 L140 184 M160 186 L140 184 L146 203" fill="none" stroke="#FF8A4C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        H(`<div class="r card" data-cap="2" data-in="right" style="left:495px;width:465px;top:280px;height:230px;padding:30px;border-color:var(--blue)"><div class="s">${T('工具', 'Tool')}</div><div class="mono blue" style="font-size:36px;font-weight:800;margin-top:20px">get_order</div><div style="font-size:32px;margin-top:14px">${T('5 天前签收', 'Delivered 5 days ago')}</div></div>`);
        H(`<div class="r card center" data-cap="3" data-in="pop" style="left:0;right:0;top:570px;height:160px;gap:22px;border-color:var(--acc2)">${icon('check', 60, 'var(--acc2)')}<span class="h" style="font-size:${T(38, 34)}px">${T('“可以退，您 5 天前刚签收。”', '"Yes, it arrived 5 days ago."')}</span></div>`);
      } },

    { title: ['答对一次，还不够', 'One right answer is not enough'],
      cap: [['可同一个问题，模型每次答的可能不同。', 'But the same question can get a different answer each time.'],
            ['试一次答对了，不代表次次都对。', "One right answer doesn't mean it's always right."],
            {zh: '所以他会准备一批考题，每题多测几次，', en: 'So they build a set of test questions and run each one several times.', say_zh: '所以他会准备一批考题、每题多测几次，'},
            ['改一次提示，就看答对的多了没有。', 'After each prompt change, they check if more are right.']],
      build() {
        const a = (x, z, e, ok, d) => H(`<div class="r card center" data-cap="0" data-delay="${d}" data-in="drop" style="left:${x}px;width:300px;top:20px;height:190px;flex-direction:column;gap:16px;border-color:var(--${ok ? 'acc2' : 'red'})"><span class="h" style="font-size:36px">${T(z, e)}</span>${icon(ok ? 'check' : 'cross', 54, `var(--${ok ? 'acc2' : 'red'})`)}</div>`);
        a(0, '可以退', 'Yes, you can', 1, 0); a(330, '可以退', 'Yes, you can', 1, 0.6); a(660, '不能退', "No, you can't", 0, 1.2);
        H(`<div class="r" data-cap="1" data-in="pop" style="left:0;right:0;top:245px;text-align:center"><span class="chip" style="font-size:32px;border-color:var(--red)">${T('对一次 ≠ 次次对', 'Right once ≠ always right')}</span></div>`);
        const row = (y, z, e, marks, n, cap, c) => H(`<div class="r card" data-cap="${cap}" data-in="left" style="left:0;right:0;top:${y}px;height:180px;padding:24px 32px;border-color:${c}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="h" style="font-size:34px">${T(z, e)}</span><span class="mono" style="font-size:40px;font-weight:800;color:${c}">${n}/10</span></div>
          <div style="display:flex;gap:28px;margin-top:20px">${Array.from({length: 10}, (_, i) => icon(marks.includes(i) ? 'cross' : 'check', 56, marks.includes(i) ? 'var(--red)' : 'var(--acc2)')).join('')}</div></div>`);
        row(350, '示例 · 10 道考题 · 改之前', 'Example · 10 test questions · before', [2, 5, 6, 9], 6, 2, 'var(--yel)');
        row(560, '示例 · 同样 10 道 · 改之后', 'Example · same 10 · after the change', [6], 9, 3, 'var(--acc2)');
      } },

    { title: ['三种工程师，一张表', 'Three engineers, one table'], camera: false,
      cap: [['所以这三种人，交出来的东西不一样。', 'So the three differ in what they deliver.'],
            {zh: '算法交的是模型，后端交的是接口，', en: 'The ML engineer delivers a model; the backend engineer, an API.', say_en: 'The M L engineer delivers a model; the backend engineer, an A P I.'},
            {zh: 'AI 工程师交的，是靠得住的 AI 功能。', en: 'The AI engineer delivers an AI feature you can rely on.', say_zh: 'A I 工程师交的，是靠得住的 A I 功能。', say_en: 'The A I engineer delivers an A I feature you can rely on.'},
            ['小团队里，也常常是一个人全包。', 'On a small team, one person often does it all.']],
      build() {
        const row = (y, z, e, wz, we, dz, de, c, cap, d) => H(`<div class="r card" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:0;right:0;top:${y}px;height:170px;display:grid;grid-template-columns:270px 340px 1fr;gap:16px;align-items:center;padding:0 30px;border-color:${c}">
          <div style="font-size:36px;font-weight:800;color:${c}">${T(z, e)}</div><div style="font-size:29px;line-height:1.4">${T(wz, we)}</div><div style="font-size:33px;font-weight:800">${T(dz, de)}</div></div>`);
        H(`<div class="r" data-cap="0" style="left:0;right:0;top:10px;display:grid;grid-template-columns:270px 340px 1fr;gap:16px;padding:0 32px;font-size:30px;font-weight:800;color:var(--quiet)"><div>${T('谁', 'Who')}</div><div>${T('主要做什么', 'Main work')}</div><div>${T('交付什么', 'Delivers')}</div></div>`);
        row(80, '算法工程师', 'ML engineer', '数据、训练', 'Data, training', '模型', 'A model', 'var(--blue)', 1, 0);
        row(275, '后端工程师', 'Backend engineer', '确定的业务逻辑', 'Fixed business logic', '稳定的接口', 'A reliable API', 'var(--yel)', 1, 1.2);
        row(470, 'AI 工程师', 'AI engineer', '提示、工具、评测', 'Prompts, tools, evals', '靠得住的 AI 功能', 'A reliable AI feature', 'var(--acc)', 2, 0);
        H(`<div class="r" data-cap="3" data-in="pop" style="left:0;right:0;top:700px;text-align:center"><span class="chip" style="font-size:32px;border-color:var(--acc2)">${T('小团队：常常一个人全包', 'Small team: often one person')}</span></div>`);
      } },

    { title: ['下期预告', 'Next episode'],
      cap: [{zh: '一个 AI 功能，是由哪几层搭成的？', en: 'So which layers make up an AI feature?', say_zh: '一个 A I 功能，是由哪几层搭成的？', say_en: 'So which layers make up an A I feature?'},
            ['下一课，咱们用一张图把它看懂。', "Next lesson, we'll see it all in one picture."]],
      build() {
        [['评测', 'Evals'], ['工具', 'Tools'], ['检索', 'Retrieval'], ['提示', 'Prompt'], ['模型', 'Model']].forEach(([z, e], i) =>
          H(`<div class="r card center" data-cap="0" data-delay="${(4 - i) * 0.35}" data-in="drop" style="left:180px;right:180px;top:${20 + i * 108}px;height:94px;border-color:var(--${i === 4 ? 'acc' : 'blue'})"><span class="h" style="font-size:38px">${T(z, e)}</span></div>`));
        H(`<div class="r card center" data-cap="1" data-in="pop" style="left:60px;right:60px;top:600px;height:180px;flex-direction:column;gap:12px;border-color:var(--acc)"><span class="s" style="font-size:30px">${T('第 2 课', 'Lesson 2')}</span><span class="h" style="font-size:46px">${T('AI 应用的技术栈', 'The AI application stack')}</span></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你：退货期从 7 天改成 14 天，', en: 'Quick quiz: the return window went from 7 days to 14.', say_zh: '考考你：退货期从七天改成十四天，', say_en: 'Quick quiz: the return window went from seven days to fourteen.'},
            ['想让它按新规定答，必须重新训练吗？', 'Must you retrain the model so the bot uses the new rule?'],
            ['选 A 还是 B？评论区告诉我。', 'A or B? Tell me in the comments.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:30px;height:230px;flex-direction:column;gap:20px"><span class="s" style="font-size:32px">${T('退货规定', 'Return policy')}</span><span class="h" style="font-size:60px"><span class="q" style="text-decoration:line-through">${T('7 天', '7 days')}</span> → <span class="acc">${T('14 天', '14 days')}</span></span></div>`);
        const o = (y, z, e, c, d) => H(`<div class="r card center" data-cap="1" data-delay="${d}" data-in="left" style="left:0;right:0;top:${y}px;height:130px;border-color:${c}"><span class="h" style="font-size:${T(38, 34)}px">${T(z, e)}</span></div>`);
        o(310, 'A · 必须重新训练模型', 'A · Yes, retrain the model', 'var(--blue)', 0.2);
        o(470, 'B · 不用，更新提示里的规定', 'B · No, update the policy in the prompt', 'var(--acc)', 1.0);
        H(`<div class="r h acc" data-cap="2" style="left:0;right:0;top:670px;text-align:center;font-size:48px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};
