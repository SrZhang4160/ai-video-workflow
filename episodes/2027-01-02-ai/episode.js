// 第 6 课 · 为什么模型数不清 strawberry 里有几个 r（分词的坑）
// Token splits from a real run of tiktoken 0.14.0, encoding o200k_base, 2026-12-25:
//   "strawberry" → [302, 1618, 19772] = st | raw | berry        "blueberry" → [18789, 19772] = blue | berry
//   "s t r a w b e r r y" → [82, 260, 428, 261, 286, 287, 319, 428, 428, 342] (10 tokens, one letter each)
//   Splits depend on context: " strawberry" with a leading space is the single token 101830, so the screen says the word is on its own.
// Longer words → lower accuracy: CharBench, arXiv 2508.02591. Spelling is learned implicitly: arXiv 2206.02608.
window.EPISODE = {
  n: 6,
  scenes: [
    { title: ['AI 为什么会数错字母？', 'Why does AI miscount letters?'],
      cap: [{zh: 'strawberry 有 3 个 r，AI 却答成过 2 个。', en: "strawberry has 3 r's, yet AI models have answered 2.", say_zh: '草莓的英文里有三个 R，大模型却答成过两个。', say_en: "Strawberry has three R's, yet A I models have answered two."},
            {zh: '现在很多模型能答对了，可这个坑还在。', en: 'Many models get it right now, but the trap is still there.'},
            {zh: '有个原因，它读到的不是一个个字母。', en: "One reason: it doesn't read individual letters."}],
      build() {
        H(`<div class="r mono center" data-cap="0" style="left:0;right:0;top:50px;height:150px;font-size:118px;font-weight:800">${letters('strawberry')}</div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.6" data-in="left" style="left:0;width:460px;top:250px;height:250px;flex-direction:column;gap:8px;border-color:var(--acc2)">
          <div style="font-size:32px;font-weight:800">${T('实际', 'Actual')}</div><div class="mono ok" style="font-size:120px;font-weight:800;line-height:1.1">3</div></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="1.8" data-in="right" data-shake="1" style="left:500px;width:460px;top:250px;height:250px;flex-direction:column;gap:8px;border-color:var(--red)">
          <div style="font-size:32px;font-weight:800">${T('AI 答成过', 'AI has answered')}</div><div class="mono red" style="font-size:120px;font-weight:800;line-height:1.1">2</div></div>`);
        H(`<div class="r card center" data-cap="1" style="left:0;right:0;top:550px;height:110px"><span style="font-size:34px;font-weight:800">${T('很多新模型能答对，<span class="yel">换个长词还可能错</span>', 'Many newer models pass, <span class="yel">but can still miscount</span>')}</span></div>`);
        H(`<div class="r card center" data-cap="2" data-in="stamp" style="left:0;right:0;top:700px;height:130px;border-color:var(--acc)"><span class="h acc" style="font-size:${LANG === 'zh' ? 48 : 42}px">${T('它读到的不是一个个字母', "It doesn't read letter by letter")}</span></div>`);
      } },

    { title: ['模型读到的是编号', 'Models read numbers'],
      cap: [{zh: '你打的字，要先切成一个个小块。', en: 'The text you type is first cut into small pieces.'},
            {zh: '每块叫一个 token，对应一个编号。', en: 'Each piece is called a token, and each has a number.'},
            {zh: '模型收到的，就是这一串编号。', en: 'The model receives those numbers.'}],
      build() {
        const step = (cap, top, c, l, body, inn) => H(`<div class="r card" data-cap="${cap}" data-in="${inn}" style="left:0;right:0;top:${top}px;height:190px;border-color:${c};display:grid;grid-template-columns:270px 1fr;align-items:center;padding:0 32px">
          <div style="font-size:34px;font-weight:800;color:${c}">${l}</div><div style="display:flex;gap:18px;align-items:center">${body}</div></div>`);
        const p = (t, c) => `<span class="mono" style="border:3px solid ${c};color:${c};border-radius:14px;padding:12px 24px;font-size:38px;font-weight:800">${t}</span>`;
        const arrow = (cap, top) => H(`<svg class="r" data-cap="${cap}" data-draw="0.5" style="left:450px;top:${top}px" width="60" height="64"><path d="M30 4 L30 54 M14 38 L30 56 L46 38" stroke="#FF8A4C" stroke-width="5" fill="none"/></svg>`);
        step(0, 30, 'var(--blue)', T('你打的字', 'Your text'), `<span class="mono" style="font-size:54px;font-weight:800">blueberry</span>`, 'left');
        arrow(1, 232);
        step(1, 306, 'var(--yel)', T('切成 token', 'Tokens'), p('blue', 'var(--yel)') + p('berry', 'var(--yel)'), 'pop');
        arrow(2, 508);
        step(2, 582, 'var(--acc)', T('模型收到', 'Model gets'), p('18789', 'var(--acc)') + p('19772', 'var(--acc)'), 'pop');
        H(`<div class="r" data-cap="2" data-delay="0.8" style="left:0;right:0;top:806px;text-align:center;font-size:26px;color:var(--ink)">${T('分词器：tiktoken · o200k_base，单词单独输入', 'Tokenizer: tiktoken · o200k_base, word on its own')}</div>`);
      } },

    { title: ['真切一遍 strawberry', 'Let\'s really split it'],
      cap: [{zh: '咱们用公开的分词器，真切一遍。', en: "Let's run a public tokenizer and see."},
            {zh: 'strawberry 这个词，被切成了三块。', en: 'strawberry gets cut into three pieces.', say_zh: '草莓这个英文词，被切成了三块。', say_en: 'Strawberry gets cut into three pieces.'},
            {zh: '变成三个编号后，一个字母都看不到。', en: 'Three numbers, no letters in sight.'}],
      build() {
        H(`<div class="r card mono" data-cap="0" data-type="1.4" style="left:0;right:0;top:20px;padding:28px 34px;font-size:30px;line-height:1.75">${code(`import tiktoken
enc = tiktoken.get_encoding("o200k_base")
print(enc.encode("strawberry"))`)}</div>`);
        [['st', '302', 0], ['raw', '1618', 1], ['berry', '19772', 2]].forEach(([t, id, n], i) => {
          H(`<div class="r card center mono" data-cap="1" data-delay="${i * 0.35}" data-in="pop" style="left:${i * 330}px;width:300px;top:280px;height:170px;font-size:68px;font-weight:800;border-color:var(--yel)">${letters(t)}</div>`);
          H(`<div class="r mono center" data-cap="2" style="left:${i * 330}px;width:300px;top:460px;height:60px;font-size:44px;color:var(--acc)">↓</div>`);
          H(`<div class="r card center mono acc" data-cap="2" data-delay="${0.2 + i * 0.25}" data-in="drop" style="left:${i * 330}px;width:300px;top:530px;height:150px;font-size:58px;font-weight:800;border-color:var(--acc)">${id}</div>`);
        });
        H(`<div class="r" data-cap="2" data-delay="1.2" data-in="stamp" style="left:0;right:0;top:740px;text-align:center;font-size:40px;font-weight:800">${T('这三个数里，<span class="red">看不出有几个 r</span>', 'Can you see the <span class="red">r</span>\'s in these numbers?')}</div>`);
      } },

    { title: ['那它怎么数？', 'So how does it count?'],
      cap: [{zh: '那它怎么知道，每块里有几个 r？', en: "So how does it know how many r's are in each piece?", say_zh: '那它怎么知道每块里有几个 R？', say_en: "So how does it know how many R's are in each piece?"},
            {zh: '只能靠训练时学到的拼写，去推测。', en: 'It has to infer that from spelling it picked up in training.'},
            {zh: '推测就可能出错，词越长越容易错。', en: 'Inference can go wrong, and longer words go wrong more often.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="left" style="left:0;width:350px;top:40px;height:260px;flex-direction:column;gap:14px;border-color:var(--acc)">
          <div style="font-size:30px;font-weight:800">${T('它拿到', 'It gets')}</div><div class="mono acc" style="font-size:72px;font-weight:800">19772</div></div>`);
        H(`<svg class="r" data-cap="0" data-delay="0.5" data-draw="0.7" style="left:365px;top:140px" width="230" height="60"><path d="M6 30 L216 30 M194 10 L218 30 L194 50" stroke="#FF8A4C" stroke-width="5" fill="none"/></svg>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.9" data-in="right" style="left:610px;width:350px;top:40px;height:260px;flex-direction:column;gap:14px;border-color:var(--red)">
          <div style="font-size:30px;font-weight:800">${T('里面几个 r？', "How many r's?")}</div><div class="mono red" style="font-size:84px;font-weight:800;line-height:1">?</div></div>`);
        H(`<div class="r card" data-cap="1" style="left:0;right:0;top:350px;height:190px;border-color:var(--blue);padding:28px 36px">
          <div class="blue" style="font-size:34px;font-weight:800">${T('训练时学到的拼写', 'Spelling picked up in training')}</div>
          <div class="mono" style="font-size:38px;font-weight:800;margin-top:22px">19772 <span class="acc">≈</span> b · e · r · r · y</div></div>`);
        H(`<div class="r" data-cap="2" style="left:0;right:0;top:590px;font-size:32px;font-weight:800;text-align:center">${T('词越长，出错越多', 'Longer word, more mistakes')}</div>`);
        [['berry', 'var(--acc2)', 34], ['strawberry', 'var(--yel)', 34], ['extraterrestrial', 'var(--red)', 34]].forEach(([w, c, f], i) =>
          H(`<div class="r card center mono" data-cap="2" data-delay="${0.3 + i * 0.35}" data-in="pop" style="left:${[0, 180, 460][i]}px;width:${[160, 260, 500][i]}px;top:670px;height:120px;font-size:${f}px;font-weight:800;border-color:${c};color:${c}">${w}</div>`));
        H(`<div class="r" data-cap="2" data-delay="1.3" style="left:0;right:0;top:806px;text-align:center;font-size:24px;color:var(--ink)">${T('示意，非实测', 'Illustration, not measured')}</div>`);
      } },

    { title: ['先把字母拆开呢？', 'What if it spells first?'],
      cap: [{zh: '那让它先把字母，一个个拆开呢？', en: 'What if we ask it to spell the word out first?'},
            {zh: '拆开以后，每个字母自成一块。', en: 'Once spelled out, every letter becomes its own token.'},
            {zh: '这下看得见了，可还得靠它自己数。', en: 'Now it can see them, but it still has to count by itself.'},
            {zh: '字母一多，照样可能数漏。', en: 'With many letters, it can still slip.'}],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;right:0;top:30px;height:150px;border-color:var(--blue);padding:24px 34px">
          <div class="blue" style="font-size:28px;font-weight:800">${T('你对模型说', 'You tell the model')}</div><div style="font-size:34px;font-weight:800;margin-top:12px">${T('先把每个字母用空格隔开，再数', 'Put a space between letters, then count')}</div></div>`);
        [...'strawberry'].forEach((l, i) => H(`<div class="r card center mono" data-cap="1" data-delay="${i * 0.12}" data-in="pop" style="left:${i * 97}px;width:86px;top:240px;height:130px;font-size:54px;font-weight:800;border-color:${l === 'r' ? 'var(--acc)' : '#4A5160'};color:${l === 'r' ? 'var(--acc)' : 'var(--ink)'}">${l}</div>`));
        H(`<div class="r" data-cap="1" data-delay="1.3" style="left:0;right:0;top:400px;text-align:center;font-size:32px;font-weight:800">${T('3 个 token → <span class="ok">10 个 token</span>', '3 tokens → <span class="ok">10 tokens</span>')}</div>`);
        H(`<div class="r card center" data-cap="2" data-in="left" style="left:0;width:465px;top:500px;height:270px;flex-direction:column;gap:18px;border-color:var(--acc2)">${icon('check', 84, 'var(--acc2)')}<div style="font-size:36px;font-weight:800">${T('看得见字母了', 'Letters are visible')}</div></div>`);
        H(`<div class="r card center" data-cap="3" data-in="right" style="left:495px;width:465px;top:500px;height:270px;flex-direction:column;gap:18px;border-color:var(--red)">${icon('cross', 84, 'var(--red)')}<div style="font-size:${LANG === 'zh' ? 36 : 32}px;font-weight:800">${T('数得准？不保证', 'Exact count? No promise')}</div></div>`);
      } },

    { title: ['最稳的办法：让代码数', 'The reliable fix: code'],
      cap: [{zh: '所以最稳的办法，是让它写代码。', en: 'So the reliable fix is to have it write code.'},
            {zh: '代码处理的是字符，会逐个去比对。', en: 'Code works on characters and checks them one by one.'},
            {zh: '一行 count 跑完，答案就是 3。', en: 'One line of count gives the answer: 3.', say_zh: '一行代码跑完，答案就是三个。', say_en: 'One line of count gives the answer, three.'}],
      build() {
        H(`<div class="r card mono" data-cap="0" data-type="1.2" style="left:0;right:0;top:30px;padding:34px 40px;font-size:42px;line-height:1.8;border-color:var(--blue)">${code(`word = "strawberry"
print(word.count("r"))`)}</div>`);
        [...'strawberry'].forEach((l, i) => H(`<div class="r card center mono" data-cap="1" data-delay="${i * 0.14}" data-in="drop" style="left:${i * 97}px;width:86px;top:300px;height:120px;font-size:52px;font-weight:800;border-color:${l === 'r' ? 'var(--acc2)' : '#4A5160'};color:${l === 'r' ? 'var(--acc2)' : 'var(--ink)'}">${l}</div>`));
        [[2, 1], [7, 2], [8, 3]].forEach(([i, n]) => H(`<div class="r center mono ok" data-cap="1" data-delay="${0.5 + i * 0.14}" data-in="pop" style="left:${i * 97}px;width:86px;top:430px;height:60px;font-size:40px;font-weight:800">${n}</div>`));
        H(`<div class="r card" data-cap="2" data-in="pop" style="left:0;right:0;top:540px;height:270px;border-color:var(--acc2);display:flex;align-items:center;justify-content:center;gap:50px">
          <span class="mono" style="font-size:38px;font-weight:800">${T('运行结果', 'Output')}</span><span class="mono ok" style="font-size:170px;font-weight:800;line-height:1">3</span></div>`);
      } },

    { title: ['还有哪些活会踩坑', 'Where else it bites'],
      cap: [{zh: '踩这个坑的，还有别的活。', en: 'Other jobs fall into the same trap.'},
            {zh: '比如倒着拼单词，限定字数写文案，', say_zh: '比如倒着拼单词、限定字数写文案，', en: 'Spelling a word backwards, or writing to a length limit:'},
            {zh: '都要看清字符，也都该交给代码。', en: 'both depend on characters, so leave both to code.'}],
      build() {
        H(`<div class="r card center" data-cap="0" style="left:0;right:0;top:30px;height:120px;border-color:var(--red)"><span class="red" style="font-size:38px;font-weight:800">${T('要精确到字符的活，容易出错', 'Exact, character-level jobs are risky')}</span></div>`);
        const row = (top, d, z, e, ex, chk, d2, lab) => {
          H(`<div class="r card" data-cap="1" data-delay="${d}" data-in="left" style="left:0;width:440px;top:${top}px;height:260px;padding:34px 30px;border-color:var(--yel)">
            <div class="yel" style="font-size:36px;font-weight:800">${T(z, e)}</div><div style="font-size:29px;font-weight:500;margin-top:28px;line-height:1.45">${ex}</div></div>`);
          H(`<div class="r card center" data-cap="2" data-delay="${d2}" data-in="right" style="left:470px;right:0;top:${top}px;height:260px;flex-direction:column;gap:26px;border-color:var(--acc2)">
            <div class="ok" style="font-size:32px;font-weight:800">${lab}</div><div class="mono" style="font-variant-ligatures:none;font-size:36px;font-weight:800">${chk}</div></div>`);
        };
        row(190, 0, '倒着拼单词', 'Spell backwards', 'strawberry<br>→ yrrebwarts', 'word[::-1]', 0, T('用代码倒序', 'Reverse with code'));
        row(490, 1.2, '限定字数', 'Length limit', T('标题不超过 20 个字', 'A title of at most 20 characters'), 'len(title) &lt;= 20', 0.6, T('用代码检查', 'Check with code'));
      } },

    { title: ['一张图记住', 'Remember it in one picture'], camera: false,
      cap: [{zh: '总结一下，模型读的是一串编号。', en: 'To recap, what a model reads is a list of numbers.'},
            {zh: '理解意思的活，交给模型。', en: 'Work that needs meaning goes to the model.'},
            {zh: '要精确计数的活，让它写代码算。', en: 'Work that needs an exact count goes to code it writes.'}],
      build() {
        H(`<div class="r card center mono" data-cap="0" style="left:0;right:0;top:30px;height:170px;gap:26px;border-color:var(--acc);font-size:38px;font-weight:800">
          <span>strawberry</span><span class="acc">→</span><span class="yel">st|raw|berry</span><span class="acc">→</span><span class="acc" style="font-size:32px">302 1618<br>19772</span></div>`);
        const col = (cap, x, c, h, sub, items) => H(`<div class="r card" data-cap="${cap}" data-in="${x ? 'right' : 'left'}" style="left:${x}px;width:465px;top:240px;height:510px;padding:36px 34px;border-color:${c}">
          <div style="font-size:42px;font-weight:800;color:${c}">${h}</div><div style="font-size:28px;font-weight:500;margin-top:8px">${sub}</div>
          ${items.map(t => `<div style="font-size:34px;font-weight:800;margin-top:38px">· ${t}</div>`).join('')}</div>`);
        col(1, 0, 'var(--blue)', T('交给模型', 'Model'), T('要理解意思', 'needs meaning'), [T('总结', 'Summarize'), T('改写', 'Rewrite'), T('翻译', 'Translate')]);
        col(2, 495, 'var(--acc2)', T('交给代码', 'Code'), T('要精确到字符', 'needs exact characters'), [T('数有几个字母', 'Count letters'), T('倒序', 'Reverse'), T('查长度', 'Check length')]);
      } },

    { title: ['下期预告', 'Next episode'],
      cap: [{zh: '那这些编号，怎么连成一句话的意思？', en: 'So how do these numbers come together as meaning?'},
            {zh: '下一期，咱们聊聊注意力机制。', en: "Next time, let's talk about attention."}],
      build() {
        [['302', 0], ['1618', 1], ['19772', 2]].forEach(([t, i]) => H(`<div class="r card center mono acc" data-cap="0" data-delay="${i * 0.25}" data-in="pop" style="left:${90 + i * 270}px;width:240px;top:60px;height:130px;font-size:50px;font-weight:800;border-color:var(--acc)">${t}</div>`));
        H(`<svg class="r" data-cap="0" data-delay="0.9" data-draw="0.9" style="left:0;top:200px" width="960" height="120"><path d="M210 6 C300 100 390 100 480 6 M480 6 C570 100 660 100 750 6 M210 6 C360 150 600 150 750 6" stroke="#6EA8FF" stroke-width="5" fill="none"/></svg>`);
        H(`<div class="r card" data-cap="1" data-in="pop" style="left:80px;right:80px;top:370px;height:380px;border-color:var(--acc);text-align:center;padding-top:60px">
          <div style="font-size:34px;font-weight:500">${T('第 7 课', 'Lesson 7')}</div><div class="h" style="font-size:80px;margin-top:24px">${T('注意力机制', 'Attention')}</div>
          <div class="acc" style="font-size:34px;font-weight:800;margin-top:30px">${T('一分钟的直觉版', 'The one-minute intuition')}</div></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你，blueberry 切成了两块。', en: 'Quick quiz: blueberry is cut into two tokens.', say_zh: '考考你，蓝莓的英文，切成了两块。', say_en: 'Quick quiz. Blueberry is cut into two tokens.'},
            {zh: '模型收到的，是 9 个字母还是 2 个编号？', en: 'Does the model get 9 letters or 2 numbers?', say_zh: '模型收到的是九个字母，还是两个编号？', say_en: 'Does the model get nine letters, or two numbers?'},
            {zh: '选 A 还是选 B？评论区告诉我。', en: 'A or B? Tell me in the comments.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:40px;height:280px;flex-direction:column;gap:30px;border-color:var(--yel)">
          <div class="mono" style="font-size:66px;font-weight:800">blueberry</div>
          <div class="mono yel" style="font-size:46px;font-weight:800">blue <span class="acc">|</span> berry</div></div>`);
        H(`<div class="r card center" data-cap="1" data-in="left" style="left:0;width:460px;top:380px;height:200px;border-color:var(--blue);font-size:44px;font-weight:800">A · ${T('9 个字母', '9 letters')}</div>`);
        H(`<div class="r card center" data-cap="1" data-delay="0.9" data-in="right" style="left:500px;width:460px;top:380px;height:200px;border-color:var(--acc);font-size:44px;font-weight:800">B · ${T('2 个编号', '2 numbers')}</div>`);
        H(`<div class="r h acc" data-cap="2" style="left:0;right:0;top:670px;text-align:center;font-size:52px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// a word with every r in the accent colour
function letters(w) { return [...w].map(l => l === 'r' ? '<span class="acc">r</span>' : l).join(''); }
