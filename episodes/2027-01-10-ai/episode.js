// AI 工程师系统课 第 14 课 · 模型是无状态的：多轮对话其实每次都重发历史
// Facts checked 2027-01-01: Claude docs "Using the Messages API" (stateless, send the full history);
// OpenAI docs "Conversation state" (requests are independent; previous_response_id / Conversations API store state,
// and all previous input tokens in the chain are still billed as input). Code = Anthropic Python SDK.
window.EPISODE = {
  n: 14,
  scenes: [
    { title: ['刚说完名字，模型转头就忘', 'Told it my name. It forgot.'],
      cap: [['你刚告诉模型名字，它转头就忘了。', 'You just told the model your name, and it already forgot.'],
            {zh: '你再调一次接口，问它我叫什么，', en: 'You call the API again and ask for your name.', say_zh: '你再调一次接口问它我叫什么，'},
            ['它说不知道，因为这次没带前面那句话。', "It doesn't know: this call left out your last message."]],
      build() {
        box(0, 10, 300, ['第 1 次请求', 'Request 1'], 'var(--blue)', 0);
        msg(0, 85, 'u', ['我叫小林', "I'm Lin"], 0.1);
        msg(0, 190, 'a', ['你好，小林！', 'Hi, Lin!'], 0.7);
        box(1, 360, 300, ['第 2 次请求', 'Request 2'], 'var(--acc)', 0);
        msg(1, 435, 'u', ['我叫什么名字？', "What's my name?"], 0.4);
        msg(2, 540, 'a', ['抱歉，我不知道', "Sorry, I don't know"], 0, 'var(--red)');
        H(`<div class="r card center" data-cap="2" data-delay="1" data-in="stamp" style="left:0;right:0;top:710px;height:120px;border-color:var(--red);border-width:3px"><span class="h red" style="font-size:${T(42, 34)}px">${T('第 2 次请求里，没有“我叫小林”', 'Request 2 doesn\'t contain "I\'m Lin"')}</span></div>`);
      } },

    { title: ['模型只看得到这次的输入', 'It only sees this input'],
      cap: [['其实模型本身，不会记住上一次请求。', "The model itself doesn't remember your last request."],
            ['每次回答，它只能看到这次的输入。', 'For each answer, it can only see the current input.'],
            ['这种特点，就叫做无状态。', 'This property is called being stateless.']],
      build() {
        [['第 1 次', 'Request 1', '我叫小林', "I'm Lin", 10, 'var(--blue)'], ['第 2 次', 'Request 2', '我叫什么名字？', "What's my name?", 350, 'var(--acc)']].forEach(([z, e, mz, me, y, c], i) => {
          H(`<div class="r card" data-cap="0" data-delay="${i * 0.5}" data-in="left" ${i ? 'data-hl="1"' : ''} style="left:0;width:440px;top:${y}px;height:230px;border-color:${c};border-width:3px;padding:28px 32px">
            <div style="font-size:32px;font-weight:800;color:${c}">${T(z, e)}${T('的输入', ' input')}</div><div class="h" style="font-size:${T(44, 38)}px;margin-top:34px;white-space:nowrap">${T(mz, me)}</div></div>`);
          arrow(`M 455 ${y + 115} L 610 ${y + 115}`, c, i, i ? 0 : 0.9);
          H(`<div class="r card center" data-cap="${i}" data-delay="${i ? 0.5 : 1.2}" data-in="pop" style="left:640px;width:320px;top:${y + 35}px;height:160px;border-color:${c};border-width:3px"><span class="h" style="font-size:52px">${T('模型', 'Model')}</span></div>`);
        });
        H(`<div class="r center" data-cap="1" data-delay="1" style="left:0;right:0;top:268px;height:54px"><span style="font-size:${T(32, 30)}px;font-weight:800" class="yel">${T('✕ 两次请求之间，什么都没带过去', '✕ Nothing carries over between the two')}</span></div>`);
        H(`<div class="r card center" data-cap="2" data-in="stamp" style="left:0;right:0;top:640px;height:170px;gap:28px;border-color:var(--acc2);border-width:4px"><span class="h ok" style="font-size:${T(72, 68)}px">${T('无状态', 'Stateless')}</span>${T('<span style="font-size:42px;font-weight:800">stateless</span>', '')}</div>`);
      } },

    { title: ['那聊天软件为什么记得？', 'So why do chat apps remember?'],
      cap: [['可是聊天软件，明明记得前面的话。', 'But chat apps clearly remember what you said earlier.'],
            ['那是因为软件，把聊天记录存了下来，', "That's because the app saves the conversation."],
            ['你每次提问，它都带着历史一起发。', 'Each time you ask, it sends the history along.']],
      build() {
        H(`<div class="r card" data-cap="0" style="left:0;width:560px;top:10px;height:640px;border-width:3px;border-color:var(--blue)"><div style="padding:22px 30px;font-size:34px;font-weight:800" class="blue">${T('聊天软件', 'Chat app')}</div></div>`);
        const m = (cap, y, who, z, e, d, c) => H(`<div class="r card center" data-cap="${cap}" data-delay="${d}" data-in="pop" ${cap ? '' : 'data-hl="1"'} style="left:${who ? 110 : 30}px;width:420px;top:${y}px;height:110px;background:#0E1015;border-width:3px;border-color:${c}"><span style="font-weight:800;font-size:${T(38, 34)}px">${T(z, e)}</span></div>`);
        m(0, 100, 1, '我叫小林', "I'm Lin", 0.3, 'var(--yel)');
        m(0, 230, 0, '你好，小林！', 'Hi, Lin!', 0.6, 'var(--acc2)');
        m(0, 360, 1, '我叫什么名字？', "What's my name?", 0.9, 'var(--yel)');
        H(`<div class="r center" data-cap="1" data-delay="0.5" data-in="stamp" style="left:20px;width:520px;top:520px;height:90px"><span class="h blue" style="font-size:${T(38, 34)}px">${T('✓ 记录存在软件里', '✓ Saved by the app')}</span></div>`);
        arrow('M 575 300 L 705 300', 'var(--acc)', 2, 0);
        H(`<div class="r acc" data-cap="2" data-delay="0.2" style="left:562px;width:160px;top:215px;text-align:center;font-size:30px;font-weight:800">${T('发 3 条', 'sends 3')}</div>`);
        H(`<div class="r card center" data-cap="2" data-delay="0.5" data-in="pop" style="left:730px;width:230px;top:200px;height:200px;border-color:var(--acc);border-width:3px"><span class="h" style="font-size:48px">${T('模型', 'Model')}</span></div>`);
        H(`<div class="r card center" data-cap="2" data-delay="1.3" data-in="stamp" style="left:0;right:0;top:700px;height:120px;border-color:var(--acc2);border-width:3px"><span class="h ok" style="font-size:${T(44, 38)}px">${T('模型答：你叫小林', 'Model: "Your name is Lin"')}</span></div>`);
      } },

    { title: ['写成代码，就是一个列表', 'In code, it is just a list'],
      cap: [['写成代码，就是维护一个消息列表。', 'In code, you just maintain a list of messages.'],
            ['先加上用户的话，再发出整个列表。', "Add the user's message, then send the whole list."],
            ['等模型答完，把它的回答也加进列表。', 'When the model answers, add its reply to the list too.'],
            ['漏了这步，它下次就看不到自己的回答。', "Skip this, and next time it can't see its own reply."]],
      build() {
        const c = (cap, y, h, col, src, d, x = '') => H(`<div class="r card mono" data-cap="${cap}" data-delay="${d}" ${x} style="left:0;right:0;top:${y}px;height:${h}px;padding:22px 30px;font-size:28px;line-height:1.55;font-weight:500;border-color:${col};border-width:3px;white-space:nowrap">${code(src)}</div>`);
        c(0, 10, 90, 'var(--blue)', `messages = []`, 0);
        c(1, 125, 135, 'var(--yel)', `messages.append(\n    {"role": "user", "content": text})`, 0, 'data-type="0.6"');
        c(1, 285, 265, 'var(--acc)', `reply = client.messages.create(\n    model=MODEL,\n    max_tokens=1024,\n    messages=messages,\n)`, 0.9, 'data-type="1.2"');
        H(`<div class="r" data-cap="1" data-delay="2.1" data-in="left" style="left:${T(520, 480)}px;top:434px;font-size:30px;font-weight:800;color:var(--acc)">${T('← 整个列表都发', '← the whole list')}</div>`);
        c(2, 575, 180, 'var(--acc2)', `messages.append(\n    {"role": "assistant",\n     "content": reply.content})`, 0, 'data-type="0.6" data-hl="3"');
        H(`<div class="r center" data-cap="3" data-in="stamp" style="left:0;right:0;top:780px;height:80px"><span class="h red" style="font-size:${T(38, 32)}px">${T('漏了这步，历史里就没有模型的回答', "Skip it, and the history has no model replies")}</span></div>`);
      } },

    { title: ['聊得越久，发得越多', 'Longer chats send more'],
      cap: [['这样一来，第一轮只用发一条消息，', 'So in round one, you send just one message.'],
            ['第二轮要发三条，到第三轮就是五条。', 'Round two sends three, and round three sends five.'],
            ['聊得越久，每次要发的内容就越多。', 'The longer you chat, the more you send each time.']],
      build() {
        [1, 3, 5].forEach((n, i) => {
          const x = i * 330, cap = i ? 1 : 0, d = i === 2 ? 1.3 : 0, c = ['var(--blue)', 'var(--yel)', 'var(--acc)'][i];
          for (let k = 0; k < n; k++) { const u = k % 2 === 0;
            H(`<div class="r card center" data-cap="${cap}" data-delay="${d + k * 0.1}" data-in="drop" style="left:${x}px;width:300px;top:${500 - k * 95}px;height:80px;border-width:3px;border-color:${u ? 'var(--yel)' : 'var(--acc2)'}"><span style="font-size:32px;font-weight:800;color:${u ? 'var(--yel)' : 'var(--acc2)'}">${u ? T('用户', 'user') : T('模型', 'assistant')} ${Math.floor(k / 2) + 1}</span></div>`); }
          H(`<div class="r" data-cap="${cap}" data-delay="${d}" style="left:${x}px;width:300px;top:600px;text-align:center"><div style="font-size:34px;font-weight:800">${T(`第 ${i + 1} 轮`, `Round ${i + 1}`)}</div><div class="h" style="font-size:${T(58, 42)}px;color:${c};white-space:nowrap">${T(`发 ${n} 条`, `sends ${n}`)}</div></div>`);
        });
        H(`<div class="r card center" data-cap="2" data-in="pop" style="left:0;right:0;top:765px;height:95px;border-color:var(--acc);border-width:3px"><span class="h acc" style="font-size:${T(38, 34)}px">${T('每多聊一轮，就多带两条', 'Each extra round adds two messages')}</span></div>`);
        H(`<div class="r" data-cap="0" data-delay="0.8" style="left:0;right:0;top:20px;font-size:${T(28, 26)}px;font-weight:800">${T('一问一答算一轮，不算系统消息', '1 round = question + reply; no system message')}</div>`);
      } },

    { title: ['历史太长，会有两个问题', 'Long history, two problems'],
      cap: [{zh: '输入按 token 计费，历史也算在里面。', en: 'Input is billed by the token, and history counts too.', say_zh: '输入按token计费、历史也算在里面。'},
            ['上下文窗口也有上限，历史不能一直加。', "The context window has a limit, so history can't grow forever."],
            {zh: '所以聊久了，就得删掉或总结旧消息。', en: 'So in a long chat, you drop or summarize old messages.', say_zh: '所以聊得久了，就得删掉或总结旧消息。'}],
      build() {
        const seg = (x, w, y, c, t, cap, d, tc) => H(`<div class="r center" data-cap="${cap}" data-delay="${d}" data-in="left" style="left:${x}px;width:${w}px;top:${y}px;height:110px;border-radius:14px;background:${c};color:${tc || '#0E1015'};font-size:${T(34, 30)}px;font-weight:800;white-space:nowrap">${t}</div>`);
        H(`<div class="r h" data-cap="0" style="left:0;top:10px;font-size:${T(38, 36)}px">${T('一次请求的输入 token', 'Input tokens in one request')}</div>`);
        seg(0, 610, 80, 'var(--blue)', T('历史消息', 'History'), 0, 0.5);
        seg(622, 200, 80, 'var(--yel)', T('新问题', 'New'), 0, 0.2);
        H(`<div class="r" data-cap="0" data-delay="1" style="left:0;width:822px;top:205px;text-align:center;font-size:${T(34, 30)}px;font-weight:800">${T('两部分都计费', 'Both parts are billed')}</div>`);
        H(`<svg class="r" data-cap="1" data-draw="0.6" style="left:0;top:0;z-index:2" width="960" height="300"><path d="M 900 60 L 900 210" stroke="#FF6B6B" stroke-width="10" stroke-linecap="round" fill="none"/></svg>`);
        H(`<div class="r h red" data-cap="1" data-delay="0.3" data-in="stamp" style="right:0;width:330px;top:5px;text-align:right;font-size:${T(34, 30)}px">${T('窗口上限', 'Window limit')}</div>`);
        [['删掉最早的', 'Drop the oldest', 'var(--acc)'], ['把旧的总结成一段', 'Summarize the old', 'var(--acc2)']].forEach(([z, e, c], i) => {
          const y = 300 + i * 250;
          H(`<div class="r card" data-cap="2" data-delay="${i * 0.8}" style="left:0;right:0;top:${y}px;height:220px;border-color:${c};border-width:3px;padding:20px 30px"><div class="h" style="font-size:38px;color:${c}">${T(z, e)}</div></div>`);
          if (i === 0) H(`<div class="r center" data-cap="2" data-delay="0.3" style="left:30px;width:260px;top:${y + 88}px;height:110px;border-radius:14px;border:4px dashed var(--red);color:var(--red);font-size:${T(34, 30)}px;font-weight:800">${T('已删掉', 'dropped')}</div>`);
          else seg(30, 260, y + 88, 'var(--acc2)', T('一段总结', 'Summary'), 2, 1.1);
          seg(302, 300, y + 88, 'var(--blue)', T('最近的消息', 'Recent'), 2, 0.4 + i * 0.8);
          seg(614, 200, y + 88, 'var(--yel)', T('新问题', 'New'), 2, 0.5 + i * 0.8);
        });
        H(`<div class="r" data-cap="0" data-delay="1.2" style="left:0;right:0;top:805px;text-align:center"><span class="chip">${T('长度为示意', 'Lengths are illustrative')}</span></div>`);
      } },

    { title: ['接口替你存，也一样', 'Even if the API stores it'],
      cap: [['有些接口，能替你把对话存在服务端。', 'Some APIs can store the conversation on their servers.'],
            ['你只用传一个编号，不用自己重发历史。', 'You pass just an ID instead of resending the history.'],
            ['可是回答之前，历史还是要交给模型。', 'But before it answers, the model still gets the history.'],
            {zh: '所以这些历史，照样会占用输入 token。', en: 'So that history still uses up input tokens.', say_zh: '所以这些历史，照样会占用输入token。'}],
      build() {
        H(`<div class="r card center" data-cap="0" data-in="left" style="left:0;width:250px;top:150px;height:200px;border-color:var(--yel);border-width:3px"><span class="h yel" style="font-size:${T(42, 38)}px">${T('你的程序', 'Your app')}</span></div>`);
        H(`<div class="r card" data-cap="0" data-delay="0.3" style="left:490px;width:470px;top:20px;height:640px;border-color:var(--blue);border-width:3px;text-align:center;padding-top:24px"><div class="h blue" style="font-size:38px">${T('服务端', 'API server')}</div></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.8" data-in="pop" data-hl="2" style="left:530px;width:390px;top:150px;height:200px;border-color:var(--acc2);border-width:3px;background:#0E1015"><span class="h ok" style="font-size:${T(42, 36)}px">${T('存好的历史', 'Stored history')}</span></div>`);
        arrow('M 265 250 L 475 250', 'var(--yel)', 1, 0);
        H(`<div class="r yel" data-cap="1" data-delay="0.3" style="left:255px;width:230px;top:${T(145, 110)}px;text-align:center;font-size:${T(30, 28)}px;line-height:1.35;font-weight:800">${T('编号<br>+ 新问题', 'ID + new<br>question')}</div>`);
        arrow('M 725 360 L 725 455', 'var(--acc)', 2, 0);
        H(`<div class="r card center" data-cap="2" data-delay="0.5" data-in="pop" style="left:530px;width:390px;top:480px;height:140px;border-color:var(--acc);border-width:3px;background:#0E1015"><span class="h" style="font-size:46px">${T('模型', 'Model')}</span></div>`);
        H(`<div class="r acc" data-cap="2" data-delay="0.3" style="left:500px;width:205px;top:388px;text-align:right;font-size:${T(30, 28)}px;font-weight:800">${T('历史 + 问题', 'all of it')}</div>`);
        H(`<div class="r card center" data-cap="3" data-in="stamp" style="left:0;right:0;top:710px;height:125px;border-color:var(--acc);border-width:3px"><span class="h acc" style="font-size:${T(42, 34)}px">${T('不用重发，但 token 照样算', 'No resending, but the tokens still count')}</span></div>`);
      } },

    { title: ['一张图记住', 'The whole idea in one picture'],
      cap: [{zh: '所以模型能接着聊，靠的是重新看历史。', en: 'So the model can keep chatting because it rereads the history.', say_zh: '所以模型能接着聊靠的是重新看历史。'},
            ['带哪些历史、带多少，由你的程序决定。', 'Which history to include, and how much, is up to your app.']],
      build() {
        [['模型', 'Model', '无状态，只看这次的输入', 'stateless, sees only this input', 'var(--blue)'],
         ['历史', 'History', '每一轮都要重新交给模型', 'given to the model again each round', 'var(--acc2)'],
         ['代价', 'Cost', '越聊越长，token 越多', 'longer chats use more tokens', 'var(--yel)'],
         ['程序', 'Your app', '决定历史保留、删掉还是总结', 'keeps, drops or summarizes history', 'var(--acc)']].forEach(([z, e, dz, de, c], i) => {
          H(`<div class="r card" data-cap="${i === 3 ? 1 : 0}" data-delay="${i === 3 ? 0 : i * 0.5}" data-in="left" style="left:0;right:0;top:${20 + i * 200}px;height:170px;display:grid;grid-template-columns:${T(190, 240)}px 1fr;align-items:center;gap:20px;padding:0 36px;border-color:${c};border-width:3px">
            <div class="h" style="font-size:${T(56, 46)}px;color:${c};white-space:nowrap">${T(z, e)}</div><div style="font-size:${T(40, 34)}px;font-weight:800">${T(dz, de)}</div></div>`);
        });
      } },

    { title: ['下一课', 'Next lesson'],
      cap: [['下一课聊聊，同一个问题为什么答案会变。', 'Next lesson: why the same question can get different answers.']],
      build() {
        H(`<div class="r card" data-cap="0" data-in="pop" style="left:40px;right:40px;top:80px;height:680px;border-color:var(--acc);border-width:3px;text-align:center;padding-top:50px">
          <div style="font-size:34px;font-weight:800">${T('第 15 课', 'Lesson 15')}</div>
          <div class="h acc" style="font-size:${T(76, 72)}px;margin-top:20px">temperature</div><div class="h" style="font-size:${T(52, 46)}px;margin-top:8px">${T('和采样参数', 'and sampling')}</div></div>`);
        H(`<div class="r card center" data-cap="0" data-delay="0.6" style="left:90px;width:780px;top:450px;height:100px;border-color:var(--yel);border-width:3px;background:#0E1015"><span class="h yel" style="font-size:38px">${T('同一个问题', 'Same question')}</span></div>`);
        ['A', 'B'].forEach((k, i) => H(`<div class="r card center" data-cap="0" data-delay="${1.1 + i * 0.5}" data-in="pop" style="left:${90 + i * 400}px;width:380px;top:590px;height:110px;border-color:var(--blue);border-width:3px;background:#0E1015"><span class="h blue" style="font-size:38px">${T('回答', 'Answer')} ${k}</span></div>`));
      } },

    { title: ['考考你', 'Quick quiz'],
      cap: [['考考你，一问一答算一轮，历史全带上。', 'Quick quiz: a question plus a reply is one round. Keep it all.'],
            ['到第四轮提问时，总共要发几条消息？', 'When you ask in round four, how many messages do you send?'],
            ['是一条还是七条？评论区告诉我。', 'One, or seven? Tell me in the comments.']],
      build() {
        [1, 2, 3, 4].forEach((n, i) => {
          const x = i * 245, last = i === 3, k = last ? 1 : 0;
          H(`<div class="r" data-cap="${k}" data-delay="${last ? 0 : i * 0.3}" style="left:${x}px;width:225px;top:20px;text-align:center;font-size:34px;font-weight:800">${T(`第 ${n} 轮`, `Round ${n}`)}</div>`);
          H(`<div class="r card center" data-cap="${k}" data-delay="${last ? 0.2 : i * 0.3}" data-in="pop" style="left:${x}px;width:225px;top:85px;height:110px;border-width:3px;border-color:var(--yel)"><span class="h yel" style="font-size:36px">${T('提问', 'Question')}</span></div>`);
          H(`<div class="r card center" data-cap="${k}" data-delay="${last ? 0.5 : 0.15 + i * 0.3}" data-in="pop" style="left:${x}px;width:225px;top:215px;height:110px;border-width:3px;border-color:${last ? 'var(--red)' : 'var(--acc2)'};${last ? 'border-style:dashed' : ''}"><span class="h ${last ? 'red' : 'ok'}" style="font-size:36px">${last ? T('还没答', 'not yet') : T('回答', 'Reply')}</span></div>`);
        });
        H(`<div class="r" data-cap="0" data-delay="1.2" style="left:0;right:0;top:350px;text-align:center"><span class="chip">${T('自己带全部历史，不算系统消息', 'You send the full history; no system message')}</span></div>`);
        [['A', '1 条', '1 message', 'var(--blue)'], ['B', '7 条', '7 messages', 'var(--acc)']].forEach(([k, z, e, c], i) => H(`<div class="r card center h" data-cap="2" data-delay="${i * 0.3}" data-in="pop" style="left:${i * 490}px;width:470px;top:470px;height:160px;font-size:${T(60, 48)}px;border-color:${c};border-width:3px">${k} · ${T(z, e)}</div>`));
        H(`<div class="r h acc" data-cap="2" data-delay="0.8" style="left:0;right:0;top:700px;text-align:center;font-size:${T(52, 46)}px">${T('答案评论区见 ↓', 'Answer in the comments ↓')}</div>`);
      } },
  ],
};

// scene 1: a request frame and its chat lines (user on the right, model on the left)
function box(cap, y, h, t, c, d) {
  H(`<div class="r card" data-cap="${cap}" data-delay="${d}" style="left:0;right:0;top:${y}px;height:${h}px;border-color:${c};border-width:3px;padding:18px 30px"><div style="font-size:32px;font-weight:800;color:${c}">${T(t[0], t[1])}</div></div>`);
}
function msg(cap, y, who, t, d, c) {
  const u = who === 'u', col = c || (u ? 'var(--yel)' : 'var(--acc2)');
  H(`<div class="r card center" data-cap="${cap}" data-delay="${d}" data-in="${u ? 'right' : 'left'}" style="${u ? 'right' : 'left'}:30px;width:560px;top:${y}px;height:92px;background:#0E1015;border-width:3px;border-color:${col}"><span style="font-size:${T(42, 38)}px;font-weight:800;white-space:nowrap">${T(t[0], t[1])}</span></div>`);
}
// straight arrow with a drawn head, either horizontal or vertical
function arrow(p, c, cap, d) {
  const [x1, y1, x2, y2] = p.match(/\d+/g).map(Number), v = x1 === x2;
  const head = v ? `M ${x2 - 16} ${y2 - 18} L ${x2} ${y2} L ${x2 + 16} ${y2 - 18}` : `M ${x2 - 18} ${y2 - 16} L ${x2} ${y2} L ${x2 - 18} ${y2 + 16}`;
  H(`<svg class="r" data-cap="${cap}" data-delay="${d}" data-draw="0.6" style="left:0;top:0" width="960" height="900"><path d="${p}" stroke="${c}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="${head}" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`);
}
