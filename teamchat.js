/* شات الفريق - بكالوريا بلس
   الرسائل بتتخزن وتتقري من السيرفر بس (team_chat_send / team_chat_list / team_chat_peek)
   والدوال دي بتتأكد إن الطالب عضو في الفريق، فمفيش حد بيشوف شات فريق تاني. */
(function () {
  var BP = window.BP, A = window.A;
  if (!BP || !A || !BP.screens) return;
  var esc = BP.esc;
  var chat = null, chatMax = 0, teamCode = '', chatErr = '', timer = null, sending = false, badgeN = 0;
  var replyTo = null, emoOpen = false;

  function tmin(ts) {
    try {
      var d = new Date(ts);
      if (isNaN(d.getTime())) return '';
      var h = d.getHours(), mm = ('0' + d.getMinutes()).slice(-2), ap = h < 12 ? 'ص' : 'م';
      return (h % 12 || 12) + ':' + mm + ' ' + ap;
    } catch (e) { return ''; }
  }
  function seenGet() {
    try { var o = JSON.parse(localStorage.getItem('tmseen') || 'null'); return o && o.c ? o : { c: '', id: 0 }; }
    catch (e) { return { c: '', id: 0 }; }
  }
  function seenSet(c, id) { try { localStorage.setItem('tmseen', JSON.stringify({ c: c, id: id })); } catch (e) {} }
  function unreadOf(c, max) { var s = seenGet(); if (!c || s.c !== c) return max; return Math.max(0, max - s.id); }
  function scrollEnd() { var el = document.getElementById('tmchat'); if (el) el.scrollTop = el.scrollHeight; }
  function stopChat() { if (timer) { clearInterval(timer); timer = null; } }

  async function loadChat(mark) {
    try {
      var r = await BP.db.rpc('team_chat_list', { after_id: 0, lim: 60 });
      if (!r || r.ok === false) {
        chat = []; chatMax = 0;
        chatErr = (r && r.e === 'noteam') ? '' : 'مش قادر أجيب الرسائل.';
      } else {
        chat = (r.msgs || []).slice().reverse();
        chatMax = +r.max || 0;
        teamCode = r.c || teamCode;
        chatErr = '';
        if (mark && teamCode) { seenSet(teamCode, chatMax); badgeN = 0; }
      }
    } catch (e) { chatErr = 'مش قادر أجيب الرسائل.'; }
    if (mark) { BP.rerender(); setTimeout(scrollEnd, 30); }
  }

  function startChat() {
    if (timer) return;
    if (!chat) loadChat(true);
    timer = setInterval(function () {
      if (document.hidden) return;
      if (location.hash.indexOf('#/teams') !== 0) { stopChat(); return; }
      loadChat(true);
    }, 10000);
  }

  async function peekBadge() {
    try {
      var st = seenGet();
      var r = await BP.db.rpc('team_chat_peek', { after_id: st.id || 0 });
      if (!r || r.ok !== true) { badgeN = 0; return; }
      teamCode = r.c || teamCode;
      badgeN = (st.c && st.c === r.c) ? (+r.unread || 0) : (+r.n || 0);
      BP.rerender();
    } catch (e) {}
  }

  A.tmSay = async function () {
    var el = BP.$('tmmsg'), v = ((el && el.value) || '').trim();
    if (!v || sending) return;
    sending = true;
    try {
      var r = await BP.db.rpc('team_chat_send', { body: v, reply_id: replyTo ? replyTo.id : null });
      if (r && r.ok === false) chatErr = r.e === 'empty' ? 'اكتب رسالة الأول.' : 'مش قادر أبعت دلوقتي.';
      else { chatErr = ''; if (el) el.value = ''; replyTo = null; }
    } catch (e) { chatErr = 'مش قادر أبعت، جرّب تاني.'; }
    sending = false;
    await loadChat(true);
  };

  A.tmReply = function (id) {
    var v = (BP.$('tmmsg') || {}).value || '';
    if (!id) replyTo = null;
    else {
      var m = (chat || []).find(function (x) { return x.id === id; });
      replyTo = m ? { id: m.id, n: m.n || 'طالب', t: String(m.b || '').slice(0, 60) } : null;
    }
    BP.rerender();
    var t = BP.$('tmmsg'); if (t) { t.value = v; t.focus(); }
  };
  A.tmEmoTgl = function () { var v = (BP.$('tmmsg') || {}).value || ''; emoOpen = !emoOpen; BP.rerender(); var t = BP.$('tmmsg'); if (t) { t.value = v; t.focus(); } };
  A.tmEmoAdd = function (e) { var t = BP.$('tmmsg'); if (!t) return; t.value = (t.value + e).slice(0, 1000); t.focus(); };
  A.tmDel = async function (id) {
    if (!confirm('تمسح الرسالة؟')) return;
    try {
      var r = await BP.db.rpc('team_chat_del', { msg_id: id });
      if (r && r.ok === false) chatErr = r.e === 'denied' ? 'مش مسموح تمسح الرسالة دي.' : 'مش قادر أمسح دلوقتي.';
      else chatErr = '';
    } catch (e) { chatErr = 'مش قادر أمسح دلوقتي.'; }
    await loadChat(true);
  };
  function chatHtml() {
    var h = '<div class="card" style="margin-top:10px"><h3>شات الفريق</h3>';
    if (chatErr) h += '<div class="hint" style="margin-bottom:8px">' + esc(chatErr) + '</div>';
    h += '<div id="tmchat" style="max-height:320px;overflow:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:10px">';
    h += (chat && chat.length) ? chat.map(function (m) {
      var q = m.rid ? '<div style="font-size:11px;opacity:.8;border-inline-start:3px solid currentColor;padding-inline-start:6px;margin-bottom:4px"><b>' + esc(m.rn || 'رسالة') + '</b>: ' + esc(m.rt || '') + '</div>' : '';
      var acts = '<div style="display:flex;gap:6px;margin-top:4px;font-size:11px">' +
        '<button class="chip" style="font-size:11px;padding:2px 8px" onclick="A.tmReply(' + m.id + ')">ردّ</button>' +
        ((m.me || BP.isAdmin) ? '<button class="chip" style="font-size:11px;padding:2px 8px" onclick="A.tmDel(' + m.id + ')">مسح</button>' : '') + '</div>';
      return '<div style="align-self:' + (m.me ? 'flex-start' : 'flex-end') + ';max-width:85%;background:' + (m.me ? 'var(--yt)' : 'rgba(255,255,255,.07)') + ';color:' + (m.me ? '#111' : 'inherit') + ';padding:8px 10px;border-radius:12px">' +
        '<div style="font-size:11px;opacity:.75;margin-bottom:2px">' + esc(m.me ? 'إنت' : (m.n || 'طالب')) + ' · ' + tmin(m.ts) + '</div>' + q +
        '<div style="font-size:14px;white-space:pre-wrap;word-break:break-word">' + BP.linkify(m.b) + '</div>' + acts + '</div>';
    }).join('') : '<div class="mut">لسه مفيش رسائل. ابدأ الكلام.</div>';
    h += '</div>';
    if (replyTo) h += '<div style="font-size:12px;margin-bottom:6px;display:flex;justify-content:space-between;gap:8px"><span>رد على <b>' + esc(replyTo.n || 'طالب') + '</b>: ' + esc(replyTo.t || '') + '</span><a href="javascript:A.tmReply(0)">إلغاء</a></div>';
    if (emoOpen) h += '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px">' + ['😀','😂','🔥','👍','💪','🤔','❤️','🙏','📚','✅'].map(function (e) { return '<button class="chip" style="font-size:16px;padding:2px 8px" onclick="A.tmEmoAdd(\'' + e + '\')">' + e + '</button>'; }).join('') + '</div>';
    h += '<div style="display:flex;gap:8px;align-items:stretch"><button class="btn sm" style="min-height:46px" title="إيموجي" onclick="A.tmEmoTgl()">🙂</button><input id="tmmsg" maxlength="1000" placeholder="اكتب رسالة لفريقك" style="flex:1;box-sizing:border-box;padding:12px;font-size:15px;min-height:46px"><button class="btn sm" style="min-height:46px" onclick="A.tmSay()">إرسال</button></div></div>';
    return h;
  }

  var NEEDLE = '<button class="btn sm ghost" style="margin-top:10px" onclick="A.tmLeave()">اخرج من الفريق</button></div>';

  var oldTeams = BP.screens.teams;
  var wrappedTeams = function () {
    var h = oldTeams.apply(this, arguments);
    if (typeof h !== 'string' || h.indexOf('A.tmLeave()') === -1) return h;
    startChat();
    if (h.indexOf(NEEDLE) !== -1) h = h.replace(NEEDLE, NEEDLE + chatHtml());
    else h += chatHtml();
    return h;
  };
  /* الحفاظ على الدوال المربوطة بالشاشة الأصلية (زرار «فرق المذاكرة» بينده reload) */
  Object.keys(oldTeams).forEach(function (k) {
    if (k !== 'length' && k !== 'name' && k !== 'prototype') wrappedTeams[k] = oldTeams[k];
  });
  wrappedTeams.reload = function () { stopChat(); chat = null; return oldTeams.reload ? oldTeams.reload.apply(this, arguments) : null; };
  BP.screens.teams = wrappedTeams;

  var lastPeek = 0;
  function maybePeek() {
    var now = Date.now();
    if (now - lastPeek < 20000) return;
    lastPeek = now;
    peekBadge();
  }

  var oldMore = BP.screens.more;
  BP.screens.more = function () {
    var h = oldMore.apply(this, arguments);
    if (typeof h !== 'string') return h;
    maybePeek();
    var bdg = badgeN > 0 ? ' <span style="background:var(--yt);color:#111;border-radius:10px;padding:1px 8px;font-size:12px;font-weight:700">' + badgeN + '</span>' : '';
    return h.replace('<b>فرق المذاكرة</b>', '<b>فرق المذاكرة</b>' + bdg);
  };

  var oldBoot = BP.afterBoot;
  BP.afterBoot = function () {
    if (oldBoot) oldBoot();
    setTimeout(function () { peekBadge(); }, 1500);
    setTimeout(scrollEnd, 400);
  };

  /* الشارة لازم تتحدّث حتى لو الصفحة اتحمّلت قبل تحميل الملف ده */
  setTimeout(function () { maybePeek(); }, 1500);
  setInterval(function () { if (!document.hidden) maybePeek(); }, 60000);
})();
