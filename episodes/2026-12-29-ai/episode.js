// AI 工程师系统课 第 2 课 · 一张图看懂 AI 应用的技术栈：模型、提示、检索、工具、评测
// Spine: one support question goes through the stack; each layer exists because of what the previous one could not do.
// Checked 2026-12-25: function calling = the model returns name + arguments, the application runs the function
// (Claude tool use docs, OpenAI function calling guide); "allow I don't know" + answer from given documents reduces
// hallucinations but does not remove them (Claude docs, Reduce hallucinations).
window.EPISODE = {
  n: 2,
  scenes: [
    { title: ['AI 答错了，先别换模型', "Don't swap the model yet"],
      cap: [{zh: 'AI 应用答错了，先别急着换模型。', en: "Your AI app got it wrong? Don't swap the model yet.", say_zh: 'A I 应用答错了先别急着换模型。', say_en: "Your A I app got it wrong? Don't swap the model yet."},
            ['因为模型只是其中一层，上面还有四层。', 'The model is just one layer. Four more sit on top.'],
            ['认清这五层，你就知道该改哪一层。', "Know all five, and you'll know which one to fix."]],
      build() {
        H(`<div class="r card" data-cap="0" data-in="left" style="left:0;top:20px;width:560px;height:190px;padding:28px 32px;border-color:var(--red)">
          <div class="s" style="color:var(--ink)">${T('AI 客服的回答', 'AI support reply')}</div>
          <div class="h red" style="margin-top:18px;font-size:${T(44, 38)}px">${icon('cross', 48)} ${T('答错了', 'Wrong answer')}</div></div>`);
        H(`<div class="r card center h" data-cap="0" data-delay="0.7" data-in="stamp" style="left:600px;top:20px;width:360px;height:190px;color:var(--ink);font-size:${T(42, 34)}px;text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:7px">${T('马上换模型', 'Swap the model')}</div>`);
        LAYERS.forEach((l, i) => H(`<div class="r card center h" data-cap="1" data-delay="${i ? 0.7 + i * 0.25 : 0}" data-in="${i ? 'up' : 'pop'}" ${i ? '' : 'data-hl="1"'} style="left:130px;width:700px;top:${710 - i * 112}px;height:98px;gap:24px;border-width:3px;border-color:${l.c};color:${l.c}">${T(l.zh, l.en)}</div>`));
        H(`<div class="r h acc" data-cap="2" data-in="pop" style="left:0;right:0;top:826px;text-align:center;font-size:${T(44, 38)}px">${T('该改哪一层？', 'Which layer needs the fix?')}</div>`);
      } },

    { title: ['模型：读懂问题，写出回答', 'Model: reads and writes'],
      cap: [['比如有人问客服：耳机拆了还能退吗？', 'Say a customer asks: can I return opened headphones?'],
            ['最底下的模型，会读懂问题、写出回答。', 'The model at the bottom reads that and writes a reply.'],
            ['可它没见过你家的退货规定，只能靠猜。', "But it has never seen your return policy, so it guesses."]],
      build() {
        ask(20, 0, '耳机拆了还能退吗？', 'Can I return opened headphones?');
        arrow(170, 1);
        H(`<div class="r card center h" data-cap="1" data-delay="0.4" data-in="pop" style="left:230px;width:500px;top:250px;height:130px;border-width:4px;border-color:var(--blue);color:var(--blue);font-size:50px">${T('模型', 'Model')}</div>`);
        arrow(395, 1, 0.9);
        H(`<div class="r card center h" data-cap="1" data-delay="1.2" style="left:130px;width:700px;top:475px;height:110px;font-size:${T(38, 34)}px">${T('“可以，30 天内都能退。”', '"Yes, within 30 days."')}</div>`);
        H(`<div class="r card center h red" data-cap="2" data-in="stamp" style="left:130px;width:700px;top:610px;height:100px;gap:16px;border-color:var(--red);font-size:${T(36, 32)}px">${icon('cross', 44)} ${T('没见过规定，这是猜的', 'Never saw the policy: a guess')}</div>`);
        nav(0);
      } },

    { title: ['提示：把要求写清楚', 'Prompt: spell out the rules'],
      cap: [{zh: '所以先加一层提示，把要求写清楚。', en: 'So first add a prompt that spells out what you want.', say_zh: '所以先加一层提示把要求写清楚。'},
            ['只按店里的规定答，不确定就直说。', "Answer only from store policy. If unsure, say so."],
            ['这样它会少乱编，可规定还是没看到。', "It makes up less, but it still can't see the policy."]],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;right:0;top:20px;height:390px;padding:32px 40px;border-width:3px;border-color:var(--yel)">
          <div class="h yel" style="font-size:38px">${T('提示', 'Prompt')}</div>
          <div style="font-size:${T(38, 34)}px;font-weight:800;margin-top:26px">${T('你是这家店的客服。', 'You are support for this store.')}</div></div>`);
        H(`<div class="r" data-cap="1" data-in="left" style="left:42px;top:213px;font-size:${T(38, 34)}px;font-weight:800">${T('只按店里的规定回答。', 'Answer only from store policy.')}</div>`);
        H(`<div class="r" data-cap="1" data-delay="1.2" data-in="left" style="left:42px;top:290px;font-size:${T(38, 34)}px;font-weight:800">${T('不确定，就说“我不确定”。', `If unsure, say "I'm not sure."`)}</div>`);
        H(`<div class="r card center h ok" data-cap="2" style="left:0;width:465px;top:460px;height:220px;flex-direction:column;gap:16px;border-color:var(--acc2);font-size:${T(38, 34)}px">${icon('check', 64)}<div>${T('少乱编', 'Makes up less')}</div></div>`);
        H(`<div class="r card center h red" data-cap="2" data-delay="1.1" style="left:495px;width:465px;top:460px;height:220px;flex-direction:column;gap:16px;border-color:var(--red);font-size:${T(38, 34)}px">${icon('cross', 64)}<div>${T('规定还是没看到', "Can't see the policy")}</div></div>`);
        nav(1);
      } },

    { title: ['检索：先找资料，再回答', 'Retrieval: look it up first'],
      cap: [['规定少就写进提示，多了就加检索。', 'A few rules fit in the prompt. For more, add retrieval.'],
            ['用户一提问，程序先找出相关的规定，', 'When a question comes in, your app finds the right rule,'],
            ['再和问题一起发给模型，它就有了依据。', 'and sends both to the model. Now it has facts to use.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="left" style="left:0;top:20px;width:340px;height:270px;flex-direction:column;gap:16px;border-width:3px;border-color:var(--acc2)">${icon('db', 100, 'var(--acc2)')}<div class="h ok" style="font-size:36px">${T('店里的资料库', 'Store documents')}</div></div>`);
        H(`<svg class="r" data-cap="1" data-draw="0.8" style="left:350px;top:110px" width="100" height="80"><path d="M5 40H90M66 16L90 40L66 64" fill="none" stroke="#5BE7C4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        H(`<div class="r card" data-cap="1" data-delay="0.6" data-in="pop" style="left:460px;width:500px;top:20px;height:270px;padding:34px;border-color:var(--acc2)">
          <div class="s" style="color:var(--ink)">${T('找到的规定', 'The rule it found')}</div>
          <div class="h" style="margin-top:24px;line-height:1.45;font-size:${T(40, 36)}px">${T('耳机拆封后，<br>7 天内可以退。', 'Opened headphones:<br>return within 7 days.')}</div></div>`);
        H(`<div class="r card center h" data-cap="2" style="left:0;right:0;top:350px;height:120px;gap:24px;font-size:${T(40, 34)}px"><span>${T('问题', 'Question')}</span><span class="ok">+</span><span class="ok">${T('规定', 'Rule')}</span><span>→</span><span class="blue">${T('模型', 'Model')}</span></div>`);
        arrow(480, 2, 0.8);
        H(`<div class="r card center h ok" data-cap="2" data-delay="1.3" data-in="pop" style="left:90px;right:90px;top:565px;height:130px;gap:16px;border-color:var(--acc2);font-size:${T(40, 34)}px">${icon('check', 52)} ${T('“拆了也能退，7 天内。”', '"Yes, within 7 days."')}</div>`);
        nav(2);
      } },

    { title: ['工具：让它真的能办事', 'Tools: let it get things done'],
      cap: [['用户接着说，那你帮我退了吧。', 'Then the customer says: great, just refund it for me.'],
            ['模型只会输出内容，自己动不了订单。', "A model only produces output. It can't touch the order."],
            {zh: '所以要给它工具，比如一个退款函数。', en: 'So you give it tools, such as a refund function.', say_zh: '所以要给它工具比如一个退款函数。'},
            ['模型提出要调用，真正执行的是你的程序。', 'The model asks for the call. Your program runs it.']],
      build() {
        ask(20, 0, '那你帮我退了吧。', 'Great, just refund it for me.');
        H(`<div class="r card center h blue" data-cap="1" data-in="left" style="left:0;width:330px;top:200px;height:150px;border-width:3px;border-color:var(--blue)">${T('模型', 'Model')}</div>`);
        H(`<div class="r red" data-cap="1" data-delay="0.7" data-in="stamp" style="left:435px;top:230px">${icon('cross', 90)}</div>`);
        H(`<div class="r card center h" data-cap="1" data-delay="0.3" data-in="right" style="left:630px;width:330px;top:200px;height:150px">${T('订单系统', 'Order system')}</div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:390px;height:110px;gap:28px;border-width:3px;border-color:var(--acc)"><span class="h acc">${T('工具', 'Tool')}</span><span class="mono" style="font-size:36px;font-weight:800">refund(order_id)</span></div>`);
        const step = (x, d, c, a, b) => H(`<div class="r card center" data-cap="3" data-delay="${d}" style="left:${x}px;width:440px;top:545px;height:165px;flex-direction:column;gap:14px;border-color:${c}"><div class="h" style="color:${c};font-size:36px">${a}</div><div style="font-size:${T(32, 29)}px;font-weight:800">${b}</div></div>`);
        step(0, 0, 'var(--blue)', T('模型', 'Model'), T('提出：调用退款函数', 'asks: call refund'));
        H(`<div class="r h" data-cap="3" data-delay="0.8" data-in="left" style="left:456px;top:598px;font-size:48px">→</div>`);
        step(520, 1.1, 'var(--acc)', T('你的程序', 'Your program'), T('真正去执行退款', 'actually runs the refund'));
        nav(3);
      } },

    { title: ['评测：改完有没有变差', 'Evals: did anything break?'],
      cap: [['可你改了一层，怎么知道没弄坏别的？', 'But when you change one layer, how do you know nothing else broke?'],
            ['这就要靠评测，先准备一批考题。', "That's what evals are for. Prepare a set of test cases."],
            ['每改一次就重跑，看哪些题变错了。', 'Rerun them all after each change and see what broke.']],
      build() {
        H(`<div class="r card center h" data-cap="0" style="left:0;right:0;top:20px;height:120px;gap:22px;border-color:var(--yel);font-size:${T(40, 34)}px"><span class="yel">${T('改了提示', 'Prompt changed')}</span><span>→</span><span>${T('别的问题还答得对吗？', 'is the rest still right?')}</span></div>`);
        H(`<div class="r card" data-cap="1" style="left:0;right:0;top:175px;height:535px;border-width:3px;border-color:${EVAL}"></div>`);
        const col = (x, w, cap, t, d) => H(`<div class="r h" data-cap="${cap}" data-delay="${d || 0}" style="left:${x}px;width:${w}px;top:200px;text-align:center;font-size:32px;color:${EVAL}">${t}</div>`);
        col(40, 440, 1, T('考题', 'Test case'));
        col(510, 180, 2, T('改之前', 'Before')); col(730, 180, 2, T('改之后', 'After'), 0.6);
        [['耳机拆了能退吗', 'Return opened headphones', 1], ['超过 7 天能退吗', 'Return after 7 days', 1], ['运费谁来出', 'Who pays shipping', 0], ['帮我办理退款', 'Refund my order', 1]].forEach(([z, e, ok], i) => {
          const y = 280 + i * 104;
          H(`<div class="r" data-cap="1" data-delay="${0.4 + i * 0.3}" data-in="left" style="left:40px;width:460px;top:${y}px;height:84px;display:flex;align-items:center;font-size:${T(36, 31)}px;font-weight:800">${T(z, e)}</div>`);
          H(`<div class="r center ok" data-cap="2" data-delay="${i * 0.1}" data-in="pop" style="left:510px;width:180px;top:${y}px;height:84px">${icon('check', 60)}</div>`);
          H(`<div class="r center ${ok ? 'ok' : 'red'}" data-cap="2" data-delay="${0.7 + i * 0.25}" data-in="${ok ? 'pop' : 'stamp'}" style="left:730px;width:180px;top:${y}px;height:84px;${ok ? '' : 'border:4px solid var(--red);border-radius:16px'}">${icon(ok ? 'check' : 'cross', 60)}</div>`);
        });
        nav(4);
      } },

    { title: ['一张图：答错了查哪层', 'One picture: which layer to check'], camera: false,
      cap: [['下次答错了，就照这张图一层层查。', 'Next time it gets one wrong, check this layer by layer.'],
            {zh: '要求没讲清，改提示；缺资料，查检索。', en: 'Unclear ask? Fix the prompt. Missing facts? Retrieval.', say_zh: '要求没讲清改提示，缺资料查检索。'},
            ['事情没办成，就去查工具。', "The task didn't get done? Look at the tools."],
            ['这些都没问题，再考虑换模型。', 'If all of those are fine, then consider a new model.'],
            ['改完以后，再用评测跑一遍。', "After any change, rerun your evals."]],
      build() {
        H(`<div class="r" data-cap="0" style="left:0;right:0;top:10px;height:60px;display:grid;grid-template-columns:560px 1fr;font-size:32px;font-weight:800;padding:0 36px;align-items:center"><div>${T('看到的问题', 'What you see')}</div><div>${T('该查哪层', 'Layer to check')}</div></div>`);
        const row = (i, cap, d, l, z, e, act) => H(`<div class="r card" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:0;right:0;top:${80 + i * 146}px;height:130px;display:grid;grid-template-columns:560px 1fr;align-items:center;padding:0 36px;border-width:3px;border-color:${l.c}">
          <div style="font-size:${T(38, 32)}px;font-weight:800">${T(z, e)}</div><div class="h" style="color:${l.c};font-size:${T(42, 36)}px">${T(l.zh, l.en)}</div></div>`);
        row(0, 1, 0, LAYERS[1], '语气、格式、要求不对', 'Wrong tone, format or rules');
        row(1, 1, 1.6, LAYERS[2], '不知道你家的资料', "Doesn't know your data");
        row(2, 2, 0, LAYERS[3], '会说，但事情没办成', 'Talks, but nothing gets done');
        row(3, 3, 0, LAYERS[0], '上面都对，还是答错', 'All fine above, still wrong');
        H(`<div class="r" data-cap="4" data-in="fade" style="left:0;right:0;top:679px;border-top:4px dashed #5A6272"></div>`);
        H(`<div class="r" data-cap="4" data-in="pop" style="left:0;right:0;top:712px;height:136px;border-radius:22px;display:grid;grid-template-columns:560px 1fr;align-items:center;padding:0 38px;background:${EVAL};color:var(--bg);font-weight:800">
          <div style="font-size:${T(38, 32)}px">${T('改完任何一层', 'Changed any layer?')}</div><div style="font-size:${T(42, 36)}px">${T('重跑评测', 'Rerun evals')}</div></div>`);
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [{zh: '从你点下发送，到看见回答，隔着好几步。', en: "Between hitting send and seeing a reply, a lot happens.", say_zh: '从你点下发送到看见回答，隔着好几步。'},
            ['下一课，我们来看这中间发生了什么。', "Next lesson, we'll look at what goes on in between."]],
      build() {
        H(`<div class="r card center h" data-cap="0" data-in="left" style="left:0;width:300px;top:60px;height:160px">${T('点下发送', 'Hit send')}</div>`);
        H(`<div class="r center h acc" data-cap="0" data-delay="0.8" data-in="pop" style="left:320px;width:320px;top:60px;height:160px;font-size:72px">→ ? →</div>`);
        H(`<div class="r card center h" data-cap="0" data-delay="1.4" data-in="right" style="left:660px;width:300px;top:60px;height:160px">${T('看见回答', 'See the reply')}</div>`);
        H(`<div class="r card center" data-cap="1" data-in="pop" style="left:60px;right:60px;top:300px;height:400px;flex-direction:column;gap:30px;border-width:3px;border-color:var(--acc)">
          <div style="font-size:36px;font-weight:800">${T('第 3 课', 'Lesson 3')}</div>
          <div class="h" style="font-size:${T(64, 54)}px;line-height:1.4">${T('调用一次大模型，<br><span class="acc">背后发生了什么</span>', 'One model call:<br><span class="acc">what really happens</span>')}</div></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你，退货规定昨天刚改过。', en: 'Quick quiz: the store changed its return policy yesterday.', say_zh: '考考你：退货规定昨天刚改过。'},
            {zh: '提示里没写，也没接检索和工具。', en: "It's not in the prompt. No retrieval, no tools.", say_zh: '提示里没写也没接检索和工具。'},
            ['只换个更强的模型，它能知道新规定吗？', 'You only swap in a stronger model. Can it know the new rule?'],
            ['能还是不能？评论区告诉我。', 'Yes or no? Tell me in the comments.']],
      build() {
        H(`<div class="r card center h" data-cap="0" data-in="pop" style="left:0;right:0;top:20px;height:130px;border-width:3px;border-color:var(--yel);font-size:${T(42, 36)}px">${T('退货规定，<span class="yel">昨天刚改</span>', 'Return policy <span class="yel">&nbsp;changed yesterday</span>')}</div>`);
        [['提示里没写', 'Not in prompt'], ['没接检索', 'No retrieval'], ['没接工具', 'No tools']].forEach(([z, e], i) => H(`<div class="r card center h" data-cap="1" data-delay="${i * 0.5}" style="left:${i * 330}px;width:300px;top:185px;height:150px;flex-direction:column;gap:8px;font-size:${T(36, 32)}px"><span class="red">${icon('cross', 48)}</span>${T(z, e)}</div>`));
        H(`<div class="r card center h blue" data-cap="2" data-in="pop" style="left:0;right:0;top:370px;height:130px;border-width:3px;border-color:var(--blue);font-size:${T(42, 36)}px">${T('只换成更强的模型', 'Only swap in a stronger model')}</div>`);
        [['A · 能知道', 'A · Yes, it can', 'var(--acc2)'], ['B · 不能知道', "B · No, it can't", 'var(--acc)']].forEach(([z, e, c], i) => H(`<div class="r card center h" data-cap="3" data-delay="${i * 0.3}" data-in="pop" style="left:${i * 495}px;width:465px;top:540px;height:140px;border-width:3px;border-color:${c};color:${c};font-size:${T(44, 38)}px">${T(z, e)}</div>`));
        H(`<div class="r h" data-cap="3" data-delay="0.9" style="left:0;right:0;top:740px;text-align:center;font-size:${T(46, 40)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// ---- shared drawing for this episode ----
var EVAL = '#D3A6F5';
var LAYERS = [
  { zh: '模型', en: 'Model', c: 'var(--blue)' }, { zh: '提示', en: 'Prompt', c: 'var(--yel)' },
  { zh: '检索', en: 'Retrieval', c: 'var(--acc2)' }, { zh: '工具', en: 'Tools', c: 'var(--acc)' },
  { zh: '评测', en: 'Evals', c: EVAL }];
// bottom strip: the stack so far, current layer filled
function nav(k) {
  H(`<div class="r" data-cap="0" data-in="fade" style="left:0;right:0;top:760px;display:grid;grid-template-columns:repeat(5,1fr);gap:14px">${LAYERS.map((l, i) =>
    `<div class="center" style="height:86px;border-radius:16px;font-size:${T(36, 30)}px;font-weight:800;border:3px ${i > k ? 'dashed #5A6272' : 'solid ' + l.c};${i === k ? `background:${l.c};color:var(--bg)` : i < k ? `color:${l.c}` : 'color:#A9B0BE'}">${T(l.zh, l.en)}</div>`).join('')}</div>`);
}
function ask(top, cap, zh, en) {
  H(`<div class="r card" data-cap="${cap}" data-in="right" style="left:130px;width:700px;top:${top}px;height:130px;display:flex;align-items:center;justify-content:center;gap:24px;font-weight:800;font-size:${T(42, 34)}px">${icon('user', 60, 'var(--yel)')}<span>${T(zh, en)}</span></div>`);
}
function arrow(top, cap, delay) {
  H(`<svg class="r" data-cap="${cap}" data-delay="${delay || 0}" data-draw="0.5" style="left:445px;top:${top}px" width="70" height="66"><path d="M35 4V58M15 38L35 58L55 38" fill="none" stroke="#ECEEF3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
}
