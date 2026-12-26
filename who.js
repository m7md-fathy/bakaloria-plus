/* مين عمل ده + الاشتراك — ملف مستقل بيضيف الشاشات والتحكم من غير ما يلمس كود المنصة */
(function () {
  var BP = window.BP; if (!BP) return;
  function esc(s) { return BP.esc(String(s == null ? '' : s)); }

  /* ================= «مين عمل ده» ================= */
  var DEF = {
    name: 'محمد فتحي',
    project: 'بكالوريا بلس | ذاكر صح',
    line: 'طالب في تانية بكالوريا عملها عشان زمايله يلاقوا اللي يساعدهم.',
    on: true
  };
  function cr() {
    var s = (BP.C && BP.C.set && BP.C.set.credits) || {};
    return { name: (s.name || DEF.name), project: (s.project || DEF.project), line: (s.line || DEF.line), on: s.on !== false };
  }
  BP.credits = cr;

  BP.screens.who = function () {
    var c = cr();
    return '<div class="card" style="max-width:520px;margin:18px auto;text-align:center">' +
      '<div class="kufi" style="color:var(--yt);font-size:13px;letter-spacing:1px">مين عمل ده</div>' +
      '<h2 class="title" style="margin:10px 0 6px">' + esc(c.name) + '</h2>' +
      '<div class="mut" style="font-size:15px">' + esc(c.project) + '</div>' +
      '<div style="margin:16px 0 4px;line-height:1.9">' + esc(c.line) + '</div>' +
      '<div style="margin-top:22px"><button class="btn" onclick="A.whoDone()">يلا نبدأ</button></div>' +
      '</div>';
  };

  /* ================= الاشتراك ================= */
  var SUB = { price: 50, months: 2, cash: '01036285529', free: 'أول شهر مجاني للكل' };
  function subOf(profileData) { return (profileData && profileData.sub) || {}; }
  function mySub() {
    var now = Date.now(), best = null;
    (BP.C.notifs || []).forEach(function (r) { var d = r.data || {}; if (d.kind === 'sub' && d.end && (!best || d.end > best.end)) best = d; });
    var req = subOf(BP.S).req || null;
    if (best && best.end > now) return { st: 'active', end: best.end, req: req };
    if (best) return { st: 'expired', end: best.end, req: req };
    return { st: 'free', req: req };
  }
  function fmt(ts) { try { return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } }
  function badge(st) {
    if (st === 'active') return '<span class="tag y">مشترك</span>';
    if (st === 'expired') return '<span class="tag">منتهي</span>';
    return '<span class="tag">مجاني</span>';
  }

  BP.screens.sub = function () {
    var s = mySub(), h = '';
    h += '<h2 class="title">اشترك</h2>';
    h += '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>حالتك</b>' + badge(s.st) + '</div>' +
      '<div class="mut" style="margin-top:8px">' + (s.st === 'active' ? 'اشتراكك شغال لحد ' + fmt(s.end) : (s.st === 'expired' ? 'اشتراكك انتهى في ' + fmt(s.end) + ' — جدد عشان تكمل' : SUB.free + ' — وبيبدأ من أول ما تسجل.')) + '</div></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">الخطة</h3>' +
      '<div>• <b>أول شهر مجاني للكل.</b></div>' +
      '<div style="margin-top:6px">• بعد كده <b>' + SUB.price + ' جنيه لمدة شهرين</b>.</div>' +
      '<div class="mut" style="margin-top:8px;font-size:12px">التحصيل على فودافون كاش فقط.</div></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">التحويل على فودافون كاش</h3>' +
      '<div style="font-size:20px;letter-spacing:1px;margin:6px 0 12px"><b>' + SUB.cash + '</b></div>' +
      '<ol style="margin:0;padding-inline-start:20px;line-height:2">' +
      '<li>افتح تطبيق فودافون كاش (أو اطلب <b>*9#</b>).</li>' +
      '<li>اختار «تحويل» من القائمة.</li>' +
      '<li>اكتب الرقم <b>' + SUB.cash + '</b>.</li>' +
      '<li>اكتب المبلغ <b>' + SUB.price + ' جنيه</b> وأكد العملية.</li>' +
      '<li>خد <b>رقم العملية</b> من الرسالة اللي هتيجي لك.</li>' +
      '<li>ارجع هنا، اكتب رقم العملية في الخانة تحت، واضغط «بعت التحويل».</li></ol></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">بعت التحويل</h3>' +
      (s.req ? '<div class="hint">وصلنا طلبك' + (s.req.ref ? ' برقم العملية <b>' + esc(s.req.ref) + '</b>' : '') + ' يوم ' + fmt(s.req.ts) + '. الإدارة بتراجعه وبتفعّل الاشتراك.</div>' : '') +
      '<input id="subRef" placeholder="رقم عملية فودافون كاش" value="' + esc((s.req && s.req.ref) || '') + '" style="margin-top:10px">' +
      '<div style="margin-top:10px"><button class="btn" onclick="A.subReq()">بعت التحويل</button></div>' +
      '<div class="mut" style="margin-top:8px;font-size:12px">لو حوّلت ومفيش رد خلال يوم، كلّم الإدارة من جوه المنصة.</div></div>';
    return h;
  };

  /* ================= اللي بيحصل ================= */
  var A = window.A = window.A || {};
  A.whoDone = function () { try { sessionStorage.setItem('bp_who', '1'); } catch (e) {} BP.render(); };
  A.whoOpen = function () { try { sessionStorage.removeItem('bp_who'); } catch (e) {} BP.render(); };
  A.subReq = function () {
    var el = document.getElementById('subRef'), ref = el ? String(el.value || '').trim() : '';
    if (!ref) { alert('اكتب رقم عملية فودافون كاش الأول'); return; }
    BP.S.sub = BP.S.sub || {};
    BP.S.sub.req = { ref: ref, ts: Date.now(), amount: SUB.price };
    BP.save();
    alert('وصلنا طلبك، الإدارة هتراجعه وتفعّل الاشتراك.');
    BP.rerender();
  };
  A.subGo = function () { BP.go('sub'); };

  /* الشاشات أول ما الطالب يدخل: «مين عمل ده» مرة في الجلسة، وبعدها «اشترك» مرة في اليوم لو مش مشترك */
  var _render = BP.render;
  BP.render = function () {
    try {
      if (BP.user && BP.S && !BP.isAdmin) {
        var m = document.getElementById('main'), n = document.getElementById('nav');
        var seen = false; try { seen = sessionStorage.getItem('bp_who') === '1'; } catch (e) {}
        if (!seen && cr().on) { if (m) m.innerHTML = BP.screens.who(); if (n) n.innerHTML = ''; return; }
        var today = new Date().toISOString().slice(0, 10), seenSub = '';
        try { seenSub = localStorage.getItem('bp_sub_day') || ''; } catch (e) {}
        if (seen && seenSub !== today && mySub().st !== 'active' && (location.hash || '').indexOf('sub') < 0) {
          try { localStorage.setItem('bp_sub_day', today); } catch (e) {}
          if (m) m.innerHTML = BP.screens.sub(); if (n) n.innerHTML = '';
          return;
        }
      }
    } catch (e) {}
    return _render.apply(BP, arguments);
  };

  /* زرار «اشترك» في شاشة المزيد */
  var _more = BP.screens.more;
  if (typeof _more === 'function') {
    var _moreAfter = _more.after;
    BP.screens.more = function () {
      var h = _more.apply(BP, arguments), s = mySub();
      return h + '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:center"><b>الاشتراك</b>' + badge(s.st) + '</div>' +
        '<div class="mut" style="margin:8px 0 10px;font-size:12px">' + (s.st === 'active' ? 'شغال لحد ' + fmt(s.end) : SUB.free + ' وبعدها ' + SUB.price + ' جنيه لمدة شهرين.') + '</div>' +
        '<button class="btn sm" onclick="A.subGo()">اشترك / جدد</button></div>';
    };
    if (_moreAfter) BP.screens.more.after = _moreAfter;
  }

  /* ================= الإدارة ================= */
  var SUBS = { rows: null, err: false };
  A.subList = async function () {
    SUBS = { rows: null, err: false }; BP.rerender();
    try { SUBS = { rows: await BP.db.list('profile'), err: false }; } catch (e) { SUBS = { rows: null, err: true }; }
    BP.rerender();
  };
  A.subAct = async function (uid) {
    if (!confirm('تفعّل الاشتراك لمدة ' + SUB.months + ' شهرين؟')) return;
    var start = Date.now(), end = new Date(start); end.setMonth(end.getMonth() + SUB.months);
    var rec = { title: 'تم تفعيل اشتراكك', body: 'اشتراكك شغال لحد ' + fmt(end.getTime()) + '. بالتوفيق.', kind: 'sub', uid: uid, start: start, end: end.getTime(), ts: start, read: false };
    try {
      await BP.db.put('notifs', 'sub:' + uid + ':' + start, rec, uid);
      alert('اتفعّل');
      await BP.loadCol('notifs');
      A.subList();
    } catch (e) { alert('التفعيل فشل: ' + e.message); }
  };
  function subAdminHtml() {
    var h = '<div class="card" style="margin-top:14px"><h3 class="kufi" style="color:var(--yt)">الاشتراكات</h3>' +
      '<div class="mut" style="margin-bottom:10px">الطلبة وحالتهم، وتفعيل الاشتراك لمدة ' + SUB.months + ' شهرين. التحصيل على فودافون كاش ' + SUB.cash + ' بمبلغ ' + SUB.price + ' جنيه.</div>' +
      '<button class="btn sm" onclick="A.subList()">تحديث قائمة الطلبة</button>';
    if (SUBS.err) h += '<div class="warn" style="margin-top:10px">مش قادر أجيب قائمة الطلبة دلوقتي.</div>';
    if (!SUBS.rows) { h += '</div>'; return h; }
    var now = Date.now(), all = BP.C.notifs || [], byUid = {};
    all.forEach(function (r) { var d = r.data || {}; if (d.kind === 'sub' && d.end && d.uid) { if (!byUid[d.uid] || d.end > byUid[d.uid].end) byUid[d.uid] = d; } });
    var rows = SUBS.rows.filter(function (r) { return r.data && r.data.name; });
    var pend = rows.filter(function (r) { return (r.data.sub || {}).req; });
    h += '<div class="mut" style="margin:10px 0 6px;font-size:12px">طلبات تحويل مستنية: <b>' + pend.length + '</b> · إجمالي الطلبة: <b>' + rows.length + '</b></div>';
    h += '<div style="overflow:auto"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr class="mut"><th style="text-align:right;padding:6px">الطالب</th><th style="text-align:right;padding:6px">الحالة</th><th style="text-align:right;padding:6px">رقم العملية</th><th style="text-align:right;padding:6px">لحد</th><th></th></tr>';
    rows.sort(function (a, b) { var ra = (a.data.sub || {}).req, rb = (b.data.sub || {}).req; return (rb ? 1 : 0) - (ra ? 1 : 0); });
    rows.slice(0, 300).forEach(function (r) {
      var d = r.data, uid = r.id || r._id, act = byUid[uid];
      var st = act && act.end > now ? 'active' : (act ? 'expired' : 'free');
      var req = (d.sub || {}).req || null;
      h += '<tr style="border-top:1px solid var(--k4)"><td style="padding:6px">' + esc(d.name) + (d.phone ? '<div class="mut" style="font-size:11px">' + esc(d.phone) + '</div>' : '') + '</td>' +
        '<td style="padding:6px">' + badge(st) + '</td>' +
        '<td style="padding:6px">' + (req ? esc(req.ref || '—') : '—') + '</td>' +
        '<td style="padding:6px">' + (act ? fmt(act.end) : '—') + '</td>' +
        '<td style="padding:6px"><button class="btn sm" onclick="A.subAct(\'' + uid + '\')">فعّل</button></td></tr>';
    });
    h += '</table></div></div>';
    return h;
  }

  var _admin = BP.screens.admin;
  if (typeof _admin === 'function') {
    var _adminAfter = _admin.after;
    BP.screens.admin = function () {
      var h = _admin.apply(BP, arguments);
      var c = cr();
      h += '<div class="card" style="margin-top:14px"><h3 class="kufi" style="color:var(--yt)">مين عمل ده</h3>' +
        '<div class="mut" style="margin-bottom:10px">النص اللي بيظهر للطالب أول ما يدخل. سيب أي خانة فاضية عشان ترجع للنص الأصلي.</div>' +
        '<label class="mut">الاسم</label><input id="crName" value="' + esc(c.name) + '">' +
        '<label class="mut">اسم المشروع</label><input id="crProject" value="' + esc(c.project) + '">' +
        '<label class="mut">السطر القصير</label><textarea id="crLine" rows="3">' + esc(c.line) + '</textarea>' +
        '<label style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" id="crOn" ' + (c.on ? 'checked' : '') + '> تظهر للطلبة</label>' +
        '<div><button class="btn sm" onclick="A.crSave()">حفظ</button> <button class="btn sm ghost" onclick="A.whoOpen()">معاينة</button></div></div>';
      return h + subAdminHtml();
    };
    if (_adminAfter) BP.screens.admin.after = _adminAfter;
  }

  A.crSave = function () {
    var g = function (id) { var e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; };
    var on = !!(document.getElementById('crOn') || {}).checked;
    var d = { name: g('crName') || DEF.name, project: g('crProject') || DEF.project, line: g('crLine') || DEF.line, on: on, ts: Date.now() };
    BP.db.put('settings', 'credits', d).then(function () { alert('اتحفظ'); return BP.loadCol('settings'); })
      .then(function () { BP.rerender(); }).catch(function (e) { alert('الحفظ فشل: ' + e.message); });
  };
})();
