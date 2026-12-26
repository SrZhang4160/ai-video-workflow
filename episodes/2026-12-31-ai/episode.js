// 第 4 课 · 大模型只做一件事：预测下一个 token
// All percentages are measured (2026-12-25): softmax of the last-position logits of a small open model (Qwen2-0.5B-Instruct,
// raw text in, no chat template). The bars show a selection of the top candidates.
window.EPISODE = {
  n: 4,
  scenes: [
    { title: ['它每次只写一小块字', 'It writes one small piece at a time'],
      cap: [{zh: '大模型写文章，每次只算一小块字。', en: 'An AI model writes just one small piece at a time.', say_zh: '大模型写文章每次只算一小块字。'},
            ['再长的文章，也是一块块接出来的。', 'Even a long article is built piece by piece.'],
            ['这一小块字，就叫一个 token。', 'That small piece of text is called a token.']],
      build() {
        hook({label: ['大模型写文章', 'How a model writes'], a: ['整篇同时写完', 'All at once'], b: ['一次一个 token', 'Token by token'], top: 30, capB: 0});
        // squares and label share one layout; each layer hides the other half
        const row = (cap, showSquares) => H(`<div class="r" data-cap="${cap}" data-in="pop" style="left:0;right:0;top:760px;display:flex;gap:18px;justify-content:center;align-items:center">
          ${T(['外', '面', '下', '雨', '了'], ['It', "'s", 'raining']).map(w => `<span class="card h" style="padding:14px ${T(24, 30)}px;font-size:38px;border-color:var(--blue);visibility:${showSquares ? 'visible' : 'hidden'}">${w}</span>`).join('')}
          <span class="h acc" style="font-size:34px;visibility:${showSquares ? 'hidden' : 'visible'}">${T('← 每块是一个 token', '← each is one token')}</span></div>`);
        row(1, true); row(2, false);
      } },

    { title: ['它到底在算什么', 'What it actually computes'],
      cap: [['我们给它半句话，让它往下接。', 'Give it half a sentence and let it continue.'],
            ['它认识的每个 token，都会算出概率。', 'Every token it knows gets a probability.'],
            ['在这里，伞的概率最高，排第一。', 'Here, the umbrella comes out on top.']],
      build() {
        sentence(0, 20, '');
        bars(RAIN(), 260, 1);
        H(`<div class="r s" data-cap="1" data-delay="1" style="left:0;right:0;top:720px;text-align:center">${T('一个小型开源模型的实测概率（节选）', 'Measured on a small open model (selection)')}</div>`);
        H(`<div class="r" data-cap="2" data-in="stamp" style="left:0;right:0;top:785px;text-align:center"><span class="chip ok" style="font-size:34px;border-color:var(--acc2)">${T('第一名：伞', 'Top candidate: umbrella')}</span></div>`);
      } },

    { title: ['有了概率，再挑一个', 'Then one of them gets picked'],
      cap: [['有了概率，程序就从里面挑一个。', 'With those probabilities, the program picks one.'],
            ['概率高的，更容易被挑中，', 'Likely tokens are picked more often,'],
            ['但也不是每次都挑第一名。', 'but it is not always the top one.'],
            ['所以同一个问题，回答可能不一样。', 'So the same question can get different answers.']],
      build() {
        sentence(0, 20, '');
        const pick = (x, z, e, p, c, cap) => H(`<div class="r card center" data-cap="${cap}" data-in="pop" style="left:${x}px;top:270px;width:300px;height:220px;flex-direction:column;gap:12px;border-color:${c}">
          <div class="h" style="font-size:${T(56, 42)}px;color:${c}">${T(z, e)}</div><div class="mono" style="font-size:34px">${p}%</div></div>`);
        pick(0, '伞', 'umbrella', T('70.7', '48.7'), 'var(--acc2)', 0);
        pick(330, '雨', 'rain', T('11.2', '19.0'), 'var(--blue)', 0);
        pick(660, T('把', 'hat'), 'hat', T('8.1', '1.8'), 'var(--yel)', 0);
        H(`<div class="r h ok" data-cap="1" data-in="drop" style="left:0;width:300px;top:510px;text-align:center;font-size:34px">${T('常被挑中', 'picked often')}</div>`);
        H(`<div class="r h blue" data-cap="2" data-in="drop" style="left:330px;width:300px;top:510px;text-align:center;font-size:34px">${T('偶尔挑中', 'picked at times')}</div>`);
        const ans = (x, n, z, e, c, d) => H(`<div class="r card" data-cap="3" data-delay="${d}" data-in="${x ? 'right' : 'left'}" style="left:${x}px;top:610px;width:465px;height:180px;padding:26px 30px;border-color:${c}">
          <div class="s">${T('第 ' + n + ' 次回答（示例）', 'Answer ' + n + ' (example)')}</div><div class="h" style="font-size:36px;margin-top:18px">${T(z, e)}</div></div>`);
        ans(0, 1, '……记得带<span class="ok">伞</span>。', '…take your <span class="ok">umbrella</span>.', 'var(--acc2)', 0);
        ans(495, 2, '……记得带<span class="blue">雨</span>衣。', '…take your <span class="blue">rain</span>coat.', 'var(--blue)', 0.6);
      } },

    { title: ['接上去，再算下一个', 'Add it, then compute the next'],
      cap: [['挑中的字，会接到这句话的后面。', 'The pick is added to the end of the sentence.'],
            {zh: '然后整句话再进入模型，算下一个。', en: 'The longer text goes back in, to get the next one.', say_zh: '然后整句话再进入模型，算下一个。'},
            ['直到它选中结束标记，才停下来。', 'It repeats until it picks an end marker.']],
      build() {
        const row = (y, n, z, e, add, c, cap, d) => H(`<div class="r card" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:0;right:0;top:${y}px;height:140px;padding:20px 30px;border-color:${c}">
          <div class="s" style="font-size:26px">${T('第 ' + n + ' 圈', 'Round ' + n)}</div>
          <div class="h" style="font-size:${T(38, 34)}px;margin-top:8px;white-space:nowrap">${T(z, e)}<span style="display:inline-block;margin-left:10px;padding:0 16px;border-radius:10px;background:${c};color:var(--bg)">${add}</span></div></div>`);
        const arrow = (y, cap, d) => H(`<div class="r center h acc" data-cap="${cap}" data-delay="${d}" data-in="drop" style="left:0;right:0;top:${y}px;height:60px;font-size:32px">${T('↓ 整句话再进模型', '↓ the whole text goes back in')}</div>`);
        row(20, 1, '外面下雨了，出门记得带', '…Remember to take your', T('伞', 'umbrella'), 'var(--acc2)', 0, 0);
        arrow(170, 1, 0);
        row(240, 2, '外面下雨了，出门记得带伞', '…Remember to take your umbrella', T('。', '.'), 'var(--blue)', 1, 0.6);
        arrow(390, 2, 0);
        row(460, 3, '外面下雨了，出门记得带伞。', '…Remember to take your umbrella.', T('结束', 'END'), 'var(--red)', 2, 0.4);
        H(`<div class="r card center" data-cap="2" data-delay="1.1" data-in="pop" style="left:120px;right:120px;top:660px;height:120px;border-color:var(--red)"><span class="h" style="font-size:34px">${T('选中结束标记，或到了长度上限，就停', 'Stops at an end marker or a length limit')}</span></div>`);
      } },

    { title: ['只会往下接，凭什么能答题', 'Why continuing text goes so far'],
      cap: [['只会往下接，凭什么能答题？', 'If it only continues text, how can it answer questions?'],
            ['因为想接得准，光认识字不够。', 'Because continuing well takes more than knowing words.'],
            ['想接对代码，就得学会语法。', 'To continue code, it has to learn the syntax.'],
            ['想接对首都，就得记住地理知识。', 'To name a capital, it has to remember geography.'],
            ['它在海量文字上，反复练习接下一块。', 'It practices predicting the next piece on huge amounts of text.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:10px;height:100px;border-color:var(--yel)"><span class="h yel" style="font-size:${T(40, 36)}px">${T('只会往下接，凭什么能答题？', 'It only continues text. How can it answer?')}</span></div>`);
        H(`<div class="r card center" data-cap="1" data-in="drop" style="left:0;right:0;top:128px;height:100px;border-color:var(--acc)"><span class="h" style="font-size:40px">${T('想接得准，就得先学会很多东西', 'To continue well, it must learn a lot')}</span></div>`);
        const row = (y, src, add, z, e, c, cap) => H(`<div class="r card" data-cap="${cap}" data-in="left" style="left:0;right:0;top:${y}px;height:165px;padding:0 34px;display:grid;grid-template-columns:1fr 300px;align-items:center;border-color:${c}">
          <div class="${cap === 2 ? 'mono' : 'h'}" style="font-size:36px">${src} <span style="padding:2px 16px;border-radius:10px;background:${c};color:var(--bg);font-weight:800">${add}</span></div>
          <div class="h" style="font-size:34px;color:${c};text-align:right">${T(z, e)}</div></div>`);
        row(250, 'for i in', 'range', '要懂语法', 'needs syntax', 'var(--blue)', 2);
        row(435, T('法国的首都是', 'The capital of France is'), T('巴黎', 'Paris'), '要有知识', 'needs facts', 'var(--acc2)', 3);
        H(`<div class="r card center" data-cap="4" data-in="pop" style="left:0;right:0;top:622px;height:180px;flex-direction:column;gap:14px;border-color:var(--yel)">
          <div class="h" style="font-size:38px">${T('海量文字 → 反复练习接下一个', 'Huge text → practice the next token')}</div>
          <div class="s" style="font-size:28px;color:var(--ink)">${T('之后还会继续训练，让它学会按要求回答', 'Further training then teaches it to follow requests')}</div></div>`);
      } },

    { title: ['概率高，不等于是真的', 'Likely does not mean true'],
      cap: [{zh: '可是它算的是概率，不是真假。', en: 'But it computes what is likely, not what is true.', say_zh: '可是它算的是概率不是真假。'},
            {zh: '你问它，我的订单送到哪了？', en: 'Suppose you ask it: where is my order?', say_zh: '你问它我的订单送到哪了？'},
            ['它没见过你的订单，查不到真相。', 'It has never seen your order, so it cannot know.'],
            ['可它照样能接出一句很顺的话。', 'Yet it can still produce a smooth sentence.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:20px;height:150px;gap:34px;border-color:var(--acc)">
          <span class="h ok" style="font-size:44px">${T('算概率 ✓', 'Scores odds ✓')}</span><span class="h red" style="font-size:44px">${T('查真假 ✗', 'Checks truth ✗')}</span></div>`);
        H(`<div class="r card" data-cap="1" data-in="right" style="right:0;width:600px;top:220px;padding:28px 34px;border-color:var(--blue)"><div class="s">${T('你', 'You')}</div><div class="h" style="font-size:38px;margin-top:6px">${T('订单 8848 送到哪了？', 'Where is order 8848?')}</div></div>`);
        H(`<div class="r card center" data-cap="2" data-in="drop" data-shake="1" style="left:120px;right:120px;top:420px;height:110px;border-color:var(--red)"><span class="h red" style="font-size:36px">${T('提示词里没有这个订单的资料', 'No record of this order in the prompt')}</span></div>`);
        H(`<div class="r card" data-cap="3" data-in="left" style="left:0;width:700px;top:580px;padding:28px 34px;border-color:var(--yel)"><div class="s">${T('模型（示例）', 'Model (example)')}</div><div class="h" style="font-size:38px;margin-top:6px">${T('您的订单已送达，请查收。', 'Your order has been delivered.')}</div></div>`);
        H(`<div class="r h yel" data-cap="3" data-delay="0.9" data-in="stamp" style="left:0;right:0;top:770px;text-align:center;font-size:40px">${T('句子很顺，内容是编的', 'Smooth sentence, made-up content')}</div>`);
      } },

    { title: ['把资料放进提示词', 'Put the facts in the prompt'],
      cap: [{zh: '所以你要把订单资料，写进提示词。', en: 'So put the order record into your prompt.', say_zh: '所以你要把订单资料写进提示词。'},
            ['前面的文字变了，概率也会跟着变。', 'When the text in front changes, so do the odds.'],
            ['资料里的城市，一下排到了第一。', 'The city in the record jumps to first place.']],
      build() {
        const col = (x, c, h, note, cap) => H(`<div class="r card" data-cap="${cap}" data-in="${x ? 'right' : 'left'}" style="left:${x}px;width:465px;top:20px;height:330px;padding:28px 30px;border-color:${c}">
          <div class="h" style="font-size:36px;color:${c}">${h}</div>${note}
          <div class="h" style="font-size:32px;margin-top:22px;line-height:1.5">${T('订单 8848 的包裹现在在 ___', 'Order 8848 is now in ___')}</div></div>`);
        col(0, 'var(--red)', T('没有资料', 'No record'), `<div class="s" style="margin-top:20px;font-size:28px">${T('只有这半句话', 'Only this half sentence')}</div>`, 0);
        col(495, 'var(--acc2)', T('有资料', 'With the record'), `<div style="margin-top:20px;font-size:28px;font-weight:700;color:var(--yel);line-height:1.45">${T('资料：订单 8848 的包裹现在在杭州。', 'Note: order 8848 is now in Denver.')}</div>`, 0);
        const big = (x, w, p, c, cap, inn) => H(`<div class="r card center" data-cap="${cap}" data-in="${inn}" style="left:${x}px;width:465px;top:390px;height:250px;flex-direction:column;gap:10px;border-color:${c}">
          <div class="s" style="font-size:28px">${T('第一名', 'Top candidate')}</div><div class="h" style="font-size:56px;color:${c}">${w}</div><div class="mono" style="font-size:44px;font-weight:800">${p}%</div></div>`);
        big(0, T('哪个', 'stock'), T('4.9', '32.6'), 'var(--red)', 1, 'pop');
        big(495, T('杭州', 'Denver'), T('48.4', '85.1'), 'var(--acc2)', 2, 'stamp');
        H(`<div class="r s" data-cap="2" data-delay="0.8" style="left:0;right:0;top:670px;text-align:center">${T('同一个小型开源模型实测', 'Measured on the same small open model')}</div>`);
        H(`<div class="r" data-cap="2" data-delay="1.1" data-in="pop" style="left:0;right:0;top:740px;text-align:center"><span class="chip" style="font-size:34px;border-color:var(--acc)">${T('模型没变，变的是你给的文字', 'Same model, different input text')}</span></div>`);
      } },

    { title: ['一张图总结', 'The whole idea in one picture'],
      cap: [{zh: '总结一下：算概率，挑一个，接上去。', en: 'To sum up: compute the odds, pick one, add it.', say_zh: '总结一下，算概率挑一个接上去。'},
            ['这样一圈一圈，就写出了整篇文章。', 'Round after round, that writes the whole article.'],
            ['想让它答得准，就先把资料给它。', 'For accurate answers, give it the facts first.']],
      build() {
        const step = (x, n, z, e, sz, se, c, d) => H(`<div class="r card" data-cap="0" data-delay="${d}" data-in="pop" style="left:${x}px;top:40px;width:290px;height:290px;text-align:center;padding-top:34px;border-color:${c}">
          ${num(n, c)}<div class="h" style="font-size:${T(42, 36)}px;margin-top:20px">${T(z, e)}</div><div class="s" style="margin-top:14px;font-size:26px">${T(sz, se)}</div></div>`);
        step(0, 1, '算概率', 'Get the odds', '每个 token 都算', 'for every token', 'var(--blue)', 0.3);
        step(335, 2, '挑一个', 'Pick one', '高的更容易中', 'likely ones win more', 'var(--yel)', 1.0);
        step(670, 3, '接上去', 'Add it', '放到原文后面', 'to the end of the text', 'var(--acc2)', 1.7);
        H(`<svg class="r" data-cap="1" data-draw="1.2" style="left:0;top:340px" width="960" height="150"><path d="M815 10 V95 H145 V22" fill="none" stroke="#FF8A4C" stroke-width="6"/><path d="M127 42 L145 16 L163 42" fill="none" stroke="#FF8A4C" stroke-width="6"/></svg>`);
        H(`<div class="r h acc" data-cap="1" data-delay="0.5" style="left:0;right:0;top:455px;text-align:center;font-size:36px">${T('重复，直到选中结束标记', 'Repeat until the end marker')}</div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:570px;height:210px;flex-direction:column;gap:16px;border-color:var(--acc)">
          <div class="h" style="font-size:42px">${T('它算的是概率，不是真假', 'It computes odds, not truth')}</div><div class="h acc" style="font-size:38px">${T('想答得准 → 把资料写进提示词', 'For accuracy → put facts in the prompt')}</div></div>`);
      } },

    { title: ['下期预告', 'Next episode'],
      cap: [['下一课，我们来看 token 是怎么切的，', 'Next lesson: how text is cut into tokens,'],
            ['还有模型为什么按它来收费。', 'and why models charge by the token.']],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:80px;right:80px;top:120px;height:320px;border-color:var(--acc);text-align:center;padding-top:50px">
          <div class="s" style="font-size:34px">${T('第 5 课 · Lesson 5', 'Lesson 5')}</div>
          <div class="h" style="font-size:72px;margin-top:30px">${T('token 是什么', 'What is a token?')}</div></div>`);
        H(`<div class="r card center" data-cap="1" data-in="drop" style="left:80px;right:80px;top:500px;height:170px;border-color:var(--yel)"><span class="h yel" style="font-size:46px">${T('为什么按 token 收费？', 'Why pay per token?')}</span></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [['考考你：它算第二个 token 的时候，', 'Quick quiz: when it computes the second token,'],
            ['能不能看到，自己刚写的第一个？', 'can it see the first one it just wrote?'],
            {zh: '选 A 还是选 B？评论区告诉我。', en: 'A or B? Tell me in the comments.', say_zh: '选 A 还是选 B，评论区告诉我。'}],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:0;right:0;top:30px;height:300px;padding:34px 40px">
          <div class="s" style="font-size:30px">${T('模型正在写回答', 'The model is writing its answer')}</div>
          <div style="display:flex;gap:40px;align-items:center;justify-content:center;margin-top:34px">
            <span class="card center h" style="width:300px;height:130px;font-size:36px;border-color:var(--acc2)">${T('第 1 个 ✓', 'Token 1 ✓')}</span><span class="h acc" style="font-size:52px">→</span>
            <span class="card center h" style="width:300px;height:130px;font-size:36px;border-color:var(--yel);border-style:dashed">${T('第 2 个 ?', 'Token 2 ?')}</span></div></div>`);
        H(`<div class="r h" data-cap="1" style="left:0;right:0;top:370px;text-align:center;font-size:40px">${T('算第 2 个时，能看到第 1 个吗？', 'Can it see token 1 while computing token 2?')}</div>`);
        H(`<div class="r card center h" data-cap="1" data-delay="0.5" data-in="left" data-hl="2" style="left:30px;width:420px;top:470px;height:140px;font-size:42px;border-color:var(--blue)">A · ${T('能看到', 'Yes')}</div>`);
        H(`<div class="r card center h" data-cap="1" data-delay="0.8" data-in="right" data-hl="2" style="left:510px;width:420px;top:470px;height:140px;font-size:42px;border-color:var(--acc)">B · ${T('看不到', 'No')}</div>`);
        H(`<div class="r h acc" data-cap="2" data-delay="0.4" style="left:0;right:0;top:680px;text-align:center;font-size:48px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// measured next-token probabilities for the half sentence (zh / en prompts measured separately)
function RAIN() { return T([['伞', 70.7], ['雨', 11.2], ['把', 8.1]], [['umbrella', 48.7], ['rain', 19.0], ['hat', 1.8]]); }

function sentence(cap, top) {
  H(`<div class="r card center" data-cap="${cap}" data-in="left" style="left:0;right:0;top:${top}px;height:170px;border-color:var(--acc)">
    <span class="h" style="font-size:${T(48, 36)}px">${T('外面下雨了，出门记得带', "It's raining outside. Remember to take your")} <span class="acc">___</span></span></div>`);
}

function bars(rows, top, cap) {
  const C = ['var(--acc2)', 'var(--blue)', 'var(--yel)'];
  rows.forEach(([w, p], i) => H(`<div class="r" data-cap="${cap}" data-delay="${i * 0.4}" data-in="left"${i ? '' : ' data-hl="2"'} style="left:0;width:960px;top:${top + i * 145}px;height:120px">
    <div class="r h" style="left:0;width:220px;top:30px;text-align:right;font-size:${T(48, 38)}px">${w}</div>
    <div class="r" style="left:250px;top:22px;height:76px;width:${Math.max(10, p * 7)}px;border-radius:12px;background:${C[i]}"></div>
    <div class="r mono" style="left:${270 + Math.max(10, p * 7)}px;top:34px;font-size:38px;font-weight:800">${p.toFixed(1)}%</div></div>`));
}
