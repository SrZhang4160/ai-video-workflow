// AI 工程师系统课 · 第 5 课 · token 是什么，为什么按 token 收费
// Every token count here comes from a real run of tiktoken 0.14.0 on 2026-12-25 (text only, no chat-format overhead):
//   我喜欢吃苹果  cl100k_base = 10 (我1 喜2 欢2 吃2 苹2 果1) · o200k_base = 4 (我|喜欢|吃|苹果 = 7522 69681 39276 32176)
//   我喜欢喝咖啡  o200k_base = 6 (我|喜欢|喝|咖|啡 = 2 byte pieces)
// cl100k_base is the GPT-4 encoding, o200k_base the GPT-4o one (tiktoken.encoding_for_model).
window.EPISODE = {
  n: 5,
  scenes: [
    { title: ['6 个字，算 10 个 token？', '6 characters, 10 tokens?'],
      cap: [{zh: '同样这 6 个字，老模型算 10 个 token，', en: 'An older model counts these 6 characters as 10 tokens.', say_zh: '同样这六个字，老模型算十个 token，', say_en: 'An older model counts these six characters as ten tokens.'},
            {zh: '换个新模型，却只算 4 个。', en: 'A newer one counts only 4.', say_zh: '换个新模型，却只算四个。', say_en: 'A newer one counts only four.'},
            {zh: '账单按 token 算，这个差别很要紧。', en: 'You pay per token, so that difference matters.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:60px;right:60px;top:20px;height:190px;flex-direction:column;border-color:var(--ink)"><span class="h" style="font-size:${T(88, 80)}px;line-height:1.2">我喜欢吃苹果</span>${LANG === 'en' ? '<span class="s" style="color:var(--ink)">"I like eating apples"</span>' : ''}</div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.5" data-in="left" data-count="0.9" style="left:0;width:465px;top:240px;height:370px;flex-direction:column;border-color:var(--red)">
          <span class="h red" style="font-size:190px;line-height:1.05">10</span><span class="h" style="font-size:36px">${T('个 token', 'tokens')}</span><span class="s" style="margin-top:12px">GPT-4 · cl100k_base</span></div>`);
        H(`<div class="r card center" data-cap="1" data-in="right" style="left:495px;width:465px;top:240px;height:370px;flex-direction:column;border-color:var(--acc2)">
          <span class="h ok" style="font-size:190px;line-height:1.05">4</span><span class="h" style="font-size:36px">${T('个 token', 'tokens')}</span><span class="s" style="margin-top:12px">GPT-4o · o200k_base</span></div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:660px;height:130px;border-color:var(--acc);border-width:4px"><span class="h acc" style="font-size:44px">${T('账单按 token 数算', 'You are billed per token')}</span></div>`);
      } },

    { title: ['token 是什么', 'What a token is'],
      cap: [{zh: '模型读文字，不是一个字一个字读的。', en: "A model doesn't read text character by character.", say_zh: '模型读文字不是一个字一个字读的。'},
            {zh: '它先把文字切成小块，一块就是一个 token。', en: 'It cuts text into pieces. Each piece is a token.', say_zh: '它先把文字切成小块，一块，就是一个 token。'},
            ['一块可以是一个字，也可以是一个词。', 'A piece can be one character or a whole word.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:60px;right:60px;top:30px;height:170px"><span class="h" style="font-size:84px">我喜欢吃苹果</span></div>`);
        H(`<div class="r center" data-cap="1" data-in="drop" data-draw="0.6" style="left:0;right:0;top:225px;height:90px;gap:24px"><svg width="70" height="80" viewBox="0 0 24 24"><path d="M12 3v16M5 13l7 7 7-7" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="h acc">${T('切成小块', 'cut into pieces')}</span></div>`);
        NEW4.forEach((p, i) => H(piece(p[0], X4[i], 350, W4[i], 170, COL[i], `data-cap="1" data-delay="${0.4 + i * 0.25}" data-in="pop"`)));
        H(`<div class="r center" data-cap="2" data-in="left" style="left:0;width:465px;top:590px;height:150px"><div class="card center" style="width:100%;height:100%;gap:24px;border-color:var(--acc)"><span class="h acc" style="font-size:60px">吃</span><span class="h" style="font-size:34px">${T('一个字', 'one character')}</span></div></div>`);
        H(`<div class="r center" data-cap="2" data-delay="0.9" data-in="right" style="left:495px;width:465px;top:590px;height:150px"><div class="card center" style="width:100%;height:100%;gap:24px;border-color:var(--acc)"><span class="h acc" style="font-size:60px">苹果</span><span class="h" style="font-size:34px">${T('一个词', 'one word')}</span></div></div>`);
      } },

    { title: ['模型收到的是编号', 'The model receives numbers'],
      cap: [['切好以后，每一块都换成一个编号。', 'Next, every piece is swapped for a number.'],
            ['模型真正收到的，就是这串数字。', 'That list of numbers is what the model really gets.']],
      build() {
        NEW4.forEach((p, i) => {
          H(piece(p[0], X4[i], 30, W4[i], 150, COL[i], `data-cap="0" data-in="fade"`));
          H(`<div class="r center" data-cap="0" data-delay="${0.4 + i * 0.3}" data-in="drop" style="left:${X4[i]}px;width:${W4[i]}px;top:195px;height:190px;flex-direction:column;gap:14px"><span class="h q" style="font-size:44px">↓</span><span class="mono" style="font-size:38px;font-weight:800;color:${COL[i]}">${p[1]}</span></div>`);
        });
        H(`<div class="r card center mono" data-cap="1" data-in="pop" style="left:0;right:0;top:450px;height:130px;font-size:38px;font-weight:800">[7522, 69681, 39276, 32176]</div>`);
        H(`<div class="r center" data-cap="1" data-delay="0.7" data-in="drop" style="left:0;right:0;top:595px;height:60px"><span class="h acc" style="font-size:44px">↓</span></div>`);
        H(`<div class="r card center" data-cap="1" data-delay="0.9" data-in="pop" style="left:250px;width:460px;top:670px;height:120px;border-color:var(--acc);border-width:4px"><span class="h acc">${T('大模型', 'the model')}</span></div>`);
        src2(820, 'o200k_base');
      } },

    { title: ['为什么有的算 10 个', 'Why one of them says 10'],
      cap: [{zh: '负责切块的程序，叫分词器。', en: 'The program that does the cutting is a tokenizer.', say_zh: '负责切块的程序叫分词器。'},
            ['它手里有张词表，只能切成表里有的块。', 'It can only cut into pieces listed in its vocabulary.'],
            ['老词表里没有苹果，这个词只能拆成三块。', "The older list lacks this word for apple, so it's three pieces."],
            {zh: '新词表里有苹果，所以整个词，只算一块。', en: "The newer list has the whole word, so it's just one piece.", say_zh: '新词表里有苹果，所以整个词只算一块。'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:10px;height:130px;gap:26px;border-color:var(--acc)"><span class="h" style="font-size:36px">${T('文字', 'text')}</span><span class="h acc">→</span><span class="h acc" style="font-size:44px">${T('分词器', 'tokenizer')}</span><span class="h acc">→</span><span class="h" style="font-size:36px">token</span></div>`);
        H(`<div class="r center" data-cap="1" data-in="pop" style="left:0;right:0;top:160px;height:70px"><span class="chip" style="font-size:30px;border-color:var(--yel)">${T('只能用词表里有的块', 'only pieces from its vocabulary')}</span></div>`);
        H(`<div class="r card" data-cap="2" data-in="left" style="left:0;right:0;top:255px;height:270px;border-color:var(--red)"><div class="r h" style="left:28px;top:18px;font-size:32px">${T('老词表', 'Older')} <span class="s mono" style="font-size:26px">cl100k_base</span></div><div class="r h red" style="right:28px;top:10px;font-size:44px">10</div></div>`);
        [['我', 1], ['喜', 2], ['欢', 2], ['吃', 2], ['苹', 2], ['果', 1]].forEach(([c, n], i) => H(`<div class="r" data-cap="2" data-delay="${0.4 + i * 0.18}" data-in="pop" style="left:${36 + i * 150}px;top:335px;width:138px;height:165px">
          <div class="center h" style="height:92px;font-size:54px">${c}</div>
          <div style="display:flex;gap:8px;height:52px">${Array.from({length: n}, () => `<div class="center" style="flex:1;border:3px solid var(--red);border-radius:12px;font-size:26px;font-weight:800">1</div>`).join('')}</div></div>`));
        H(`<div class="r card" data-cap="3" data-in="right" style="left:0;right:0;top:550px;height:240px;border-color:var(--acc2)"><div class="r h" style="left:28px;top:18px;font-size:32px">${T('新词表', 'Newer')} <span class="s mono" style="font-size:26px">o200k_base</span></div><div class="r h ok" style="right:28px;top:10px;font-size:44px">4</div></div>`);
        NEW4.forEach((p, i) => H(piece(p[0], [36, 186, 486, 636][i], 640, [138, 288, 138, 288][i], 120, 'var(--acc2)', `data-cap="3" data-delay="${0.4 + i * 0.2}" data-in="pop"`, 54)));
        src2(815, 'tiktoken');
      } },

    { title: ['数字数，估不准', "Counting characters won't work"],
      cap: [{zh: '所以光看字数，是估不准的。', en: "So you can't estimate tokens from length.", say_zh: '所以光看字数是估不准的。'},
            ['哪怕用同一个分词器，同样都是六个字，', 'Take one tokenizer and two six-character sentences.'],
            {zh: '吃苹果是 4 个，喝咖啡就要 6 个。', en: 'The apple one is 4 tokens. The coffee one is 6.', say_zh: '吃苹果是四个，喝咖啡，就要六个。', say_en: 'The apple one is four tokens. The coffee one is six.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:0;right:0;top:10px;height:130px;gap:24px;border-color:var(--red)"><span class="h" style="font-size:42px">${T('字数', 'characters')}</span><span class="h red" style="font-size:60px">≠</span><span class="h" style="font-size:42px">${T('token 数', 'tokens')}</span></div>`);
        const row = (top, s, pcs, n, c, en) => {
          H(`<div class="r card" data-cap="1" data-in="${top < 300 ? 'left' : 'right'}" style="left:0;right:0;top:${top}px;height:290px;border-color:${c}"><div class="r h" style="left:32px;top:24px;font-size:46px;white-space:nowrap">${s}${LANG === 'en' ? `<span class="s" style="margin-left:22px">${en}</span>` : ''}</div></div>`);
          pcs.forEach(([t, x, w], i) => H(piece(t, x, top + 125, w, 120, c, `data-cap="2" data-delay="${(top < 300 ? 0 : 1.1) + i * 0.12}" data-in="pop"`, /[①②]/.test(t) ? 34 : 48)));
          H(`<div class="r center" data-cap="2" data-delay="${top < 300 ? 0.5 : 1.8}" data-in="stamp" style="left:770px;width:170px;top:${top + 60}px;height:180px"><span class="h" style="font-size:130px;color:${c}">${n}</span></div>`);
        };
        row(175, '我喜欢吃苹果', [['我', 32, 100], ['喜欢', 144, 180], ['吃', 336, 100], ['苹果', 448, 180]], 4, 'var(--acc2)', 'I like eating apples');
        row(495, '我喜欢喝咖啡', [['我', 32, 100], ['喜欢', 144, 180], ['喝', 336, 100], ['咖', 448, 100], ['啡①', 560, 95], ['啡②', 667, 95]], 6, 'var(--acc)', 'I like drinking coffee');
        src2(815, 'o200k_base');
      } },

    { title: ['为什么按 token 收费', 'Why you pay per token'],
      cap: [['那为什么不按字数收费呢？', 'So why not simply charge per character?'],
            {zh: '因为模型干活，就是以 token 为单位的。', en: 'Because the model does its work in tokens.', say_zh: '因为模型干活，就是以 token 为单位的。'},
            {zh: '你发过去的每个 token，它都要算。', en: 'It has to compute over every token you send.', say_zh: '你发过去的每个 token，它都要算。'},
            {zh: '它回答的时候，也是一个一个往外算。', en: 'And it computes its answer one token at a time.', say_zh: '它回答的时候，也是一个一个，往外算。'},
            {zh: 'token 越多，计算越多，费用就越高。', en: 'More tokens mean more compute, so a higher bill.'}],
      build() {
        const col = (x, c, cap, zh, en, n) => {
          H(`<div class="r center h" data-cap="${cap}" data-in="fade" style="left:${x}px;width:270px;top:165px;height:60px;font-size:34px;color:${c}">${T(zh, en)}</div>`);
          for (let i = 0; i < n; i++) H(`<div class="r card center" data-cap="${cap}" data-delay="${0.2 + i * (cap === 3 ? 0.45 : 0.12)}" data-in="${cap === 3 ? 'left' : 'pop'}" style="left:${x + 35}px;width:200px;top:${240 + i * 88}px;height:74px;border-color:${c}"><span class="mono" style="font-size:30px;font-weight:800">token</span></div>`);
        };
        H(`<div class="r center" data-cap="0" data-in="pop" style="left:0;right:0;top:10px;height:120px;gap:30px"><span class="h q" style="font-size:44px">${T('按字数？', 'per character?')}</span></div>`);
        H(`<div class="r card center" data-cap="1" data-in="pop" data-hl="2,3" style="left:325px;width:310px;top:240px;height:340px;flex-direction:column;gap:18px;border-color:var(--acc);border-width:4px">${icon('gear', 90, 'var(--acc)')}<span class="h acc" style="font-size:44px">${T('大模型', 'model')}</span><span class="s" style="color:var(--ink)">${T('按 token 计算', 'computes per token')}</span></div>`);
        col(0, 'var(--blue)', 2, '输入：都要算', 'Input: all of it', 4);
        H(`<svg class="r" data-cap="2" data-delay="0.5" data-draw="0.6" data-in="fade" style="left:241px;top:375px" width="80" height="70" viewBox="0 0 80 70"><path d="M6 35H70M48 13l22 22-22 22" fill="none" stroke="var(--blue)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        H(`<svg class="r" data-cap="3" data-delay="0.5" data-draw="0.6" data-in="fade" style="left:641px;top:375px" width="80" height="70" viewBox="0 0 80 70"><path d="M6 35H70M48 13l22 22-22 22" fill="none" stroke="var(--acc2)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
        col(690, 'var(--acc2)', 3, '输出：逐个算', 'Output: 1 by 1', 4);
        H(`<div class="r card center" data-cap="4" data-in="pop" style="left:0;right:0;top:650px;height:140px;gap:22px;border-color:var(--acc)"><span class="h" style="font-size:${T(38, 32)}px">${T('token 越多', 'more tokens')}</span><span class="h acc">→</span><span class="h" style="font-size:${T(38, 32)}px">${T('计算越多', 'more compute')}</span><span class="h acc">→</span><span class="h acc" style="font-size:${T(38, 32)}px">${T('费用越高', 'higher bill')}</span></div>`);
      } },

    { title: ['怎么数，怎么省', 'How to count and cut tokens'],
      cap: [['发请求之前，用官方的计数工具数一遍。', "Before sending, count with the provider's own tool."],
            ['发完以后，看返回结果里的用量。', 'Afterwards, read the usage in the response.'],
            {zh: '想省钱，就删掉没用的输入，', en: 'To spend less, drop input the model does not need,', say_zh: '想省钱就删掉没用的输入，'},
            ['再要求模型，回答短一点。', 'and ask the model for a shorter answer.']],
      build() {
        H(`<div class="r card mono" data-cap="0" data-type="1.5" style="left:0;right:0;top:10px;padding:24px 32px;font-size:28px;line-height:1.7;border-color:var(--blue)">${code(`import tiktoken  # ${T('OpenAI 的计数工具', "OpenAI's tokenizer")}

enc = tiktoken.get_encoding("o200k_base")
print(len(enc.encode("我喜欢吃苹果")))  # 4`)}</div>`);
        H(`<div class="r card" data-cap="1" data-in="left" style="left:0;right:0;top:275px;height:205px;padding:22px 32px;border-color:var(--acc2)"><div class="h" style="font-size:32px;margin-bottom:12px">${T('返回结果里的 usage（字段名因接口而异）', 'usage in the response (names vary by API)')}</div><div class="mono" style="font-size:30px;line-height:1.7"><div><span class="blue">input_tokens</span> &nbsp;&nbsp;${T('你发过去的', 'what you sent')}</div><div><span class="ok">output_tokens</span> &nbsp;${T('模型生成的', 'what it generated')}</div></div></div>`);
        H(`<div class="r card center" data-cap="2" data-in="left" style="left:0;width:465px;top:520px;height:260px;flex-direction:column;gap:22px;border-color:var(--blue)"><span class="h blue" style="font-size:38px">${T('输入变短', 'Shorter input')}</span><span style="font-size:32px;font-weight:700">${T('删掉用不上的资料', 'remove unused material')}</span></div>`);
        H(`<div class="r card center" data-cap="3" data-in="right" style="left:495px;width:465px;top:520px;height:260px;flex-direction:column;gap:22px;border-color:var(--acc2)"><span class="h ok" style="font-size:38px">${T('输出变短', 'Shorter output')}</span><span style="font-size:32px;font-weight:700">${T('「用三句话回答」', '"Answer in 3 sentences"')}</span></div>`);
      } },

    { title: ['一张图记住 token', 'Tokens in one picture'], camera: false,
      cap: [{zh: '记住，换个模型，token 数就可能变。', say_zh: '记住，换个模型 token 数就可能变。', en: 'Remember: a different model can mean a different count.'},
            {zh: '输入和输出都要计算，所以都要花钱。', en: 'Input and output both take compute, so you pay for both.', say_zh: '输入和输出都要计算所以都要花钱。'}],
      build() {
        const row = (y, cap, c, z, e, z2, e2) => H(`<div class="r card" data-cap="${cap}" data-delay="${y === 270 ? 0.8 : 0}" data-in="left" style="left:0;right:0;top:${y}px;height:220px;padding:0 40px;border-color:${c};display:flex;flex-direction:column;justify-content:center;gap:16px"><div class="h" style="font-size:42px;color:${c}">${T(z, e)}</div><div style="font-size:32px;font-weight:600">${T(z2, e2)}</div></div>`);
        row(20, 0, 'var(--acc)', 'token = 切出来的一小块', 'token = one piece of text', '可以是一个字、一个词，也可以是字的一部分', 'a word, a character, or part of one');
        row(270, 0, 'var(--yel)', '数量由分词器决定', 'The tokenizer sets the count', '同一句话：cl100k_base 10 个，o200k_base 4 个', 'same text: cl100k_base 10, o200k_base 4');
        row(520, 1, 'var(--acc2)', '费用看输入 + 输出', 'You pay for input + output', '单价以官方价格页为准', 'check the official pricing page for rates');
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [['切块，还会带来一个怪毛病。', 'This cutting also causes a strange problem.'],
            {zh: '草莓的英文里有几个 r，有的模型会数错。', en: "Some models miscount the r's in strawberry.", say_zh: '草莓的英文里，有几个 R，有的模型会数错。', say_en: 'Some models miscount the letter R in strawberry.'},
            ['下一课，咱们看看这是为什么。', "Next lesson, we'll look at why."]],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:230px;border-color:var(--acc)"><span class="mono" style="font-size:96px;font-weight:800">strawberry</span></div>`);
        H(`<div class="r center" data-cap="1" data-in="stamp" style="left:0;right:0;top:390px;height:150px"><span class="h acc" style="font-size:${T(76, 68)}px">${T('有几个 r？', "How many r's?")}</span></div>`);
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:120px;right:120px;top:590px;height:150px;flex-direction:column;gap:8px"><span class="s">${T('第 6 课', 'Lesson 6')}</span><span class="h" style="font-size:38px">${T('为什么模型数不清字母', "Why models can't count letters")}</span></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你：输入 10 个 token，输出 200 个，', en: 'Quick quiz: 10 tokens in, 200 tokens out.', say_zh: '考考你，输入十个 token，输出两百个，', say_en: 'Quick quiz: ten tokens in, two hundred tokens out.'},
            {zh: '算钱时，是只算输出，还是都算？', en: 'Do you pay for the output only, or for both?', say_zh: '算钱时是只算输出还是都算？'},
            {zh: '选 A 还是 B？评论区告诉我。', en: 'A or B? Tell me in the comments.'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="left" data-count="0.6" style="left:0;width:465px;top:30px;height:270px;flex-direction:column;border-color:var(--blue)"><span class="h blue" style="font-size:120px;line-height:1.1">10</span><span class="h" style="font-size:34px">${T('输入 token', 'input tokens')}</span></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.9" data-in="right" data-count="0.9" style="left:495px;width:465px;top:30px;height:270px;flex-direction:column;border-color:var(--acc2)"><span class="h ok" style="font-size:120px;line-height:1.1">200</span><span class="h" style="font-size:34px">${T('输出 token', 'output tokens')}</span></div>`);
        H(`<div class="r card center h" data-cap="1" data-in="pop" data-hl="2" style="left:0;width:465px;top:360px;height:160px;font-size:40px">A · ${T('只算输出', 'output only')}</div>`);
        H(`<div class="r card center h" data-cap="1" data-delay="0.8" data-in="pop" data-hl="2" style="left:495px;width:465px;top:360px;height:160px;font-size:40px">B · ${T('输入输出都算', 'both')}</div>`);
        H(`<div class="r h acc" data-cap="2" data-in="pop" style="left:0;right:0;top:610px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// shared: the 4 pieces of 我喜欢吃苹果 under o200k_base, with their real ids
const NEW4 = [['我', 7522], ['喜欢', 69681], ['吃', 39276], ['苹果', 32176]];
const X4 = [0, 190, 510, 700], W4 = [170, 300, 170, 260], COL = ['var(--blue)', 'var(--acc2)', 'var(--yel)', 'var(--acc)'];
function piece(t, x, y, w, h, c, attr, size = 72) {
  return `<div class="r card center" ${attr} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-width:4px;border-color:${c}"><span class="h" style="font-size:${size}px;white-space:nowrap">${t}</span></div>`;
}
function src2(top, name) {
  H(`<div class="r" data-cap="0" data-in="fade" style="left:0;right:0;top:${top}px;text-align:center;font-size:26px;color:var(--ink)">${name === 'tiktoken' ? T('tiktoken 实测 · 换模型，数量会变', 'measured with tiktoken · counts differ by model') : T(`tiktoken ${name} 实测 · 换模型，数量会变`, `measured with tiktoken ${name} · counts differ by model`)}</div>`);
}
