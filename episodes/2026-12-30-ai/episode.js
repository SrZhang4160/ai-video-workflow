// 第 3 课 · 调用一次大模型，背后发生了什么
// Request / response fields checked 2026-12-25 against the Messages API reference; 401 and 429 against the API errors page.
// Token ids and the time bar are illustrations and are labelled so on screen.
window.EPISODE = {
  n: 3,
  scenes: [
    { title: ['调一次大模型，慢在哪？', 'Why are LLM calls slow?'],
      cap: [['大模型写长回答很慢，通常不怪网络。', "Long LLM answers are slow, and it's usually not the network."],
            {zh: '时间主要花在，把答案一点点写出来。', en: 'Most of the time goes into writing the answer bit by bit.', say_zh: '时间主要花在把答案一点点写出来。'},
            ['咱们跟着一次请求，从头走到尾。', "Let's follow one request from start to finish."]],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;right:0;top:20px;height:250px;padding:30px 36px">
          <div class="s">${T('你的问题', 'Your question')}</div>
          <div class="h" style="font-size:${T(46, 40)}px;margin-top:10px">${T('写一篇介绍黑洞的长文', 'Write a long article on black holes')}</div>
          <div class="yel" style="font-size:34px;font-weight:800;margin-top:26px">${icon('clock', 44, 'var(--yel)')} ${T('等了好几秒……', 'Several seconds later…')}</div></div>`);
        H(`<div class="r" data-cap="0" data-delay="0.9" data-in="left" style="left:0;width:270px;top:330px;height:130px;display:flex;gap:8px">
          ${[['网络', 'Network'], ['检查', 'Check'], ['读题', 'Read']].map(([z, e]) => `<div class="card center" style="flex:1;border-radius:14px;font-size:${T(28, 24)}px;font-weight:800;border-color:var(--blue);${T('', 'writing-mode:vertical-rl')}">${T(z, e)}</div>`).join('')}</div>`);
        H(`<div class="r center" data-cap="1" data-in="left" style="left:278px;right:0;top:330px;height:130px;border-radius:14px;background:var(--acc);color:#0E1015;font-size:48px;font-weight:800">${T('写答案', 'Writing the answer')}</div>`);
        H(`<div class="r s" data-cap="1" data-delay="0.5" style="left:0;right:0;top:476px;text-align:center;font-size:26px">${T('长回答的耗时示意，不按比例', 'Time for a long answer · sketch, not to scale')}</div>`);
        H(`<div class="r" data-cap="2" data-in="left" style="left:0;right:0;top:590px;display:flex;align-items:center;justify-content:space-between">
          <div class="card center h" style="width:270px;height:150px;font-size:34px;border-color:var(--blue)">${T('你的程序', 'Your app')}</div>
          <svg width="340" height="110"><path d="M10 35 H320 M296 15 L322 35 L296 55" stroke="#FF8A4C" stroke-width="6" fill="none"/><path d="M330 85 H20 M44 65 L18 85 L44 105" stroke="#5BE7C4" stroke-width="6" fill="none"/></svg>
          <div class="card center h" style="width:270px;height:150px;font-size:34px;border-color:var(--acc)">${T('大模型', 'The model')}</div></div>`);
      } },

    { title: ['第一步：打包请求', 'Step 1: pack the request'],
      cap: [['第一步，你的程序把问题打包成请求。', 'First, your app packs the question into a request.'],
            ['里面写明用哪个模型，要问什么。', 'It says which model to use and what you are asking.'],
            ['再带上密钥，服务商才知道是谁在调用。', 'An API key tells the provider who is calling.']],
      build() {
        H(`<div class="r card mono" data-cap="0" data-type="1.8" style="left:0;right:0;top:20px;padding:30px 38px;font-size:${T(32, 30)}px;line-height:1.75">${code(`{
  "model": "${T('模型名', 'model-name')}",
  "max_tokens": 1024,
  "messages": [{
    "role": "user",
    "content": "${T('天为什么是蓝的？', 'Why is the sky blue?')}"
  }]
}`)}</div>`);
        H(`<div class="r" data-cap="1" data-in="pop" style="left:600px;top:92px"><span class="chip blue" style="border-color:var(--blue);background:var(--panel)">← ${T('用哪个模型', 'which model')}</span></div>`);
        H(`<div class="r" data-cap="1" data-delay="0.9" data-in="pop" style="left:600px;top:205px"><span class="chip ok" style="border-color:var(--acc2);background:var(--panel)">↓ ${T('要问什么', 'your question')}</span></div>`);
        H(`<div class="r card" data-cap="2" data-in="left" style="left:0;right:0;top:570px;height:150px;border-color:var(--yel);display:flex;align-items:center;justify-content:center;gap:28px">
          ${icon('key', 76, 'var(--yel)')}<span class="h" style="font-size:38px">${T('API 密钥', 'API key')}</span><span style="font-size:32px">${T('放在请求头里，一起发出去', 'sent along in a header')}</span></div>`);
      } },

    { title: ['第二步：先过检查', 'Step 2: pass the checks'],
      cap: [['请求到了服务商那边，要先过检查。', 'At the provider, the request has to pass checks first.'],
            {zh: '密钥不对，就直接返回 401。', en: 'A bad key gets a 401 right away.', say_zh: '密钥不对，就直接返回四零一。', say_en: 'A bad key gets a four oh one right away.'},
            {zh: '发得太多太快，就返回 429。', en: 'Too many requests too fast gets a 429.', say_zh: '发得太多太快，就返回四二九。', say_en: 'Too many requests too fast gets a four twenty nine.'},
            {zh: '这两种情况，模型都还没开始干活。', en: 'In both cases, the model never even started.', say_zh: '这两种情况模型都还没开始干活。'}],
      build() {
        H(`<div class="r card center h" data-cap="0" data-in="left" style="left:0;width:230px;top:40px;height:150px;font-size:36px;border-color:var(--blue)">${T('请求', 'Request')}</div>`);
        H(`<svg class="r" data-cap="0" data-delay="0.4" data-draw="0.6" style="left:240px;top:90px" width="100" height="50"><path d="M5 25 H90 M68 6 L92 25 L68 44" stroke="#6EA8FF" stroke-width="6" fill="none"/></svg>`);
        H(`<div class="r card center h" data-cap="0" data-delay="0.7" data-in="pop" style="left:350px;width:260px;top:40px;height:150px;font-size:36px;gap:14px;border-color:var(--yel)">${icon('shield', 60, 'var(--yel)')}${T('检查', 'Checks')}</div>`);
        H(`<svg class="r" data-cap="0" data-delay="1.0" data-draw="0.6" style="left:620px;top:90px" width="100" height="50"><path d="M5 25 H90 M68 6 L92 25 L68 44" stroke="#8B93A3" stroke-width="6" fill="none"/></svg>`);
        H(`<div class="r card center h" data-cap="0" data-delay="1.2" data-hl="3" style="left:730px;width:230px;top:40px;height:150px;font-size:36px">${T('模型', 'Model')}</div>`);
        const bad = (cap, y, n, z, e, z2, e2, ic) => H(`<div class="r card" data-cap="${cap}" data-shake="1" style="left:0;right:0;top:${y}px;height:180px;border-color:var(--red);display:grid;grid-template-columns:100px 200px 1fr;align-items:center;gap:20px;padding:0 40px">
          ${icon(ic, 76, 'var(--red)')}<span class="mono red" style="font-size:72px;font-weight:800">${n}</span>
          <div><div class="h" style="font-size:38px">${T(z, e)}</div><div class="s" style="margin-top:6px">${T(z2, e2)}</div></div></div>`);
        bad(1, 270, '401', '密钥有问题', 'Problem with the key', '检查密钥有没有填错、过期', 'Is it mistyped or expired?', 'key');
        bad(2, 480, '429', '超过了用量限制', 'Over the rate limit', '通常等一会儿再重试', 'Usually: wait, then retry', 'clock');
        H(`<div class="r center" data-cap="3" data-in="pop" style="left:0;right:0;top:710px;height:90px"><span class="h yel" style="font-size:38px">${T('请求没通过检查，模型没有运行', 'Rejected at the check: the model never ran')}</span></div>`);
      } },

    { title: ['第三步：文字变成数字', 'Step 3: text becomes numbers'],
      cap: [['检查通过了，可模型只会算数字。', 'It passed. But a model can only compute with numbers.'],
            {zh: '所以要先把文字切成小块，叫 token。', en: 'So the text is cut into small pieces called tokens.', say_zh: '所以要先把文字切成小块叫 token。'},
            ['每一块换成一个编号，再交给模型。', 'Each piece becomes an ID number, then goes to the model.']],
      build() {
        const P = LANG === 'zh' ? ['天', '为什么', '是', '蓝', '的', '？'] : ['Why', ' is', ' the', ' sky', ' blue', '?'];
        const ID = [1820, 604, 97, 3315, 42, 30];
        const row = (y, cap, f) => H(`<div class="r" data-cap="${cap}" data-in="drop" style="left:0;right:0;top:${y}px;display:grid;grid-template-columns:repeat(6,1fr);gap:14px">${P.map(f).join('')}</div>`);
        H(`<div class="r card center h" data-cap="0" style="left:100px;right:100px;top:30px;height:140px;font-size:48px">${T('天为什么是蓝的？', 'Why is the sky blue?')}</div>`);
        H(`<div class="r center s" data-cap="1" style="left:0;right:0;top:190px;height:60px;font-size:32px">↓ ${T('切成 token', 'cut into tokens')}</div>`);
        row(265, 1, p => `<div class="card center" style="height:120px;font-size:${T(38, 34)}px;font-weight:800;border-color:var(--blue)">${p}</div>`);
        H(`<div class="r center s" data-cap="2" style="left:0;right:0;top:405px;height:60px;font-size:32px">↓ ${T('换成编号', 'look up the IDs')}</div>`);
        row(480, 2, (p, i) => `<div class="card center mono acc" style="height:120px;font-size:38px;font-weight:800;border-color:var(--acc)">${ID[i]}</div>`);
        H(`<div class="r center" data-cap="2" data-delay="0.9" data-in="pop" style="left:280px;width:400px;top:650px;height:110px;border-radius:22px;background:var(--acc);color:#0E1015;font-size:40px;font-weight:800">${T('交给模型 →', 'To the model →')}</div>`);
        H(`<div class="r s" data-cap="2" data-delay="1.1" style="left:0;right:0;top:785px;text-align:center;font-size:26px">${T('切法和编号是示意，每个模型不一样', 'Split and IDs are illustrative; every model differs')}</div>`);
      } },

    { title: ['第四步：读得快，写得慢', 'Step 4: fast to read, slow to write'],
      cap: [['模型读问题的时候，可以很多块一起算。', 'Reading your question, it can process many tokens at once.'],
            ['写答案就不行，只能一块接一块地写。', "Writing can't work that way. It goes one token at a time."],
            ['因为写下一块，得先看前面写了什么。', 'Each new token depends on the ones already written.'],
            {zh: '所以回答越长，等的时间就越久。', en: 'So the longer the answer, the longer you wait.', say_zh: '所以回答越长等的时间就越久。'}],
      build() {
        const cells = (n, c, w) => Array.from({length: n}, () => `<div style="width:${w}px;height:70px;border-radius:12px;background:${c}"></div>`).join('');
        H(`<div class="r card" data-cap="0" data-in="left" style="left:0;right:0;top:20px;height:230px;padding:26px 34px;border-color:var(--blue)">
          <div class="h" style="font-size:36px">${T('读问题：一起算', 'Reading: all together')}</div>
          <div style="display:flex;gap:14px;margin-top:28px">${cells(8, 'var(--blue)', 96)}</div></div>`);
        H(`<div class="r card" data-cap="1" data-in="left" style="left:0;right:0;top:290px;height:290px;border-color:var(--acc)"><div class="h" style="font-size:36px;padding:26px 34px">${T('写答案：一块接一块', 'Writing: one after another')}</div></div>`);
        const W = LANG === 'zh' ? ['因为', '蓝光', '更容易', '被', '散射'] : ['Because', 'blue', 'light', 'scatters', 'more'];
        W.forEach((w, i) => H(`<div class="r center" data-cap="1" data-delay="${0.6 + i * 0.55}" data-in="pop" style="left:${34 + i * 180}px;top:385px;width:166px;height:84px;border-radius:12px;background:var(--acc);color:#0E1015;font-size:${T(34, 30)}px;font-weight:800">${w}</div>`));
        H(`<svg class="r" data-cap="2" data-draw="1.4" style="left:34px;top:474px" width="900" height="80"><path d="${[0, 1, 2, 3].map(i => `M${83 + i * 180} 6 C${83 + i * 180} 70 ${255 + i * 180} 70 ${255 + i * 180} 10 M${243 + i * 180} 24 L${255 + i * 180} 8 L${267 + i * 180} 24`).join(' ')}" stroke="#FFD166" stroke-width="5" fill="none"/></svg>`);
        H(`<div class="r card center h" data-cap="3" data-in="pop" style="left:0;right:0;top:630px;height:140px;font-size:${T(44, 38)}px;gap:24px;border-color:var(--yel)">${icon('clock', 64, 'var(--yel)')}<span>${T('回答越长 → 等得越久', 'Longer answer → longer wait')}</span></div>`);
      } },

    { title: ['第五步：送回给你', 'Step 5: send it back'],
      cap: [['写好的编号会换回文字，再发给你。', 'The IDs are turned back into text and sent to you.'],
            ['要是全写完才发，用户就只能干等。', 'If it is sent only when finished, users just sit and wait.'],
            ['打开流式输出，就能边写边发。', 'With streaming on, text is sent as it is written.']],
      build() {
        H(`<div class="r center" data-cap="0" style="left:0;right:0;top:20px;height:120px;gap:30px">
          <span class="card mono acc" style="padding:20px 34px;font-size:36px;font-weight:800;border-color:var(--acc)">512 · 2048 · 77</span><span class="h acc" style="font-size:50px">→</span><span class="card h" style="padding:18px 34px;font-size:38px;border-color:var(--acc2)">${T('因为蓝光…', 'Because blue…')}</span></div>`);
        H(`<div class="r s" data-cap="0" data-delay="0.4" style="left:0;right:0;top:142px;text-align:center;font-size:26px">${T('编号是示意', 'IDs are illustrative')}</div>`);
        const panel = (cap, x, c, z, e, inner, z2, e2, dir) => H(`<div class="r card" data-cap="${cap}" data-in="${dir}" style="left:${x}px;width:465px;top:190px;height:500px;padding:30px;border-color:${c}">
          <div class="h" style="font-size:36px;color:${c}">${T(z, e)}</div><div style="margin-top:26px;height:270px">${inner}</div>
          <div style="font-size:${T(32, 29)}px;font-weight:800;text-align:center">${T(z2, e2)}</div></div>`);
        panel(1, 0, 'var(--red)', '全写完再发', 'All at the end', `<div class="center" style="height:100%;flex-direction:column;gap:20px">${icon('clock', 130, 'var(--red)')}<span class="s" style="font-size:32px">${T('屏幕一片空白', 'Blank screen')}</span></div>`, '最后一次性出现', 'Then everything appears', 'left');
        panel(2, 495, 'var(--acc2)', '流式输出', 'Streaming', '', '马上能开始读', 'Start reading early', 'right');
        [['因为蓝光', 'Because blue light'], ['比红光更容易', 'scatters more'], ['被空气散射……', 'than red light…']].forEach(([z, e], i) =>
          H(`<div class="r" data-cap="2" data-delay="${0.5 + i * 0.5}" data-in="left" style="left:530px;top:${290 + i * 78}px;font-size:${T(38, 34)}px;font-weight:800">${T(z, e)}</div>`));
        H(`<div class="r center" data-cap="2" data-delay="2" data-in="pop" style="left:0;right:0;top:720px;height:80px"><span class="chip mono" style="font-size:32px;border-color:var(--acc2)">"stream": <span class="nu">true</span></span></div>`);
      } },

    { title: ['返回的不只是文字', 'You get more than text'],
      cap: [['除了文字，你还会收到两样东西。', 'Besides the text, you get two more things.'],
            ['答案断在半句，就去看停止原因。', 'If the answer is cut off, check the stop reason.'],
            ['读了、写了多少 token，就看用量。', 'To see how many tokens went in and out, check usage.']],
      build() {
        H(`<div class="r card mono" data-cap="0" data-type="1.6" style="left:0;right:0;top:20px;padding:28px 36px;font-size:${T(30, 29)}px;line-height:${T(1.55, 1.7)}">${code(`{
  "content": [{ "type": "text",
    "text": "${T('……因为蓝光更容易', '... because blue light')}" }],
  "stop_reason": "max_tokens",
  "usage": {
    "input_tokens": 15,
    "output_tokens": 1024
  }
}`)}</div>`);
        const row = (cap, y, k, z, e, c) => H(`<div class="r card" data-cap="${cap}" data-in="left" style="left:0;right:0;top:${y}px;height:120px;border-color:${c};display:grid;grid-template-columns:300px 1fr;align-items:center;padding:0 36px">
          <span class="mono" style="font-size:34px;font-weight:800;color:${c}">${k}</span><span style="font-size:${T(34, 30)}px;font-weight:800">${T(z, e)}</span></div>`);
        row(1, 560, 'stop_reason', 'max_tokens = 到输出上限，被截断', 'max_tokens = hit the output limit', 'var(--yel)');
        row(2, 705, 'usage', '读进 15 个，写出 1024 个', '15 tokens in, 1024 tokens out', 'var(--acc2)');
      } },

    { title: ['一张图总结', 'The whole trip in one picture'], camera: false,
      cap: [{zh: '打包、检查、切成 token、生成、送回。', en: 'Pack, check, tokenize, generate, send back.', say_zh: '打包检查，切成 token，生成送回。'},
            ['下次慢了或者报错，就看卡在哪一步。', 'Next time it is slow or fails, find the step it is stuck on.']],
      build() {
        [['打包请求', 'Pack', '模型名 + 问题 + 密钥', 'model + question + key', 'var(--blue)'],
         ['过检查', 'Check', '401 密钥 · 429 限流', '401 key · 429 rate limit', 'var(--red)'],
         ['切成 token', 'Tokenize', '文字 → 编号', 'text → ID numbers', 'var(--yel)'],
         ['生成答案', 'Generate', '一块接一块，越长越慢', 'one by one; longer = slower', 'var(--acc)'],
         ['送回结果', 'Send back', '文字 + 停止原因 + 用量', 'text + stop reason + usage', 'var(--acc2)']]
          .forEach(([z, e, z2, e2, c], i) => H(`<div class="r card" data-cap="0" data-delay="${i * 0.55}" data-in="left" ${i === 1 || i === 3 ? 'data-hl="1"' : ''} style="left:0;right:0;top:${20 + i * 160}px;height:140px;border-color:${c};display:grid;grid-template-columns:70px 270px 1fr;align-items:center;gap:20px;padding:0 34px">
            ${num(i + 1, c)}<span class="h" style="font-size:38px;color:${c}">${T(z, e)}</span><span style="font-size:${T(34, 31)}px;font-weight:800">${T(z2, e2)}</span></div>`));
      } },

    { title: ['下期预告', 'Next episode'],
      cap: [['那写答案的每一步，模型到底在做什么？', 'So what does the model do at each step of writing?'],
            ['下一课，咱们看它怎么预测下一个 token。', 'Next lesson: how it predicts the next token.']],
      build() {
        H(`<div class="r card center" data-cap="0" style="left:40px;right:40px;top:90px;height:220px;gap:20px;font-size:${T(52, 42)}px;font-weight:800"><span>${T('天空是', 'The sky is')}</span><span class="center acc" style="width:170px;height:100px;border:4px dashed var(--acc);border-radius:16px">?</span></div>`);
        H(`<div class="r card" data-cap="1" data-in="pop" style="left:40px;right:40px;top:370px;height:340px;border-color:var(--acc);text-align:center;padding-top:60px">
          <div class="s" style="font-size:34px">${T('第 4 课', 'Lesson 4')}</div>
          <div class="h" style="font-size:${T(58, 50)}px;margin-top:22px;line-height:1.35">${T('大模型只做一件事：<br><span class="acc">预测下一个 token</span>', 'LLMs do one thing:<br><span class="acc">predict the next token</span>')}</div></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [['考考你：想让用户早点看到回答开头，', 'Quick quiz: how do you make a long answer start showing sooner?'],
            {zh: '该打开流式输出，还是调大输出上限？', en: 'A: turn on streaming, or B: raise max_tokens?', say_en: 'A, turn on streaming, or B, raise max tokens?'},
            {zh: '选 A 还是选 B？评论区告诉我。', en: 'A or B? Tell me in the comments.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:40px;height:230px;flex-direction:column;gap:18px;border-color:var(--yel)">
          <div class="s" style="font-size:32px">${T('回答很长，用户盯着空白屏幕', 'Long answer, blank screen')}</div>
          <div class="h" style="font-size:${T(44, 38)}px">${T('怎样让开头早点出现？', 'How do you show the start sooner?')}</div></div>`);
        const opt = (x, l, z, e, k, c, d) => H(`<div class="r card center" data-cap="1" data-delay="${d}" data-hl="2" data-in="pop" style="left:${x}px;width:465px;top:330px;height:230px;flex-direction:column;gap:18px;border-color:${c}">
          <div class="h" style="font-size:${T(40, 34)}px"><span style="color:${c}">${l}</span> · ${T(z, e)}</div><div class="mono" style="font-size:28px">${k}</div></div>`);
        opt(0, 'A', '打开流式输出', 'Turn on streaming', '"stream": true', 'var(--blue)', 0);
        opt(495, 'B', '调大输出上限', 'Raise the limit', '"max_tokens": 4096', 'var(--acc)', 0.9);
        H(`<div class="r h acc" data-cap="2" style="left:0;right:0;top:640px;text-align:center;font-size:50px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};
