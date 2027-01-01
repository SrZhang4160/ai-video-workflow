// AI 工程师系统课 第 9 课 · 上下文窗口：模型一次能看多少
// Facts checked 2027-01-01 against the official docs: platform.claude.com "Context windows" (system prompt, messages, tool definitions,
// output and thinking all count; input alone over the window → 400 error; reaching the limit while generating → output stops;
// chat interfaces may drop the oldest content first; accuracy and recall degrade as token count grows) and
// developers.openai.com "Conversation state" (window includes input, output and reasoning tokens).
// Every size on screen is a made-up example and labelled 示例 / 示意.
window.EPISODE = {
  n: 9,
  scenes: [
    { title: ['资料塞太满，回答可能会断', 'Too much input can cut the answer'],
      cap: [{zh: '资料塞得太满，回答可能写一半就停。', en: 'Pack in too much material, and the answer may stop halfway.', say_zh: '资料塞得太满回答可能写一半就停。'},
            ['因为它们共用一个上下文窗口。', 'That is because both share one context window.'],
            ['窗口有上限，模型一次只能处理这么多。', 'The window has a limit: the most a model can handle at once.']],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="left" style="left:30px;width:590px;top:150px;height:400px;border-color:var(--blue);border-width:4px;flex-direction:column;gap:18px">
          <div class="h blue" style="font-size:${T(84, 66)}px">${T('资料', 'Material')}</div><div style="font-size:${T(34, 30)}px;font-weight:800">${T('文档、网页、代码……', 'docs, web pages, code...')}</div></div>`);
        H(`<div class="r card" data-cap="0" data-delay="0.5" data-in="right" style="left:640px;width:290px;top:150px;height:400px;border-color:var(--acc);border-width:4px;padding:28px 26px">
          <div class="h acc" style="font-size:46px">${T('回答', 'Answer')}</div>
          ${[230, 230, 110].map(w => `<div style="width:${w}px;height:18px;border-radius:9px;background:var(--ink);margin-top:30px"></div>`).join('')}</div>`);
        H(`<div class="r card center" data-cap="0" data-delay="1.3" data-in="stamp" style="left:665px;width:240px;top:430px;height:90px;border-color:var(--red);border-width:4px;background:#0E1015"><span class="h red" style="font-size:${T(40, 34)}px">${T('写到这停了', 'Cut off here')}</span></div>`);
        H(`<div class="r" data-cap="1" data-in="zoom" data-hl="2" style="left:0;width:960px;top:50px;height:530px;border:6px solid var(--yel);border-radius:28px"></div>`);
        H(`<div class="r h yel" data-cap="1" data-delay="0.3" style="left:0;right:0;top:78px;text-align:center;font-size:${T(44, 40)}px">${T('同一个上下文窗口', 'One context window')}</div>`);
        H(`<svg class="r" data-cap="2" data-draw="0.9" style="left:0;top:610px" width="960" height="50"><path d="M 40 25 L 920 25 M 62 8 L 40 25 L 62 42 M 898 8 L 920 25 L 898 42" stroke="#FFD166" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`);
        H(`<div class="r h" data-cap="2" data-delay="0.5" style="left:0;right:0;top:680px;text-align:center;font-size:${T(46, 38)}px">${T('一次能处理的上限', 'The most it can handle at once')}</div>`);
      } },

    { title: ['窗口按 token 算', 'The window is counted in tokens'],
      cap: [{zh: '这个上限不看字数，看的是 token。', en: 'This limit is counted in tokens, not words.'},
            ['token 是模型读写文字的小块。', 'Tokens are the small chunks a model reads and writes.'],
            ['每个模型的窗口不一样，用前查文档。', 'Window sizes differ by model, so check the docs first.']],
      build() {
        H(`<div class="r card center" data-cap="0" style="left:0;width:465px;top:20px;height:140px;border-width:3px"><span class="h" style="font-size:52px">${T('字数', 'Words')}</span><span class="h red" style="font-size:60px;margin-left:24px">✗</span></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.7" data-in="stamp" style="left:495px;width:465px;top:20px;height:140px;border-color:var(--yel);border-width:4px"><span class="h yel mono" style="font-size:60px">token</span></div>`);
        T(['上下文', '窗口', '有', '上限'], ['The', ' context', ' window', ' limit']).forEach((w, i) => H(`<div class="r card center" data-cap="1" data-delay="${i * 0.2}" data-in="pop" style="left:${i * 245}px;width:225px;top:215px;height:120px;border-color:var(--acc);border-width:3px"><span class="h" style="font-size:${T(48, 42)}px">${w}</span></div>`));
        H(`<div class="r" data-cap="1" data-delay="0.9" style="left:0;right:0;top:355px;text-align:center;font-size:30px;font-weight:800">${T('一块是一个 token（切法为示意）', 'One chunk = one token (illustrative split)')}</div>`);
        [['A', 300, 'var(--blue)'], ['B', 500, 'var(--acc2)'], ['C', 740, 'var(--acc)']].forEach(([k, w, c], i) => {
          H(`<div class="r h" data-cap="2" data-delay="${i * 0.25}" style="left:0;width:190px;top:${474 + i * 105}px;font-size:${T(38, 34)}px">${T('模型', 'Model')} ${k}</div>`);
          H(`<div class="r" data-cap="2" data-delay="${0.1 + i * 0.25}" data-in="left" style="left:200px;width:${w}px;top:${460 + i * 105}px;height:80px;border:5px solid ${c};border-radius:16px"></div>`);
        });
        note(790, 2, ['长短为示意，实际大小查官方文档', 'Illustrative; see the official docs for real sizes']);
      } },

    { title: ['窗口里都装了什么', 'What fills the window'],
      cap: [['占窗口的，不只是你的问题。', 'It is not only your question that takes up room.'],
            ['系统提示、工具说明和聊天记录都算，', 'The system prompt, tool definitions and chat history count,'],
            ['你贴进去的资料，也算在里面。', 'and so does any material you paste in.'],
            ['模型写的思考和回答，也占同一个窗口。', "The model's thinking and its answer use the same window."]],
      build() {
        H(`<div class="r" data-cap="0" style="left:0;width:960px;top:10px;height:800px;border:6px solid var(--yel);border-radius:28px"></div>`);
        const row = (y, h, cap, d, z, e, c) => H(`<div class="r card center" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:35px;width:640px;top:${y}px;height:${h}px;border-color:${c};border-width:3px"><span class="h" style="font-size:${T(44, 38)}px">${T(z, e)}</span></div>`);
        row(40, 90, 0, 0.3, '你的问题', 'Your question', 'var(--blue)');
        row(145, 90, 1, 0, '系统提示', 'System prompt', 'var(--blue)');
        row(250, 90, 1, 0.5, '工具说明', 'Tool definitions', 'var(--blue)');
        row(355, 90, 1, 1.0, '聊天记录', 'Chat history', 'var(--blue)');
        row(460, 130, 2, 0, '贴进去的资料', 'Pasted material', 'var(--blue)');
        row(620, 160, 3, 0, '思考 + 回答', 'Thinking + answer', 'var(--acc)');
        const side = (y, h, cap, z, e, c) => H(`<div class="r center" data-cap="${cap}" data-delay="0.9" data-in="pop" style="left:700px;width:230px;top:${y}px;height:${h}px;border-left:6px solid ${c}"><span class="h" style="font-size:46px;color:${c}">${T(z, e)}</span></div>`);
        side(40, 550, 2, '输入', 'Input', 'var(--blue)');
        side(620, 160, 3, '输出', 'Output', 'var(--acc)');
      } },

    { title: ['算一笔账', 'Do the math'],
      cap: [{zh: '举个例子，假设窗口是 10 万 token。', en: 'Say the window is 100,000 tokens.', say_zh: '举个例子，假设窗口是十万 token。', say_en: 'Say the window is one hundred thousand tokens.'},
            {zh: '所有输入加起来，用掉了 9 万。', en: 'All the input together already uses 90,000.', say_zh: '所有输入加起来，用掉了九万。', say_en: 'All the input together already uses ninety thousand.'},
            {zh: '那留给回答的，最多就只剩 1 万。', en: 'That leaves at most 10,000 for the answer.', say_zh: '那留给回答的，最多就只剩一万。', say_en: 'That leaves at most ten thousand for the answer.'},
            {zh: '回答要是需要 2 万，写一半就得停。', en: 'If the answer needs 20,000, it has to stop halfway.', say_zh: '回答要是需要两万，写一半就得停。', say_en: 'If the answer needs twenty thousand, it has to stop halfway.'}],
      build() {
        H(`<div class="r h yel" data-cap="0" style="left:0;right:0;top:10px;text-align:center;font-size:${T(54, 44)}px">${T('窗口：10 万 token', 'Window: 100,000 tokens')}</div>`);
        H(`<div class="r" data-cap="0" data-delay="0.3" data-in="zoom" style="left:0;width:960px;top:105px;height:220px;border:6px solid var(--yel);border-radius:22px"></div>`);
        H(`<div class="r center" data-cap="1" data-in="left" style="left:16px;width:828px;top:121px;height:188px;border-radius:12px;background:#234A86"><span class="h" style="font-size:${T(56, 48)}px;color:#fff">${T('输入 9 万', 'Input 90,000')}</span></div>`);
        H(`<div class="r" data-cap="2" data-in="pop" data-hl="3" style="left:852px;width:92px;top:121px;height:188px;border-radius:12px;background:var(--acc)"></div>`);
        H(`<svg class="r" data-cap="2" data-delay="0.3" data-draw="0.6" style="left:0;top:330px" width="960" height="80"><path d="M 898 5 L 898 70" stroke="#FF8A4C" stroke-width="6" fill="none"/></svg>`);
        H(`<div class="r h acc" data-cap="2" data-delay="0.5" style="left:300px;width:660px;top:405px;text-align:right;font-size:${T(48, 34)}px">${T('留给思考和回答：最多 1 万', 'Left for thinking + answer: 10,000 max')}</div>`);
        H(`<div class="r h" data-cap="3" style="left:0;top:510px;font-size:${T(42, 36)}px">${T('回答需要 2 万', 'The answer needs 20,000')}</div>`);
        H(`<div class="r center" data-cap="3" data-delay="0.4" data-in="left" style="left:0;width:470px;top:585px;height:130px;border-radius:16px;background:var(--acc)"><span class="h" style="font-size:${T(42, 36)}px;color:#0E1015">${T('写出来 1 万', '10,000 written')}</span></div>`);
        H(`<div class="r center" data-cap="3" data-delay="1.0" data-in="stamp" style="left:490px;width:470px;top:585px;height:130px;border-radius:16px;border:6px dashed var(--red)"><span class="h red" style="font-size:${T(42, 34)}px">${T('没地方写了', 'No room left')}</span></div>`);
        note(765, 0, ['数字为示例，不是某个模型的真实大小', 'Example numbers, not a real model']);
      } },

    { title: ['窗口装满了会怎样', 'What happens when it is full'],
      cap: [['如果光输入就超了，接口通常会报错。', 'If the input alone is too long, the API usually returns an error.'],
            ['输入放得下，回答也可能被截断。', 'If the input fits, the answer can still be cut off.'],
            ['有的聊天软件，会先丢掉最早的对话，', 'Some chat apps drop the oldest messages first,'],
            {zh: '所以聊久了，它可能看不到开头的要求。', en: 'so in a long chat, it may no longer see your first request.', say_zh: '所以聊得久了，它可能看不到开头的要求。'}],
      build() {
        const card = (y, cap, c, z, e, rz, re, d = 0.7) => {
          H(`<div class="r card" data-cap="${cap}" data-in="left" style="left:0;width:960px;top:${y}px;height:180px;border-color:${c};border-width:3px"></div>`);
          H(`<div class="r h" data-cap="${cap}" data-delay="0.1" style="left:36px;width:430px;top:${y + 60}px;font-size:${T(42, 34)}px">${T(z, e)}</div>`);
          H(`<div class="r h mono" data-cap="${cap}" data-delay="0.4" style="left:465px;top:${y + 55}px;font-size:48px">→</div>`);
          H(`<div class="r center" data-cap="${cap}" data-delay="${d}" data-in="stamp" style="left:530px;width:410px;top:${y + 30}px;height:120px"><span class="h" style="font-size:${T(46, 38)}px;color:${c}">${T(rz, re)}</span></div>`);
        };
        card(10, 0, 'var(--red)', '输入自己就超了', 'Input alone is too long', '接口报错', 'API error');
        card(215, 1, 'var(--acc)', '回答写到上限', 'Answer hits the limit', '回答被截断', 'Answer cut off');
        card(420, 2, 'var(--yel)', '聊天记录太长', 'Chat gets too long', '丢掉最早的', 'Oldest dropped');
        [['你的要求', 'Your request', 1], ['第 2 轮', 'Turn 2', 0], ['第 3 轮', 'Turn 3', 0], ['最新一轮', 'Latest', 0]].forEach(([z, e, x], i) => {
          H(`<div class="r card center" data-cap="2" data-delay="${0.9 + i * 0.12}" data-in="pop" style="left:${i * 245}px;width:225px;top:650px;height:120px;border-width:3px;border-color:${x ? 'var(--yel)' : 'var(--blue)'}"><span class="h" style="font-size:${T(38, 30)}px">${T(z, e)}</span></div>`);
          if (x) H(`<svg class="r" data-cap="3" data-draw="0.6" style="left:185px;top:625px;z-index:3" width="60" height="60"><path d="M 10 10 L 50 50 M 50 10 L 10 50" stroke="#FF6B6B" stroke-width="9" stroke-linecap="round" fill="none"/></svg>`);
        });
        H(`<div class="r h red" data-cap="3" data-delay="0.6" style="left:0;top:790px;font-size:${T(38, 34)}px">${T('模型已经看不到这一条', 'The model no longer sees this')}</div>`);
      } },

    { title: ['先留回答，再放资料', 'Reserve the answer first'],
      cap: [{zh: '所以发送之前，先算输入有多少 token。', en: 'So before you send, count the tokens in your input.'},
            ['再给回答留好位置，剩下的才放资料。', 'Then reserve room for the answer. Material gets what is left.'],
            {zh: '资料放不下，就只挑和问题有关的段落。', en: 'If it does not fit, keep only the passages that matter.', say_zh: '资料放不下就只挑和问题有关的段落。'}],
      build() {
        const row = (y, cap, d, z, e, v, c, big) => H(`<div class="r card" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:0;right:0;top:${y}px;height:${big ? 120 : 96}px;border-color:${c};border-width:${big ? 5 : 3}px;display:flex;align-items:center;justify-content:space-between;padding:0 40px">
          <span class="h" style="font-size:${T(42, 36)}px;${big ? `color:${c}` : ''}">${T(z, e)}</span><span class="h mono" style="font-size:${big ? 56 : 46}px;color:${c}">${v}</span></div>`);
        row(10, 0, 0, '窗口', 'Window', '100,000', 'var(--yel)');
        row(120, 0, 0.5, '系统提示、工具、问题', 'System prompt, tools, question', '− 5,000', 'var(--blue)');
        row(230, 0, 0.9, '聊天记录', 'Chat history', '− 15,000', 'var(--blue)');
        row(340, 1, 0, '留给思考和回答', 'Thinking and answer', '− 20,000', 'var(--acc)');
        row(460, 1, 1.2, '资料最多放', 'Room for material', '= 60,000', 'var(--acc2)', true);
        [0, 1, 0, 0, 1, 0].forEach((k, i) => H(`<div class="r card center" data-cap="2" data-delay="${i * 0.1}" data-in="pop" style="left:${i * 163}px;width:145px;top:620px;height:125px;border-width:4px;border-color:${k ? 'var(--acc2)' : '#4A5160'}"><span class="h" style="font-size:${T(34, 30)}px;color:${k ? 'var(--acc2)' : 'var(--ink)'}">${k ? T('有关 ✓', 'Keep ✓') : T('无关', 'Skip')}</span></div>`));
        note(775, 0, ['单位 token，数字为示例', 'In tokens; example numbers']);
      } },

    { title: ['窗口大，也别随便塞', 'Bigger is not a free pass'],
      cap: [['那换个更大的窗口，就能随便塞吗？', 'So with a bigger window, can you throw everything in?'],
            ['也不行，塞得下不等于用得好。', 'No. Fitting it in does not mean using it well.'],
            {zh: '内容越多，模型越可能漏掉关键信息。', en: 'The more there is, the more likely it misses key details.', say_zh: '内容越多模型越可能漏掉关键信息。'}],
      build() {
        const g = (x, y, n, s, key, cap, hl) => { let r = ''; for (let i = 0; i < n * n; i++) r += `<rect x="${(i % n) * s}" y="${Math.floor(i / n) * s}" width="${s - 6}" height="${s - 6}" rx="5" fill="${i === key ? '#FF8A4C' : '#3B5F9E'}"/>`;
          H(`<svg class="r" data-cap="${cap}" data-delay="0.3" data-in="zoom" ${hl ? `data-hl="${hl}"` : ''} style="left:${x}px;top:${y}px" width="${n * s}" height="${n * s}">${r}</svg>`); };
        H(`<div class="r h" data-cap="0" style="left:0;width:340px;top:20px;text-align:center;font-size:${T(42, 36)}px">${T('只放有关的', 'Only what matters')}</div>`);
        g(70, 220, 3, 68, 4, 0);
        H(`<div class="r h" data-cap="0" data-delay="0.5" style="left:420px;width:540px;top:20px;text-align:center;font-size:${T(42, 36)}px">${T('什么都塞进去', 'Everything')}</div>`);
        g(450, 90, 12, 40, 77, 0, '2');
        H(`<div class="r card center" data-cap="1" data-in="stamp" style="left:0;right:0;top:600px;height:130px;border-color:var(--yel);border-width:4px"><span class="h yel" style="font-size:${T(52, 42)}px">${T('塞得下 ≠ 用得好', 'Fits ≠ used well')}</span></div>`);
        H(`<div class="r" data-cap="2" style="left:0;right:0;top:760px;text-align:center;font-size:${T(34, 30)}px;font-weight:800"><span class="acc">■</span> ${T('关键信息，越多越难找准（示意）', 'Key detail: harder to find in a crowd (illustrative)')}</div>`);
      } },

    { title: ['一张图记住上下文窗口', 'The context window in one picture'],
      cap: [{zh: '记住，输入加输出不能超过窗口。', en: 'Remember: input plus output must fit in the window.', say_zh: '记住输入加输出不能超过窗口。'},
            ['先留出回答的位置，再挑有用的资料。', 'Reserve room for the answer, then pick useful material.']],
      build() {
        H(`<div class="r" data-cap="0" style="left:0;width:960px;top:20px;height:330px;border:6px solid var(--yel);border-radius:26px"></div>`);
        H(`<div class="r h yel" data-cap="0" style="left:0;right:0;top:45px;text-align:center;font-size:${T(44, 38)}px">${T('上下文窗口（按 token 算）', 'Context window (in tokens)')}</div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.3" data-in="left" style="left:30px;width:560px;top:125px;height:195px;border-color:var(--blue);border-width:4px;flex-direction:column;gap:12px"><div class="h blue" style="font-size:48px">${T('输入', 'Input')}</div><div style="font-size:${T(29, 26)}px;font-weight:800;text-align:center">${T('系统提示、工具、记录、资料、问题', 'system prompt, tools, history,<br>material, question')}</div></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.8" data-in="right" style="left:610px;width:320px;top:125px;height:195px;border-color:var(--acc);border-width:4px;flex-direction:column;gap:12px"><div class="h acc" style="font-size:48px">${T('输出', 'Output')}</div><div style="font-size:${T(29, 26)}px;font-weight:800">${T('思考、回答', 'thinking, answer')}</div></div>`);
        [['算', '发送前算 token', 'Count tokens before sending', 'var(--blue)'], ['留', '先给回答留位置', 'Reserve room for the answer', 'var(--acc)'], ['挑', '只放有关的资料', 'Keep only relevant material', 'var(--acc2)']].forEach(([k, z, e, c], i) =>
          H(`<div class="r card" data-cap="1" data-delay="${i * 0.45}" data-in="left" style="left:0;right:0;top:${390 + i * 145}px;height:120px;border-color:${c};border-width:3px;display:flex;align-items:center;gap:36px;padding:0 40px">${num(i + 1, c)}<span class="h" style="font-size:${T(46, 40)}px">${T(z, e)}</span></div>`));
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [{zh: '下一课，我们聊聊模型为什么会编答案。', en: 'Next lesson: why models make things up.', say_zh: '下一课我们聊聊模型为什么会编答案。'}],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:120px;height:560px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:60px">
          <div style="font-size:34px;font-weight:800">${T('第 10 课', 'Lesson 10')}</div>
          <div class="h" style="font-size:${T(72, 46)}px;margin-top:24px">${T('幻觉从哪来', 'Where hallucinations come from')}</div></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.8" data-in="left" style="left:110px;width:740px;top:440px;height:150px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(44, 34)}px">${T('为什么没法彻底消除？', "Why can't we fully remove them?")}</span></div>`);
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [{zh: '考考你，假设窗口一共 10 万 token，', en: 'Quick quiz: say the window is 100,000 tokens in total,', say_zh: '考考你假设窗口一共十万 token，', say_en: 'Quick quiz: say the window is one hundred thousand tokens in total,'},
            {zh: '其中输入已经用掉了 8 万。', en: 'and the input already uses 80,000.', say_zh: '其中输入已经用掉了八万。', say_en: 'and the input already uses eighty thousand.'},
            {zh: '最多还能给回答留多少？评论区告诉我。', en: 'How much is left for the answer at most? Tell me below.', say_zh: '最多还能给回答留多少，评论区告诉我。'}],
      build() {
        H(`<div class="r h yel" data-cap="0" style="left:0;right:0;top:20px;text-align:center;font-size:${T(50, 42)}px">${T('窗口：10 万 token（示例）', 'Window: 100,000 tokens (example)')}</div>`);
        H(`<div class="r" data-cap="0" data-delay="0.3" data-in="zoom" style="left:0;width:960px;top:115px;height:220px;border:6px solid var(--yel);border-radius:22px"></div>`);
        H(`<div class="r center" data-cap="1" data-in="left" style="left:16px;width:734px;top:131px;height:188px;border-radius:12px;background:#234A86"><span class="h" style="font-size:${T(56, 48)}px;color:#fff">${T('输入 8 万', 'Input 80,000')}</span></div>`);
        H(`<div class="r h acc center" data-cap="2" data-in="stamp" style="left:758px;width:186px;top:131px;height:188px;font-size:110px">?</div>`);
        [['A', T('2 万', '20,000'), 'var(--blue)'], ['B', T('10 万', '100,000'), 'var(--acc)']].forEach(([k, v, c], i) => H(`<div class="r card center h" data-cap="2" data-delay="${0.3 + i * 0.2}" style="left:${40 + i * 460}px;width:420px;top:430px;height:150px;font-size:56px;border-color:${c};border-width:3px">${k} · ${v}</div>`));
        H(`<div class="r h acc" data-cap="2" data-delay="0.8" style="left:0;right:0;top:670px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// every scene with invented sizes says so
function note(top, cap, t) {
  H(`<div class="r" data-cap="${cap}" data-delay="0.6" style="left:0;right:0;top:${top}px;text-align:center"><span class="chip" style="font-size:28px;color:var(--ink)">${T(t[0], t[1])}</span></div>`);
}
