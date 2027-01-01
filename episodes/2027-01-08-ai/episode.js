// AI 工程师系统课 第 12 课 · 多模态：模型怎么“看”图片
// Facts: patches + position embeddings = ViT (arXiv 2010.11929); encoder output projected to the size of word embeddings and fed to the
// LLM with the text tokens = LLaVA (arXiv 2304.08485). Described as the common approach, not the only one.
// Numbers (28×28 px patch, ceil(w/28)·ceil(h/28), 3840×2160 → 1456×819 = 1560 tokens) = Claude vision docs, standard tier, read 2027-01-01.
// The order number, the wrong answer and the vectors are made up and labelled 示例 / 示意.
window.EPISODE = {
  n: 12,
  scenes: [
    { title: ['截图里的小字，AI 为啥看错', 'Why AI misreads small text'],
      cap: [{zh: '把大截图丢给 AI，小字很容易看错。', en: 'Give AI a big screenshot, and it can easily misread small text.', say_zh: '把大截图丢给 A I，小字很容易看错。'},
            ['先把小字那块裁出来，它更容易看对。', 'Crop to the small text first, and it is more likely to be right.'],
            ['为什么呢？这得看模型是怎么看图的。', 'Why? It comes down to how a model sees an image.']],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;width:560px;top:20px;height:370px;padding:0;overflow:hidden;border-width:3px">${page()}</div>`);
        answer(20, 370, 0, '8086', false);
        H(`<div class="r card center" data-cap="1" data-in="zoom" style="left:0;width:560px;top:430px;height:230px;border-color:var(--acc2);border-width:4px;gap:20px"><span class="h" style="font-size:${T(44, 38)}px">${T('订单号', 'Order')}</span><span class="mono" style="font-size:88px;font-weight:800">8036</span></div>`);
        answer(430, 230, 1, '8036', true);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:700px;height:110px;border-color:var(--acc);border-width:3px"><span class="h acc" style="font-size:${T(46, 42)}px">${T('模型到底怎么“看”图？', 'How does a model "see"?')}</span></div>`);
        foot(830, 0, ['订单号和回答均为示例', 'Order number and answers are made-up examples']);
      } },

    { title: ['图片也要先变成 token', 'Images become tokens too'],
      cap: [['语言模型处理的，是一个个 token。', 'A language model works on tokens.'],
            ['所以图片也得先变成 token。', 'So an image has to become tokens first.'],
            {zh: '常见的做法分三步，先从切块开始。', en: 'The common way takes three steps, starting with cutting it up.', say_zh: '常见的做法分三步先从切块开始。'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" data-hl="1" style="left:600px;width:360px;top:130px;height:250px;border-color:var(--acc);border-width:4px"><span class="h acc" style="font-size:${T(48, 42)}px;text-align:center">${T('语言模型', 'Language<br>model')}</span></div>`);
        ['var(--yel)', 'var(--yel)', 'var(--yel)'].forEach((c, i) => H(`<div class="r card center mono" data-cap="0" data-delay="${0.3 + i * 0.2}" data-in="left" style="left:${i * 165}px;width:150px;top:40px;height:90px;border-color:${c};border-width:3px;font-size:34px;font-weight:800;color:${c}">token</div>`));
        H(arrow('M 500 85 C 560 85 540 190 588 200', 'var(--yel)', 0, 0.8));
        H(`<div class="r card" data-cap="1" data-in="left" style="left:0;width:330px;top:230px;height:330px;padding:0;overflow:hidden;border-color:var(--blue);border-width:3px">${pic(326)}</div>`);
        H(arrow('M 345 395 C 470 395 500 320 588 310', 'var(--blue)', 1, 0.4));
        H(`<div class="r h red" data-cap="1" data-delay="0.9" data-in="stamp" style="left:425px;top:400px;font-size:80px">?</div>`);
        [['切块', 'Cut'], ['变成数字', 'Encode'], ['和文字排一起', 'Join the text']].forEach(([z, e], i) => H(`<div class="r card center" data-cap="2" data-delay="${i * 0.3}" data-in="pop" style="left:${i * 325}px;width:310px;top:640px;height:150px;gap:14px;border-color:${i ? '#4A5160' : 'var(--acc)'};border-width:3px">${num(i + 1, i ? 'var(--ink)' : 'var(--acc)')}<span class="h" style="font-size:${T(34, 32)}px;white-space:nowrap">${T(z, e)}</span></div>`));
      } },

    { title: ['第一步：切成小方块', 'Step 1: cut it into patches'],
      cap: [['第一步，把图片切成整齐的小方块。', 'Step one: cut the image into a grid of small squares.'],
            {zh: '比如有的模型，一块边长 28 像素。', en: 'In some models, each square is 28 pixels wide.', say_zh: '比如有的模型，一块边长二十八像素。', say_en: 'In some models, each square is twenty-eight pixels wide.'},
            {zh: '边长 1000 像素的图，要切 1296 块。', en: 'An image 1000 pixels on each side becomes 1,296 squares.', say_zh: '边长一千像素的图，要切一千二百九十六块。', say_en: 'An image one thousand pixels on each side becomes one thousand two hundred ninety-six squares.'}],
      build() {
        H(`<div class="r" data-cap="0" style="left:0;top:30px;width:576px;height:576px;overflow:hidden;border-radius:6px">${pic(576)}</div>`);
        let g = ''; for (let i = 0; i <= 36; i++) g += `M ${i * 16} 0 V 576 M 0 ${i * 16} H 576 `;
        H(`<svg class="r" data-cap="0" data-delay="0.5" data-in="fade" style="left:0;top:30px" width="576" height="576"><path d="${g}" stroke="#0E1015" stroke-width="2" fill="none"/></svg>`);
        H(`<div class="r center" data-cap="2" data-in="pop" style="left:0;width:576px;top:520px;height:70px"><span class="mono" style="font-size:40px;font-weight:800;color:var(--ink);background:#0E1015;border:3px solid var(--acc);border-radius:14px;padding:4px 22px">1000 × 1000</span></div>`);
        H(`<div class="r card center" data-cap="1" data-in="pop" style="left:620px;width:340px;top:30px;height:260px;flex-direction:column;border-color:var(--yel);border-width:3px"><div style="width:96px;height:96px;background:var(--blue);border:4px solid var(--yel)"></div><div class="mono yel" style="font-size:46px;font-weight:800;margin-top:16px">28 × 28</div><div style="font-size:28px;font-weight:800">${T('像素 = 一块', 'pixels = 1 patch')}</div></div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:620px;width:340px;top:320px;height:286px;flex-direction:column;border-color:var(--acc);border-width:3px"><div style="font-size:30px;font-weight:800">1000 ÷ 28 ≈ 35.7</div><div style="font-size:30px;font-weight:800;margin-top:12px">${T('不足一块也算一块', 'round up')}</div><div class="h acc" style="font-size:56px;margin-top:16px">→ 36</div></div>`);
        H(`<div class="r card center mono" data-cap="2" data-delay="0.7" data-in="stamp" style="left:0;right:0;top:645px;height:140px;border-color:var(--acc);border-width:4px;font-size:54px;font-weight:800">36 × 36 =&nbsp;<span class="acc">1296</span>&nbsp;<span class="h" style="font-size:40px">${T('块', 'patches')}</span></div>`);
        foot(810, 1, ['以一种模型的官方规则为例，各家块大小不同', "One model's documented rule; patch size varies by model"]);
      } },

    { title: ['第二步：每块变成数字', 'Step 2: patches to numbers'],
      cap: [['第二步，由视觉编码器来读这些小块。', 'Step two: a vision encoder reads these patches.'],
            ['它是专门看图的网络，把每块变成数字。', 'It is a network for images that turns each patch into numbers.'],
            ['位置也会算进去，它就知道谁挨着谁。', 'Position is included, so it knows which patches are neighbors.'],
            ['再换算一下，就能和文字 token 放一起。', 'One more conversion, and they can sit next to text tokens.']],
      build() {
        H(`<div class="r" data-cap="0" data-in="left" style="left:0;top:40px;width:252px;height:252px;overflow:hidden">${pic(252)}<svg style="position:absolute;left:0;top:0" width="252" height="252"><path d="M63 0V252M126 0V252M189 0V252M0 63H252M0 126H252M0 189H252" stroke="#0E1015" stroke-width="5"/><rect x="126" y="126" width="63" height="63" fill="none" stroke="#FFD84D" stroke-width="7"/></svg></div>`);
        H(arrow('M 270 166 H 345', 'var(--ink)', 0, 0.5));
        H(`<div class="r card center" data-cap="0" data-delay="0.6" data-in="pop" data-hl="1" style="left:360px;width:270px;top:66px;height:200px;border-color:var(--blue);border-width:4px"><span class="h blue" style="font-size:${T(42, 38)}px;text-align:center;line-height:1.3">${T('视觉<br>编码器', 'Vision<br>encoder')}</span></div>`);
        H(arrow('M 645 166 H 715', 'var(--ink)', 1, 0.3));
        H(`<div class="r card mono" data-cap="1" data-delay="0.6" data-type="0.9" style="left:730px;width:230px;top:30px;height:272px;padding:18px 0;border-color:var(--yel);border-width:3px;text-align:center;font-size:36px;font-weight:800;line-height:1.55;color:var(--yel)"><div>0.12</div><div>-0.83</div><div>0.47</div><div>…</div></div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:345px;height:120px;gap:24px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(38, 32)}px">${T('这一块的位置', 'Where this patch is')}</span><span class="h" style="font-size:${T(38, 32)}px">${T('第 3 行，第 3 列', 'row 3, column 3')}</span></div>`);
        [['图像 token', 'Image token', 'var(--blue)', 0], ['文字 token', 'Text token', 'var(--yel)', 0.5]].forEach(([z, e, c, d], i) => {
          let cells = ''; for (let k = 0; k < 10; k++) cells += `<div style="width:52px;height:60px;background:${c};opacity:${[1, .45, .8, .3, .65, .9, .4, .7, .55, .85][(k + i * 3) % 10]};border-radius:6px"></div>`;
          H(`<div class="r" data-cap="3" data-delay="${d}" data-in="left" style="left:0;right:0;top:${520 + i * 105}px;height:80px;display:flex;align-items:center;gap:10px"><div class="h" style="width:290px;font-size:${T(38, 34)}px;color:${c}">${T(z, e)}</div>${cells}</div>`);
        });
        H(`<div class="r" data-cap="3" data-delay="0.9" style="left:0;right:0;top:735px;text-align:center;font-size:${T(34, 30)}px;font-weight:800">${T('长度一样，语言模型就能一起处理', 'Same length, so the language model can handle both')}</div>`);
        foot(810, 1, ['数字和格子为示意', 'Numbers and cells are illustrative']);
      } },

    { title: ['第三步：和文字一起读', 'Step 3: read it with the text'],
      cap: [{zh: '第三步，图和你的问题排成一队送进去。', en: 'Step three: the image and your question go in as one sequence.', say_zh: '第三步，图片和你的问题排成一队送进去。'},
            ['语言模型会把这一整队，放在一起看。', 'The language model looks at the whole sequence together.'],
            ['然后一个接一个地，写出回答的 token。', 'Then it writes the answer, one token after another.']],
      build() {
        for (let i = 0; i < 5; i++) H(`<div class="r card center" data-cap="0" data-delay="${i * 0.1}" data-in="left" style="left:${i * 95}px;width:85px;top:80px;height:110px;border-color:var(--blue);border-width:3px;overflow:hidden"><span class="h blue" style="font-size:${T(38, 28)}px">${i === 4 ? '…' : T('图', 'img')}</span></div>`);
        [['订单号', 'Order'], ['是', 'number'], ['多少？', '?']].forEach(([z, e], i) => H(`<div class="r card center" data-cap="0" data-delay="${0.7 + i * 0.15}" data-in="right" style="left:${490 + i * 160}px;width:150px;top:80px;height:110px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(38, 32)}px">${T(z, e)}</span></div>`));
        H(`<div class="r h blue" data-cap="0" data-delay="0.4" style="left:0;width:465px;top:20px;text-align:center;font-size:32px">${T('图像 token', 'Image tokens')}</div>`);
        H(`<div class="r h yel" data-cap="0" data-delay="1.0" style="left:490px;width:470px;top:20px;text-align:center;font-size:32px">${T('你的问题', 'Your question')}</div>`);
        H(arrow('M 235 205 C 235 290 400 270 440 340', 'var(--blue)', 1, 0));
        H(arrow('M 725 205 C 725 290 560 270 520 340', 'var(--yel)', 1, 0.2));
        H(`<div class="r card center" data-cap="1" data-delay="0.4" data-in="pop" style="left:180px;width:600px;top:360px;height:150px;border-color:var(--acc);border-width:4px"><span class="h acc" style="font-size:54px">${T('语言模型', 'Language model')}</span></div>`);
        H(arrow('M 480 525 V 600', 'var(--acc2)', 2, 0));
        ['80', '36'].forEach((t, i) => H(`<div class="r card center mono" data-cap="2" data-delay="${0.5 + i * 0.6}" data-in="pop" style="left:${300 + i * 185}px;width:170px;top:620px;height:130px;border-color:var(--acc2);border-width:4px;font-size:64px;font-weight:800;color:var(--acc2)">${t}</div>`));
        foot(790, 2, ['token 的切法和数量为示意', 'Token splits and counts are illustrative']);
      } },

    { title: ['小字为什么会看错', 'Why small text goes wrong'],
      cap: [['小字会看错，常常是因为图太大。', 'Small text is often misread because the image is too big.'],
            ['超过模型的上限，图往往先缩小再切。', "Past the model's limit, it is usually shrunk first, then cut."],
            {zh: '一缩小，小字的笔画就挤在了一起。', en: 'Once shrunk, the strokes of small text run together.', say_zh: '这么一缩小，小字的笔画就挤在了一起。'},
            ['模型拿到的字已经糊了，自然容易认错。', 'The text reaches the model blurred, so mistakes come easily.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;width:520px;top:20px;height:292px;flex-direction:column;border-color:var(--blue);border-width:3px"><span class="h" style="font-size:${T(38, 34)}px">${T('原来的截图', 'Original screenshot')}</span><span class="mono blue" style="font-size:54px;font-weight:800;margin-top:20px">3840×2160</span></div>`);
        H(arrow('M 535 166 H 605', 'var(--ink)', 1, 0));
        H(`<div class="r card center" data-cap="1" data-delay="0.4" data-in="zoom" style="left:620px;width:340px;top:70px;height:192px;flex-direction:column;border-color:var(--acc);border-width:3px"><span class="h" style="font-size:${T(36, 32)}px">${T('缩小之后', 'After shrinking')}</span><span class="mono acc" style="font-size:44px;font-weight:800;margin-top:12px">1456×819</span></div>`);
        [[0, 24, 2, 0, 'var(--blue)', '字高 24 像素', 'Text 24 px tall'], [490, 9, 2, 0.5, 'var(--acc)', '只剩约 9 像素', 'Now about 9 px']].forEach(([x, h, c, d, col, z, e]) =>
          H(`<div class="r card" data-cap="${c}" data-delay="${d}" data-in="pop" ${x ? 'data-hl="3"' : ''} style="left:${x}px;width:470px;top:360px;height:310px;border-color:${col};border-width:3px;text-align:center;padding-top:22px"><img src="${lowres('8036', h)}" style="width:400px;height:190px;image-rendering:pixelated;display:block;margin:0 auto"><div class="h" style="font-size:${T(36, 32)}px;color:${col};margin-top:14px">${T(z, e)}</div></div>`));
        H(`<div class="r card center" data-cap="3" data-in="stamp" style="left:160px;right:160px;top:700px;height:95px;border-color:var(--red);border-width:3px;background:#0E1015"><span class="h red" style="font-size:${T(40, 34)}px">${T('8036 容易认成 8086', '8036 can look like 8086')}</span></div>`);
        foot(820, 1, ['按一种模型的标准分辨率档计算，新模型上限更高；字样为示意', "One model's standard tier; newer models allow more; text illustrative"]);
      } },

    { title: ['要看小字，就先裁再发', 'For small text, crop first'],
      cap: [{zh: '所以想让它看小字，就先裁剪再发送。', en: 'So if the small text matters, crop before you send.', say_zh: '所以想让它看小字就先裁剪再发送。'},
            ['图小了就不用再缩，笔画也保住了。', 'A small image is not shrunk, so the strokes survive.'],
            ['切的块也更少，还能省 token。', 'It also makes fewer patches, which saves tokens.']],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;width:500px;top:20px;height:330px;padding:0;overflow:hidden;border-width:3px">${page(500)}</div>`);
        H(`<div class="r" data-cap="0" data-delay="0.6" data-in="zoom" style="left:16px;width:280px;top:262px;height:72px;border:5px dashed var(--acc2);border-radius:10px"></div>`);
        H(arrow('M 515 185 H 575', 'var(--acc2)', 1, 0));
        H(`<div class="r card" data-cap="1" data-delay="0.3" data-in="pop" style="left:590px;width:370px;top:60px;height:250px;border-color:var(--acc2);border-width:4px;text-align:center;padding-top:22px"><img src="${lowres('8036', 24)}" style="width:310px;height:147px;image-rendering:pixelated;display:block;margin:0 auto"><div class="h ok" style="font-size:${T(34, 30)}px;margin-top:10px">${T('还是 24 像素高', 'Still 24 px tall')}</div></div>`);
        [['整张图', 'Whole image', '52 × 30', 1560, 560, 'var(--acc)'], ['裁出 560×280', 'Crop, 560×280', '20 × 10', 200, 72, 'var(--acc2)']].forEach(([z, e, m, v, w, c], i) => {
          const y = 420 + i * 175;
          H(`<div class="r" data-cap="2" data-delay="${i * 0.5}" style="left:0;right:0;top:${y}px;display:flex;justify-content:space-between;align-items:baseline"><span class="h" style="font-size:${T(36, 34)}px">${T(z, e)}</span><span class="mono" style="font-size:32px;font-weight:800">${m} ${T('块', 'patches')}</span></div>`);
          H(`<div class="r" data-cap="2" data-delay="${0.2 + i * 0.5}" data-in="left" style="left:0;width:${w}px;top:${y + 62}px;height:76px;border-radius:12px;background:${c}"></div>`);
          H(`<div class="r mono" data-cap="2" data-delay="${0.3 + i * 0.5}" data-count="0.8" style="left:${w + 22}px;top:${y + 68}px;font-size:46px;font-weight:800;color:${c};white-space:nowrap">${v} ${T('token', 'tokens')}</div>`);
        });
        foot(800, 2, ['按标准分辨率档计算，整张图按缩小后算', 'Standard tier; whole image counted after shrinking']);
      } },

    { title: ['一张图记住模型怎么看图', 'How a model sees: recap'],
      cap: [{zh: '所以模型看图，就分三步。', en: 'So for a model, seeing an image is three steps in a row.', say_zh: '所以模型看图就分三步。'},
            {zh: '先切成小块，再变成数字，和文字一起读。', en: 'Cut it into patches, turn them into numbers, read with the text.', say_zh: '先切成小块、再变成数字，和文字一起读。'},
            {zh: '要看小字，就先裁出来再发。', en: 'To get small text read, crop it out before you send.', say_zh: '要看小字就先裁出来再发。'}],
      build() {
        [['切成小块', 'Cut', '一块对应一个图像 token', 'one patch, one image token', 'var(--yel)'], ['变成数字', 'Encode', '视觉编码器，带上位置', 'vision encoder, with position', 'var(--blue)'], ['一起读', 'Read', '图像和文字排成一队', 'image and text in one sequence', 'var(--acc)']].forEach(([z, e, dz, de, c], i) =>
          H(`<div class="r card" data-cap="0" data-delay="${i * 0.3}" style="left:0;right:0;top:${20 + i * 205}px;height:165px;display:grid;grid-template-columns:70px 250px 1fr;align-items:center;gap:20px;padding:0 32px;border-color:${c};border-width:3px">${num(i + 1, c)}<div class="h" style="font-size:46px;color:${c}">${T(z, e)}</div><div style="font-size:${T(34, 30)}px;font-weight:800">${T(dz, de)}</div></div>`));
        // one glowing frame per card, timed to the three phrases of page 2 (data-hl would pulse all three at once)
        ['var(--yel)', 'var(--blue)', 'var(--acc)'].forEach((c, i) => H(`<div class="r" data-cap="1" data-delay="${i * T(1.0, 1.3)}" data-in="zoom" style="left:0;right:0;top:${20 + i * 205}px;height:165px;box-sizing:border-box;border:8px solid ${c};border-radius:24px;box-shadow:0 0 26px ${c}"></div>`));
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:645px;height:130px;background:#0E1015;border-color:var(--acc2);border-width:4px"><span class="h ok" style="font-size:${T(44, 36)}px">${T('要看小字：先裁剪，再发送', 'Small text: crop first, then send')}</span></div>`);
        foot(805, 0, ['这是常见做法，不是唯一做法；有的模型会合并几块', 'A common design, not the only one; some models merge patches']);
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [['下一课，我们聊聊消息的格式。', 'Next lesson: message format.']],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:560px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:60px">
          <div style="font-size:34px;font-weight:800">${T('第 13 课', 'Lesson 13')}</div>
          <div class="h" style="font-size:${T(84, 68)}px;margin-top:24px">${T('消息格式', 'Message format')}</div></div>`);
        [['system', 'var(--blue)'], ['user', 'var(--yel)'], ['assistant', 'var(--acc2)']].forEach(([t, c], i) => H(`<div class="r card center mono" data-cap="0" data-delay="${0.6 + i * 0.5}" data-in="left" style="left:${85 + i * 270}px;width:250px;top:430px;height:140px;border-color:${c};border-width:3px;font-size:36px;font-weight:800;color:${c}">${t}</div>`));
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你，模型按 28 像素见方来切块。', en: 'Quick quiz: a model cuts images into 28 by 28 pixel patches.', say_zh: '考考你模型按二十八像素见方来切块。', say_en: 'Quick quiz: a model cuts images into twenty-eight by twenty-eight pixel patches.'},
            {zh: '一张正方形的图，边长 280 像素，', en: 'You send a square image, 280 pixels on each side.', say_zh: '一张正方形的图，边长二百八十像素，', say_en: 'You send a square image, two hundred eighty pixels on each side.'},
            {zh: '一共 10 块，还是 100 块？评论区告诉我。', en: 'Is that 10 patches or 100 in total? Tell me in the comments.', say_zh: '一共十块，还是一百块？评论区告诉我。', say_en: 'Is that ten patches or one hundred in total? Tell me in the comments.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;width:400px;top:40px;height:330px;flex-direction:column;border-color:var(--yel);border-width:3px"><div style="width:60px;height:60px;background:var(--yel)"></div><div class="h" style="font-size:36px;margin-top:26px">${T('一块', 'One patch')}</div><div class="mono yel" style="font-size:50px;font-weight:800;margin-top:10px">28 × 28</div></div>`);
        H(`<div class="r card center" data-cap="1" data-in="right" data-hl="2" style="left:440px;width:520px;top:40px;height:330px;flex-direction:column;border-color:var(--blue);border-width:3px"><div style="width:150px;height:150px;overflow:hidden">${pic(150)}</div><div class="h" style="font-size:36px;margin-top:16px">${T('整张图', 'Whole image')}</div><div class="mono blue" style="font-size:50px;font-weight:800;margin-top:4px">280 × 280</div></div>`);
        [['A', '10', 'var(--blue)'], ['B', '100', 'var(--acc)']].forEach(([k, v, c], i) => H(`<div class="r card center h" data-cap="2" data-delay="${0.2 + i * 0.2}" style="left:${40 + i * 460}px;width:420px;top:440px;height:150px;font-size:56px;border-color:${c};border-width:3px">${k} · ${v} ${T('块', '')}</div>`));
        H(`<div class="r h acc" data-cap="2" data-delay="0.8" style="left:0;right:0;top:670px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// simple drawn photo (sky, sun, hills, house), always square
function pic(s) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="display:block"><rect width="100" height="100" fill="#6EA8FF"/><circle cx="78" cy="22" r="11" fill="#FFD84D"/><path d="M0 62L28 34L52 60L70 44L100 70V100H0Z" fill="#3E7D5E"/><path d="M0 78Q50 66 100 80V100H0Z" fill="#7CC47F"/><rect x="38" y="58" width="28" height="24" fill="#F3E3C8"/><path d="M33 60L52 43L71 60Z" fill="#D9573F"/><rect x="48" y="68" width="9" height="14" fill="#6B4A2E"/></svg>`;
}
// mock screenshot: grey bars, with the order number as small text in the bottom-left corner
function page(w = 560) {
  const bar = (x, y, bw, h, c = '#4A5160') => `<div class="r" style="left:${x}px;top:${y}px;width:${bw}px;height:${h}px;background:${c};border-radius:6px"></div>`;
  let s = bar(24, 22, w * 0.42, 30, 'var(--blue)');
  for (let i = 0; i < 4; i++) s += bar(24, 80 + i * 42, w * [0.5, 0.44, 0.52, 0.38][i], 18);
  s += bar(w * 0.62, 80, w * 0.32, 144, '#2F3644');
  return s + `<div class="r" style="left:30px;bottom:30px;font-size:26px;font-weight:800;white-space:nowrap">${T('订单号', 'Order')} 8036</div>`;
}
function answer(top, h, cap, v, ok) {
  const c = ok ? 'var(--acc2)' : 'var(--red)';
  H(arrow(`M 572 ${top + h / 2} H 628`, c, cap, 0.4));
  H(`<div class="r card center" data-cap="${cap}" data-delay="0.8" data-in="stamp" style="left:640px;width:320px;top:${top + h / 2 - 115}px;height:230px;flex-direction:column;border-color:${c};border-width:4px"><span class="h" style="font-size:32px">${T('AI 回答', 'AI says')}</span><span class="mono" style="font-size:72px;font-weight:800;color:${c};line-height:1.2">${v}</span>${icon(ok ? 'check' : 'cross', 56, c)}</div>`);
}
function arrow(d, c, cap, delay) {
  const id = 'a' + Math.random().toString(36).slice(2);
  return `<svg class="r" data-cap="${cap}" data-delay="${delay}" data-draw="0.6" style="left:0;top:0" width="960" height="900"><defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" style="fill:${c}"/></marker></defs><path d="${d}" style="stroke:${c}" stroke-width="6" fill="none" marker-end="url(#${id})"/></svg>`;
}
// text really rasterised at h px, then shown enlarged: what is left of the strokes at that size
function lowres(t, h) {
  const c = document.createElement('canvas'); c.height = Math.round(h * 1.2); c.width = Math.round(c.height * 400 / 190);
  const x = c.getContext('2d'); x.fillStyle = '#F4F5F8'; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = '#14171D'; x.font = `bold ${h}px Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, c.width / 2, c.height / 2 + h * 0.06, c.width);
  return c.toDataURL();
}
function foot(top, cap, t) {
  H(`<div class="r" data-cap="${cap}" data-delay="0.6" style="left:0;right:0;top:${top}px;text-align:center"><span class="chip" style="font-size:${T(28, 25)}px;color:var(--ink);white-space:nowrap">${T(t[0], t[1])}</span></div>`);
}
