(function(){
  'use strict';
  const KEY='java_action_save_v1';
  const $=(s,r)=>(r||document).querySelector(s);
  const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const today=()=>new Date().toISOString().slice(0,10);
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const books=window.JAVA_BOOKS, allQ=window.JAVA_QUESTIONS.concat(window.JAVA_EXTRA_QUESTIONS||[],window.JAVA_REAL_QUESTIONS||[],window.JAVA_REAL2_QUESTIONS||[],window.JAVA_PPT_QUESTIONS||[]);

  function fresh(){
    return {xp:0,coins:0,dailyDone:0,date:today(),streak:0,lastActive:'',answers:{},favorites:[],
      operators:[0],selectedOp:0,gear:[0,0,0],book:'basic',mode:'today',seen:0,correct:0,draws:0};
  }
  let save;
  try{save=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){save=fresh()}
  if(save.date!==today()){save.dailyDone=0;save.date=today()}
  if(!books.some(b=>b.id===save.book))save.book=books[0].id;
  const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
  const level=()=>Math.floor(save.xp/100)+1;
  const xpIn=()=>save.xp%100;

  let page='study', mode='today', session=null, toastTimer=null;
  const tips=['先把基础打牢，再进战场写真正的代码。','答错的题会留到下一轮，别急着跳过。','代码补全要看清上下文，别只背答案。','每天 20 题，连续打卡比一次刷很多更有效。','看懂输出，比记住语法更重要。'];

  function toast(msg){
    const old=$('.toast'); if(old)old.remove();
    const d=document.createElement('div'); d.className='toast'; d.textContent=msg; document.body.appendChild(d);
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>d.remove(),2200);
  }
  function gain(xp,coin){save.xp+=xp;save.coins+=coin;save.seen++;persist()}

  function bookName(id){const b=books.find(x=>x.id===id);return b?b.name:id}
  function poolFor(m){
    if(m==='wrong'){const ids=Object.keys(save.answers).filter(k=>save.answers[k].wrong>0&&save.answers[k].lastRight!==true);return allQ.filter(q=>ids.includes(q.id))}
    if(m==='fav')return allQ.filter(q=>save.favorites.includes(q.id));
    if(m==='today'){
      const due=allQ.filter(q=>save.answers[q.id]&&save.answers[q.id].wrong>0);
      const freshQ=allQ.filter(q=>!save.answers[q.id]);
      return shuffle(due).concat(shuffle(freshQ)).slice(0,10);
    }
    if(m==='fill')return allQ.filter(q=>q.type==='fill');
    if(m==='output')return allQ.filter(q=>q.type==='output');
    if(m==='choice')return allQ.filter(q=>q.type==='choice');
    return allQ.filter(q=>q.book===save.book);
  }
  function start(m){
    mode=m; const list=poolFor(m);
    if(!list.length){toast('这里暂时没有题目');return}
    session={list:shuffle(list).slice(0,10),i:0,results:[],answered:false};
    page='study'; setActiveNav(); render();
  }
  function setActiveNav(){
    $$('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
    $$('.status-actions button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  }

  function renderSide(){
    const s=$('#side');
    if(session&&session.i<session.list.length){
      const q=session.list[session.i];
      s.innerHTML=`<h2 class="side-title">行动进度</h2>
        <div class="goal"><div class="goal-label">本轮进度</div>
        <div class="goal-num">${session.i+1}<small> / ${session.list.length}</small></div>
        <div class="progress-line"><i style="width:${(session.i/session.list.length)*100}%"></i></div></div>
        <div class="side-mini"><b>当前模式：</b>${modeName(mode)}<br><b>题库：</b>${bookName(q.book)}<br><b>本题类型：</b>${typeName(q.type)}<br><br>
        <span class="hint">答对的题 +12 XP / +3 哈弗币；答错 +8 XP，但会进入错题本。</span></div>
        <button class="cta" data-act="quit">结束本轮</button>`;
      return;
    }
    const due=allQ.filter(q=>save.answers[q.id]&&save.answers[q.id].wrong>0).length;
    const days=['11/28','11/29','11/30','12/01','12/02','12/03','12/04'];
    s.innerHTML=`<h2 class="side-title">今日总目标</h2>
      <div class="goal-label">所有题库合计 / 不同题目</div>
      <div class="goal-num">${String(Math.min(save.dailyDone,20)).padStart(2,'0')}<small> / 20</small></div>
      <div class="streak">${days.map((d,i)=>`<i class="${i===6?'on':''}">${d.slice(5)}</i>`).join('')}</div>
      <div class="goal-label">连续 0 天 · 累计 ${save.seen} 题</div>
      <div class="side-mini"><b>错题待复习：</b>${due} 题<br><b>收藏题目：</b>${save.favorites.length} 题<br><b>今日完成：</b>${save.dailyDone} 题</div>
      <button class="cta" data-act="start-today">学习新题 · 10 题</button>
      <button class="cta secondary" style="margin-top:8px" data-act="start-wrong">复习错题 · ${due} 题</button>`;
  }
  const modeName=m=>({'today':'今日计划','wrong':'错题复习','fav':'收藏练习','fill':'代码补全','output':'看码选输出','choice':'看题选码','book':'指定题库'}[m]||m);
  const typeName=t=>({'fill':'代码补全','output':'看码选输出','choice':'看题选码'}[t]||t);

  function renderPage(){
    const p=$('#page');
    if(page==='study')return renderStudy(p);
    if(page==='base')return renderBase(p);
    if(page==='library')return renderLibrary(p);
    if(page==='operator')return renderOperator(p);
    if(page==='gear')return renderGear(p);
    if(page==='review')return renderReview(p);
    if(page==='rank')return renderRank(p);
    if(page==='wallet')return renderWallet(p);
    if(page==='notes')return renderNotes(p);
  }
  function render(){
    $('#level').textContent=String(level()).padStart(2,'0');
    $('#xpText').textContent=`${xpIn()} / 100 XP`;
    $('#xpFill').style.width=xpIn()+'%';
    $('#coins').textContent=save.coins;
    $('#footDone').textContent=save.dailyDone+' 题';
    $('#directorTip').textContent=tips[save.dailyDone%tips.length];
    setActiveNav(); renderSide(); renderPage();
  }

  function renderStudy(p){
    const book=books.find(b=>b.id===save.book);
    if(session&&session.i<session.list.length){
      const q=session.list[session.i];
      let code=esc(q.code);
      if(q.type==='fill')code=code.replace('___','<span class="blank">___</span>');
      const opts=q.options.map((o,i)=>{
        let cls='';
        if(session.answered){if(i===q.answer)cls=' right';else if(i===session.picked)cls=' wrong'}
        return `<button class="option${cls}" data-opt="${i}"><span class="key">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`;
      }).join('');
      p.innerHTML=`<h1>学习中心</h1><div class="sub">${modeName(mode)} · ${book.name} · 第 ${session.i+1}/${session.list.length} 题</div>
        <div class="qcard"><div class="qhead"><span class="qtype">${typeName(q.type)}</span><span class="qid">${esc((q.source||'').startsWith('在线') || (q.source||'').startsWith('扩展') ? q.source : '课件 ' + (q.source||''))} · ${bookName(q.book)}</span></div>
        <div class="qprompt">${esc(q.prompt)}</div><pre class="code">${code}</pre>
        <div class="options">${opts}</div>
        ${session.answered?`<div class="explain"><b>${session.picked===q.answer?'✓ 回答正确':'✗ 正确答案：'+'ABCD'[q.answer]}</b><br>${esc(q.explain)}</div>`:''}
        <div class="qfooter">${session.answered?`<button class="btn" data-act="next">${session.i===session.list.length-1?'查看结果':'下一题'}</button>`:'<span class="hint">选择一个答案后自动判定</span>'}
        <button class="btn secondary" data-act="fav">${save.favorites.includes(q.id)?'★ 已收藏':'☆ 收藏本题'}</button></div></div>`;
      return;
    }
    if(session&&session.i>=session.list.length){return renderResults(p)}
    const tabs=[['today','今日计划'],['fill','代码补全'],['output','看码选输出'],['choice','看题选码'],['wrong','错题复习'],['fav','收藏练习']];
    p.innerHTML=`<h1>学习中心</h1><div class="sub">选择模式，进入战场。</div>
      <div class="row"><span class="book-chip">当前题库 <b>${book.name}</b> · ${allQ.filter(q=>q.book===save.book).length} 题</span>
      <button class="btn secondary" data-act="library">切换题库</button></div>
      <div class="tabs">${tabs.map(([k,n])=>`<button data-mode="${k}" class="${mode===k?'active':''}">${n}</button>`).join('')}</div>
      <div class="card"><h3>${modeName(mode)}</h3>
      <p>按当前题库出题，每轮 10 题。看代码选输出、补全关键代码、根据描述选择实现，答错的题会自动进入错题本，下一轮优先复习。</p>
      <div class="progress-line"><i style="width:${Math.min(100,save.dailyDone/20*100)}%"></i></div>
      <p>今日已完成 ${save.dailyDone} / 20 题</p>
      <button class="btn" data-act="start-${mode}">开始 · 10 题</button></div>`;
  }
  function renderResults(p){
    const right=session.results.filter(r=>r.ok).length, total=session.list.length;
    const wrong=session.results.filter(r=>!r.ok);
    p.innerHTML=`<h1>本轮复盘</h1><div class="sub">${modeName(mode)} · ${bookName(session.list[0].book)}</div>
      <div class="card"><h3>正确 ${right} / ${total}</h3>
      <div class="progress-line"><i style="width:${right/total*100}%"></i></div>
      <p>获得 ${right*12+(total-right)*8} XP · ${right*3} 哈弗币。错过的题已重点标记，会留到下一轮。</p>
      <div class="qfooter"><button class="btn" data-act="again">再来一轮</button><button class="btn secondary" data-act="quit">返回学习中心</button></div></div>
      <h3 style="margin-top:20px">题目回顾</h3>
      <div class="grid2">${session.results.map(r=>`<div class="card"><span class="tag ${r.ok?'':'locked'}">${r.ok?'✓ 正确':'✗ 错误'}</span>
        <b>${esc(r.q.prompt)}</b><p>${esc(r.q.code).split('\n')[0]}</p><p>正确答案：${'ABCD'[r.q.answer]}</p></div>`).join('')}</div>`;
  }

  function renderBase(p){
    p.innerHTML=`<h1>行动基地</h1><div class="sub">按课件章节选择战区，进入对应例题题库。</div><div class="grid2">
      ${books.map((b,i)=>`<div class="card click" data-book="${b.id}"><span class="tag ${level()>=Math.floor(i/3)+1?'':'locked'}">${level()>=Math.floor(i/3)+1?'已解锁':'Lv.'+(Math.floor(i/3)+1)+' 解锁'}</span>
        <h3>${String(i+1).padStart(2,'0')} / ${b.name}</h3><p>${b.desc}</p><p>例题：${allQ.filter(q=>q.book===b.id).length} 道</p>
        <div class="progress-line"><i style="width:${Math.min(100,Math.round(allQ.filter(q=>q.book===b.id&&save.answers[q.id]&&save.answers[q.id].lastRight).length/allQ.filter(q=>q.book===b.id).length*100))}%"></i></div></div>`).join('')}</div>`;
  }
  function renderLibrary(p){
    p.innerHTML=`<h1>题库仓库</h1><div class="sub">共 ${allQ.length} 道 Java 题目，选择当前题库。</div><div class="grid2">
      ${books.map((b,i)=>`<div class="card click" data-selectbook="${b.id}"><span class="tag" style="color:${b.color}">${save.book===b.id?'使用中':''}</span>
      <h3>${String(i+1).padStart(2,'0')} / ${b.name}</h3><p>${b.desc}</p><p>题目 ${allQ.filter(q=>q.book===b.id).length} · 掌握度 ${Math.min(100,Math.round(allQ.filter(q=>q.book===b.id&&save.answers[q.id]&&save.answers[q.id].lastRight).length/allQ.filter(q=>q.book===b.id).length*100))}%</p>
      <div class="progress-line"><i style="width:${Math.min(100,Math.round(allQ.filter(q=>q.book===b.id&&save.answers[q.id]&&save.answers[q.id].lastRight).length/allQ.filter(q=>q.book===b.id).length*100))}%"></i></div></div>`).join('')}</div>`;
  }
  function renderOperator(p){
    const names=['红狼','牧羊人','露娜','骇爪','蜂医','威龙','野火'];
    p.innerHTML=`<h1>特战干员</h1><div class="sub">每抽 30 哈弗币 · 40 抽保底 · 选择干员出战</div>
      <div class="row" style="margin-bottom:14px"><button class="btn" data-act="recruit">干员招募 · 30 币</button><span class="hint">已拥有 ${save.operators.length} / 7 · 已抽 ${save.draws} 次</span></div>
      <div class="ops">${names.map((n,i)=>`<div class="op ${save.operators.includes(i)?'':'locked'} ${save.selectedOp===i?'selected':''}" data-op="${i}">
        <img src="assets/operator-0${i+1}.jpg" alt="${n}"><div class="opname">${save.operators.includes(i)?n:'未解锁'}</div></div>`).join('')}</div>
      <div class="card" style="margin-top:16px"><h3>${names[save.selectedOp]}</h3><p>战术技能：代码补全命中时额外 +2 XP。选择干员后可看入场动作。</p><button class="btn secondary" data-act="demo">演示动作</button></div>`;
  }
  function renderGear(p){
    const items=[['强化弹药','普通选择题命中 +2 XP'],['防护装甲','答错时少扣 1 点连续记录'],['战术电池','代码补全命中 +2 哈弗币']];
    const support=['战术补给','战地急救','火力支援','装甲掩护'];
    p.innerHTML=`<h1>战备配置</h1><div class="sub">改装与支援组，用哈弗币强化学习收益。</div><div class="grid3">
      ${items.map((it,i)=>`<div class="card"><span class="tag">R${save.gear[i]}</span><h3>0${i+1} / ${it[0]}</h3><p>${it[1]}</p>
      <p>等级 ${save.gear[i]} / 3</p><button class="btn secondary" data-gear="${i}">改装 / 升级 · ${30*(save.gear[i]+1)} 币</button></div>`).join('')}</div>
      <h3 style="margin-top:20px">支援组</h3><div class="grid3">
      ${support.map((s,i)=>`<div class="card"><span class="tag ${save.correct>=(i+1)*10?'':'locked'}">${save.correct>=(i+1)*10?'已编入':(i+1)*10+' 正确解锁'}</span><h3>${s}</h3><p>累计答对题数达到 ${(i+1)*10} 解锁。</p></div>`).join('')}</div>`;
  }
  function renderReview(p){
    const wrong=allQ.filter(q=>save.answers[q.id]&&save.answers[q.id].wrong>0);
    p.innerHTML=`<h1>复习排期</h1><div class="sub">错过的题会保留标记，答对后仍会优先复习。</div>
      ${wrong.length?`<div class="grid2">${wrong.map(q=>`<div class="card"><span class="tag">错 ${save.answers[q.id].wrong} 次</span><h3>${esc(q.prompt)}</h3><p>${esc(q.code).split('\n')[0]}</p><p>${bookName(q.book)} · ${typeName(q.type)}</p></div>`).join('')}</div>`:'<div class="card"><h3>暂无错题</h3><p>答错的题目会显示在这里。</p></div>'}`;
  }
  function renderRank(p){
    const board=[['沉舟侧畔',3180],['Java 小王子',2740],['码上行动',2110],['晨间编译',1650],['夜航船',980]];
    const me=['我',save.xp];board.push(me);board.sort((a,b)=>b[1]-a[1]);
    p.innerHTML=`<h1>排行榜</h1><div class="sub">本地累计学习 XP 排名（离线演练）。</div>
      <div class="card">${board.map((r,i)=>`<div class="review-item"><b>#${i+1}</b>　${esc(r[0])}　<span style="float:right">${r[1]} XP</span></div>`).join('')}</div>`;
  }
  function renderWallet(p){
    p.innerHTML=`<h1>成长与钱包</h1><div class="sub">本地存档，数据保存在这台设备。</div><div class="grid2">
      <div class="card"><h3>学习等级 Lv.${level()}</h3><p>累计 XP：${save.xp}</p><p>当前等级进度：${xpIn()} / 100</p></div>
      <div class="card"><h3>哈弗币 ${save.coins}</h3><p>用于干员招募与战备改装。</p></div>
      <div class="card"><h3>累计答题 ${save.seen}</h3><p>答对 ${save.correct} · 今日 ${save.dailyDone}</p></div>
      <div class="card"><h3>题库掌握</h3><p>${allQ.filter(q=>save.answers[q.id]&&save.answers[q.id].lastRight).length} / ${allQ.length} 题答对过</p></div></div>`;
  }
  function renderNotes(p){
    p.innerHTML=`<h1>版本说明</h1><div class="sub">Java-action v1.0 · 本地网页版</div><div class="card">
      <h3>玩法</h3><p>沿用《刘晓艳行动》的画面风格与闯关节奏，将英语词书替换为 Java 编程题库：看码选输出、看题选码、代码补全、错题复习。</p>
      <h3 style="margin-top:14px">数据</h3><p>共 ${allQ.length} 题，覆盖基础语法、面向对象、集合、异常、并发、JVM 与算法。进度保存在浏览器本地存储。</p>
      <h3 style="margin-top:14px">说明</h3><p>本项目为学习演示作品，与原游戏无隶属关系；素材仅用于本地学习界面还原。</p></div>`;
  }

  function answer(i){
    if(!session||session.answered)return;
    const q=session.list[session.i]; session.picked=i; session.answered=true;
    const ok=i===q.answer;
    const a=save.answers[q.id]||{wrong:0,right:0};
    if(ok){a.right++;a.lastRight=true;save.correct++}else{a.wrong++;a.lastRight=false}
    save.answers[q.id]=a; save.dailyDone++;
    const gearBonus=save.gear[1]?1:0;
    gain(ok?(12+gearBonus):8,ok?(3+(save.gear[2]&&q.type==='fill'?2:0)):0);
    session.results.push({q,ok}); persist(); render();
  }
  function recruit(){
    if(save.coins<30){toast('哈弗币不足，先去答题吧');return}
    save.coins-=30;save.draws++;
    let got=-1;
    const left=allQ.length&&[0,1,2,3,4,5,6].filter(i=>!save.operators.includes(i));
    if(left.length&&(save.draws%40===0||Math.random()<0.25))got=left[Math.floor(Math.random()*left.length)];
    if(got>=0){save.operators.push(got);save.selectedOp=got;toast('招募成功：'+['红狼','牧羊人','露娜','骇爪','蜂医','威龙','野火'][got])}else{const back=Math.random()<.05?300:[3,6,9][Math.floor(Math.random()*3)];save.coins+=back;toast('返还 '+back+' 哈弗币')}
    persist();render();
  }

  document.addEventListener('click',e=>{
    const t=e.target.closest('button,[data-book],[data-selectbook],[data-op],[data-mode],[data-gear]');
    if(!t)return;
    if(t.dataset.page){page=t.dataset.page;session=null;render();return}
    if(t.dataset.mode){mode=t.dataset.mode;render();return}
    if(t.dataset.opt!==undefined){answer(Number(t.dataset.opt));return}
    if(t.dataset.book){save.book=t.dataset.book;mode='book';persist();start('book');return}
    if(t.dataset.selectbook){save.book=t.dataset.selectbook;page='study';mode='book';persist();render();return}
    if(t.dataset.op!==undefined){const i=Number(t.dataset.op);if(save.operators.includes(i)){save.selectedOp=i;persist();render()}else toast('该干员尚未解锁');return}
    if(t.dataset.gear!==undefined){const i=Number(t.dataset.gear),cost=30*(save.gear[i]+1);if(save.gear[i]>=3){toast('已满级');return}if(save.coins<cost){toast('哈弗币不足');return}save.coins-=cost;save.gear[i]++;persist();render();return}
    const a=t.dataset.act;
    if(!a)return;
    if(a.startsWith('start-')){start(a.slice(6));return}
    if(a==='next'){session.i++;session.answered=false;session.picked=null;render();return}
    if(a==='quit'){session=null;page='study';render();return}
    if(a==='again'){start(mode);return}
    if(a==='fav'&&session){const q=session.list[session.i];const i=save.favorites.indexOf(q.id);if(i>=0)save.favorites.splice(i,1);else save.favorites.push(q.id);persist();render();return}
    if(a==='recruit'){recruit();return}
    if(a==='demo'){toast(['红狼 · 战术突入','牧羊人 · 防线展开','露娜 · 侦查标记','骇爪 · 入侵协助','蜂医 · 战地急救','威龙 · 火力压制','野火 · 燃烧压制'][save.selectedOp]);return}
    if(a==='library'){page='library';render()}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){if(session){session=null;page='study';render()}else{page='study';render()}}
    if(e.key==='F11'){e.preventDefault();if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen&&document.exitFullscreen()}
  });
  const bgm=$('#bgm'); let musicOn=true;
  const tryPlay=()=>{if(musicOn&&bgm&&bgm.paused)bgm.play().catch(()=>{})};
  document.addEventListener('click',tryPlay,true);
  tryPlay();
  $('#musicBtn').addEventListener('click',e=>{
    musicOn=!musicOn;
    if(musicOn){tryPlay();e.currentTarget.textContent='🎵 音乐：开';toast('背景音乐已开启')}
    else{bgm.pause();e.currentTarget.textContent='🎵 音乐：关';toast('背景音乐已关闭')}
  });
  $('#voiceBtn').addEventListener('click',()=>toast('离线词音已替换为 Java 术语朗读（演示）'));
  $('#soundBtn').addEventListener('click',()=>toast('声音设置：已开启'));
  $('#fxBtn').addEventListener('click',e=>{e.target.textContent=e.target.textContent.includes('标准')?'动效：简洁':'动效：标准'});

  render();
})();
