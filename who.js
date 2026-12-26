/* مين عمل ده + الاشتراك (المرحلة ١ و٢) — ملف مستقل بيضيف الشاشات والتحكم من غير ما يلمس كود المنصة */
(function () {
  var BP = window.BP; if (!BP) return;
  function esc(s) { return BP.esc(String(s == null ? '' : s)); }
  function fmt(ts) { try { return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } }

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
  var SOC = { yt: 'https://youtube.com/@m7mdfathy-000', fb: 'https://www.facebook.com/share/19DWYMme79/' };
  BP.screens.who = function () {
    var c = cr();
    return '<div class="card" style="max-width:520px;margin:18px auto;text-align:center">' +
      '<div class="kufi" style="color:var(--yt);font-size:13px;letter-spacing:1px">مين عمل ده</div>' +
      '<h2 class="title" style="margin:10px 0 6px">' + esc(c.name) + '</h2>' +
      '<div class="mut" style="font-size:15px">' + esc(c.project) + '</div>' +
      '<div style="margin:16px 0 4px;line-height:1.9">' + esc(c.line) + '</div>' +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">' +
      '<a href="' + SOC.yt + '" target="_blank" rel="noopener" class="kufi" style="display:inline-flex;align-items:center;gap:7px;background:#0b0b0b;color:var(--yt);border:1px solid var(--yt);border-radius:999px;padding:7px 15px;font-size:13px;text-decoration:none;line-height:1">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.5-.45-5.17a2.9 2.9 0 0 0-2.04-2.06C18.85 4.3 12 4.3 12 4.3s-6.85 0-8.51.47a2.9 2.9 0 0 0-2.04 2.06C1 8.5 1 12 1 12s0 3.5.45 5.17a2.9 2.9 0 0 0 2.04 2.06C5.15 19.7 12 19.7 12 19.7s6.85 0 8.51-.47a2.9 2.9 0 0 0 2.04-2.06C23 15.5 23 12 23 12zM9.9 15.4V8.6l5.9 3.4-5.9 3.4z"/></svg>' +
      'يوتيوب</a>' +
      '<a href="' + SOC.fb + '" target="_blank" rel="noopener" class="kufi" style="display:inline-flex;align-items:center;gap:7px;background:#0b0b0b;color:var(--yt);border:1px solid var(--yt);border-radius:999px;padding:7px 15px;font-size:13px;text-decoration:none;line-height:1">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg>' +
      'فيسبوك</a>' +
      '</div>' +
      '<div style="margin-top:22px"><button class="btn" onclick="A.whoDone()">يلا نبدأ</button></div></div>';
  };

  /* ================= الاشتراك ================= */
  var SUB = { price: 50, months: 2, cash: '01036285529', freeDays: 30 };
  function freeEnd() {
    var t = 0;
    try { t = BP.user && BP.user.created_at ? new Date(BP.user.created_at).getTime() : 0; } catch (e) {}
    if (!t) t = Date.now();
    return t + SUB.freeDays * 86400000;
  }
  function mySub() {
    var now = Date.now(), best = null;
    (BP.C.notifs || []).forEach(function (r) { var d = r.data || {}; if (d.kind === 'sub' && d.end && (!best || d.end > best.end)) best = d; });
    var req = (BP.S && BP.S.sub && BP.S.sub.req) || null, fe = freeEnd();
    if (best && best.end > now) return { st: 'active', end: best.end, free: fe, req: req };
    if (fe > now) return { st: 'free', end: fe, free: fe, req: req };
    return { st: 'ended', end: best ? best.end : fe, free: fe, req: req };
  }
  BP.mySub = mySub;
  function badge(st) {
    if (st === 'active') return '<span class="tag y">مشترك</span>';
    if (st === 'free') return '<span class="tag">مجاني</span>';
    return '<span class="tag">منتهي</span>';
  }
  function statusLine(s) {
    if (s.st === 'active') return 'اشتراكك شغال لحد ' + fmt(s.end);
    if (s.st === 'free') return 'شهرك المجاني شغال لحد ' + fmt(s.free) + ' — وبعدها ' + SUB.price + ' جنيه لمدة شهرين.';
    return 'الشهر المجاني خلص. جدد بـ ' + SUB.price + ' جنيه لمدة شهرين عشان تكمل.';
  }

  BP.screens.sub = function () {
    var s = mySub(), h = '<h2 class="title">اشترك</h2>';
    h += '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>حالتك</b>' + badge(s.st) + '</div>' +
      '<div class="mut" style="margin-top:8px">' + statusLine(s) + '</div></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">الخطة</h3>' +
      '<div>• <b>أول شهر مجاني للكل</b> من أول ما تسجل، من غير أي طلب.</div>' +
      '<div style="margin-top:6px">• بعد كده <b>' + SUB.price + ' جنيه لمدة شهرين</b>.</div>' +
      '<div class="mut" style="margin-top:8px;font-size:12px">التحصيل على فودافون كاش فقط.</div>' +
      '<div class="mut" style="margin-top:4px;font-size:12px">التحويل غير قابل للاسترداد.</div>' +
      '<div class="mut" style="margin-top:2px;font-size:12px">هيتفعّل خلال ٢٤ ساعة.</div></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">التحويل على فودافون كاش</h3>' +
      '<div style="font-size:20px;letter-spacing:1px;margin:6px 0 12px"><b>' + SUB.cash + '</b></div>' +
      '<ol style="margin:0;padding-inline-start:20px;line-height:2">' +
      '<li>افتح تطبيق فودافون كاش (أو اطلب <b>*9#</b>).</li>' +
      '<li>اختار «تحويل» من القائمة.</li>' +
      '<li>اكتب الرقم <b>' + SUB.cash + '</b>.</li>' +
      '<li>اكتب المبلغ <b>' + SUB.price + ' جنيه</b> وأكد العملية.</li>' +
      '<li>خد <b>سكرين شوت</b> للتحويل من الرسالة أو من التطبيق.</li>' +
      '<li>اكتب رقم الموبايل المسجل بيه على المنصة، ارفع الصورة، واضغط «بعت التحويل».</li></ol></div>';
    h += '<div class="card"><h3 style="margin-bottom:6px">بعت التحويل</h3>' +
      (s.req ? '<div class="hint">وصلنا طلبك' + (s.req.phone ? ' من الرقم <b>' + esc(s.req.phone) + '</b>' : '') + ' يوم ' + fmt(s.req.ts) + '. الإدارة بتراجع الصورة وبتفعّل الاشتراك.</div>' : '') +
      '<label class="mut">رقم الموبايل اللي مسجل بيه على المنصة</label>' +
      '<input id="subPhone" inputmode="tel" value="' + esc((s.req && s.req.phone) || (BP.S && BP.S.phone) || '') + '">' +
      '<label class="mut" style="margin-top:10px;display:block">صورة التحويل (سكرين شوت)</label>' +
      '<input id="subShot" type="file" accept="image/*">' +
      '<div style="margin-top:12px"><button class="btn" onclick="A.subReq()">بعت التحويل</button></div>' +
      '<div class="mut" style="margin-top:8px;font-size:12px">الصورة بتتبعت للإدارة بس، ومحدش غيرها بيشوفها.</div></div>';
    return h;
  };

  var A = window.A = window.A || {};
  A.whoDone = function () { try { sessionStorage.setItem('bp_who', '1'); } catch (e) {} BP.render(); };
  A.whoOpen = function () { try { sessionStorage.removeItem('bp_who'); } catch (e) {} BP.render(); };
  A.subGo = function () { BP.go('sub'); };

  function compress(file, cb) {
    var r = new FileReader();
    r.onload = function () {
      var img = new Image();
      img.onload = function () {
        var W = img.width, H = img.height, max = 900;
        if (W > max) { H = Math.round(H * max / W); W = max; }
        var c = document.createElement('canvas'); c.width = W; c.height = H;
        c.getContext('2d').drawImage(img, 0, 0, W, H);
        cb(c.toDataURL('image/jpeg', 0.6));
      };
      img.onerror = function () { cb(''); };
      img.src = r.result;
    };
    r.onerror = function () { cb(''); };
    r.readAsDataURL(file);
  }

  A.subReq = function () {
    var ph = document.getElementById('subPhone'), fi = document.getElementById('subShot');
    var phone = ph ? String(ph.value || '').replace(/[^0-9]/g, '') : '';
    if (!phone || phone.length < 10) { alert('اكتب رقم الموبايل المسجل بيه على المنصة'); return; }
    var f = fi && fi.files && fi.files[0];
    if (!f) { alert('ارفع صورة التحويل الأول'); return; }
    BP.S.sub = BP.S.sub || {};
    BP.S.sub.req = { phone: phone, ts: Date.now(), amount: SUB.price, img: '' };
    BP.save();
    compress(f, function (data) {
      if (!data) { alert('الصورة مش مقروءة، جرب صورة تانية'); return; }
      BP.S.sub.req.img = data;
      BP.save();
      alert('وصلنا طلبك وصورة التحويل. الإدارة هتراجعها وتفعّل الاشتراك.');
      BP.rerender();
    });
  };

  /* ================= الظهور بعد الدخول ================= */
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

  /* ================= الليدربورد: الرئيسية للمشتركين، وليدربورد للمجانيين في «المزيد» ================= */
  function lbList(filterFn) {
    var list = (BP.C.scores || []).map(function (r) {
      var p = (BP.C.lb || {})[r.id];
      return p ? { uid: r.id, name: r.data.name, photo: (BP.C.photos || {})[r.id] || null, week: p.week, total: p.total } : null;
    }).filter(Boolean);
    return list.filter(filterFn).sort(function (a, b) { return b.total - a.total; });
  }
  function freeUids() {
    var now = Date.now(), act = {}, set = {};
    (BP.C.notifs || []).forEach(function (r) { var d = r.data || {}; if (d.kind === 'sub' && d.end && d.uid && d.end > now) act[d.uid] = 1; });
    (BP.C.scores || []).forEach(function (r) { set[r.id] = 1; });
    var out = {};
    Object.keys(set).forEach(function (u) { if (!act[u]) out[u] = 1; });
    return out;
  }
  BP.screens.freelb = function () {
    var free = freeUids(), list = lbList(function (r) { return free[r.uid]; }), me = BP.user.uid;
    var h = '<h2 class="title">ليدربورد المجانيين</h2><p class="mut" style="font-size:12px">الطلبة اللي لسه في الشهر المجاني أو ماشتركوش. الليدربورد الرئيسية للمشتركين.</p>';
    if (!list.length) return h + '<div class="card mut">لسه مفيش طلبة هنا.</div>';
    h += list.slice(0, 100).map(function (r, i) {
      var av = r.photo ? '<img alt="" src="' + r.photo + '" style="width:30px;height:30px;border-radius:50%;object-fit:cover">' : '<div style="width:30px;height:30px;border-radius:50%;background:var(--k4)"></div>';
      return '<div class="blk" style="align-items:center;' + (r.uid === me ? 'border-inline-start-color:var(--y);background:var(--hl)' : '') + '"><b class="kufi" style="min-width:26px;color:var(--yt)">' + (i + 1) + '</b>' + av +
        '<div style="flex:1"><b>' + esc(r.name) + '</b><div class="mut" style="font-size:11px">' + r.week + ' نقطة الأسبوع</div></div><b class="kufi" style="color:var(--yt)">' + r.total + '</b></div>';
    }).join('');
    h += '<div style="margin-top:14px"><button class="btn sm" onclick="A.subGo()">اشترك عشان تدخل الليدربورد الرئيسية</button></div>';
    return h;
  };

  var _arena = BP.screens.arena;
  if (typeof _arena === 'function') {
    BP.screens.arena = function () {
      var s = mySub();
      if (s.st !== 'active') {
        return '<h2 class="title">المتصدرين</h2><div class="card" style="text-align:center">' +
          '<div class="kufi" style="color:var(--yt);margin-bottom:8px">الليدربورد الرئيسية للمشتركين</div>' +
          '<div class="mut" style="margin-bottom:14px">' + (s.st === 'free' ? 'شهرك المجاني شغال لحد ' + fmt(s.free) + '. بعد ما تشترك هتدخل الليدربورد الرئيسية.' : 'اشترك عشان تدخل الليدربورد الرئيسية.') + '</div>' +
          '<button class="btn" onclick="A.subGo()">اشترك</button> <button class="btn sm ghost" onclick="BP.go(\'freelb\')">ليدربورد المجانيين</button></div>';
      }
      return _arena.apply(BP, arguments);
    };
  }

  /* كارت «اشترك» + لينك ليدربورد المجانيين في «المزيد» */
  var _more = BP.screens.more;
  if (typeof _more === 'function') {
    var _moreAfter = _more.after;
    BP.screens.more = function () {
      var h = _more.apply(BP, arguments), s = mySub();
      return h + '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:center"><b>الاشتراك</b>' + badge(s.st) + '</div>' +
        '<div class="mut" style="margin:8px 0 10px;font-size:12px">' + statusLine(s) + '</div>' +
        '<button class="btn sm" onclick="A.subGo()">اشترك / جدد</button> <button class="btn sm ghost" onclick="BP.go(\'freelb\')">ليدربورد المجانيين</button></div>';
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
      /* بعد التفعيل نشيل صورة التحويل من ريكورد الطالب عشان الإدارة تفضل خفيفة */
      try {
        var pr = await BP.db.get('profile', uid);
        if (pr && pr.data && pr.data.sub && pr.data.sub.req && pr.data.sub.req.img) {
          pr.data.sub.req.img = null;
          if (pr.data.sub.req.done == null) pr.data.sub.req.done = start;
          await BP.db.put('profile', uid, pr.data, uid);
        }
      } catch (e2) { console.error('img clear', e2); }
      alert('اتفعّل');
      await BP.loadCol('notifs');
      A.subList();
    } catch (e) { alert('التفعيل فشل: ' + e.message); }
  };
  A.subImg = function (uid) {
    var r = (SUBS.rows || []).filter(function (x) { return (x.id || x._id) === uid; })[0];
    var img = r && r.data && r.data.sub && r.data.sub.req && r.data.sub.req.img;
    if (!img) { alert('مفيش صورة للطلب ده'); return; }
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9999;display:grid;place-items:center;padding:16px';
    d.onclick = function () { d.remove(); };
    d.innerHTML = '<img src="' + img + '" style="max-width:96vw;max-height:92vh;border-radius:12px">';
    document.body.appendChild(d);
  };
  function subAdminHtml() {
    var h = '<div class="card" style="margin-top:14px"><h3 class="kufi" style="color:var(--yt)">الاشتراكات</h3>' +
      '<div class="mut" style="margin-bottom:10px">الطلبة وحالتهم. الطالب بيحوّل على فودافون كاش ' + SUB.cash + ' بمبلغ ' + SUB.price + ' جنيه ويرفع صورة التحويل، وأنت بتقارن الصورة وتدوس «فعّل» فيبدأ عدّاد شهرين.</div>' +
      '<button class="btn sm" onclick="A.subList()">تحديث قائمة الطلبة</button>';
    if (SUBS.err) h += '<div class="warn" style="margin-top:10px">مش قادر أجيب قائمة الطلبة دلوقتي.</div>';
    if (!SUBS.rows) return h + '</div>';
    var now = Date.now(), byUid = {};
    (BP.C.notifs || []).forEach(function (r) { var d = r.data || {}; if (d.kind === 'sub' && d.end && d.uid) { if (!byUid[d.uid] || d.end > byUid[d.uid].end) byUid[d.uid] = d; } });
    var rows = SUBS.rows.filter(function (r) { return r.data && r.data.name; });
    var pend = rows.filter(function (r) { return (r.data.sub || {}).req; });
    h += '<div class="mut" style="margin:10px 0 6px;font-size:12px">طلبات تحويل مستنية: <b>' + pend.length + '</b> · إجمالي الطلبة: <b>' + rows.length + '</b></div>';
    h += '<div style="overflow:auto"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr class="mut"><th style="text-align:right;padding:6px">الطالب</th><th style="text-align:right;padding:6px">الحالة</th><th style="text-align:right;padding:6px">الطلب</th><th style="text-align:right;padding:6px">لحد</th><th></th></tr>';
    rows.sort(function (a, b) { var ra = (a.data.sub || {}).req, rb = (b.data.sub || {}).req; return (rb ? 1 : 0) - (ra ? 1 : 0); });
    rows.slice(0, 300).forEach(function (r) {
      var d = r.data, uid = r.id || r._id, act = byUid[uid];
      var st = act && act.end > now ? 'active' : 'free';
      var req = (d.sub || {}).req || null;
      var thumb = req && req.img ? '<img alt="" src="' + req.img + '" onclick="A.subImg(\'' + uid + '\')" style="width:54px;height:54px;object-fit:cover;border-radius:8px;cursor:pointer;border:1px solid var(--k4)">' : (req ? '<span class="mut">بدون صورة</span>' : '—');
            var accPhone = String(d.phone || '').replace(/[^0-9]/g, ''), reqPhone = req ? String(req.phone || '').replace(/[^0-9]/g, '') : '';
      var mismatch = !!(req && reqPhone && accPhone && reqPhone !== accPhone);
      var thumb = req && req.img ? '<img alt="" src="' + req.img + '" onclick="A.subImg(\'' + uid + '\')" style="width:54px;height:54px;object-fit:cover;border-radius:8px;cursor:pointer;border:1px solid var(--k4)">' : (req ? '<span class="mut">بدون صورة</span>' : '—');
      h += '<tr style="border-top:1px solid var(--k4)' + (mismatch ? ';background:rgba(232,90,75,.12)' : '') + '"><td style="padding:6px">' + esc(d.name) + (d.phone ? '<div class="mut" style="font-size:11px">' + esc(d.phone) + '</div>' : '') + '</td>' +
        '<td style="padding:6px">' + badge(st) + '</td>' +
        '<td style="padding:6px">' + thumb + (req ? '<div style="font-size:11px;margin-top:2px">' + (mismatch ? '<b style="color:#e85a4b">⚠ رقم مختلف: ' + esc(reqPhone) + '</b>' : '<span class="mut">' + esc(reqPhone || '') + '</span>') + '<div class="mut" style="font-size:11px">' + fmt(req.ts) + '</div></div>' : '') + '</td>' +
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
      var h = _admin.apply(BP, arguments), c = cr();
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

  /* ================= إخفاء كارت «امتحان النهاردة» و«مهمة اليوم» من الرئيسية =================
     إخفاء عرض بس — مفيش أي مسح لداتا أو امتحانات أو خطط. */
  BP.todayTask = function () { return null; };
  function stripCard(html, marker, openTok) {
    try {
      openTok = openTok || '<div class="card';
      var idx = html.indexOf(marker);
      if (idx < 0) return html;
      var start = html.lastIndexOf(openTok, idx);
      if (start < 0) return html;
      var i = start, depth = 0, guard = 0;
      while (i < html.length && guard++ < 100000) {
        var open = html.indexOf('<div', i), close = html.indexOf('</div>', i);
        if (close < 0) return html;
        if (open >= 0 && open < close) { depth++; i = open + 4; }
        else { depth--; i = close + 6; if (depth === 0) break; }
      }
      return html.slice(0, start) + html.slice(i);
    } catch (e) { return html; }
  }
  BP._stripCard = stripCard;
  var _home = BP.screens.home;
  if (typeof _home === 'function') {
    var _homeAfter = _home.after;
    BP.screens.home = function () {
      var h = _home.apply(BP, arguments);
      h = stripCard(h, 'امتحان النهاردة');
      h = stripCard(h, 'مهمة اليوم');
      h = stripCard(h, 'فيديو الأسبوع');
      h = stripCard(h, 'tag y">معسكر');
      return h;
    };
    if (_homeAfter) BP.screens.home.after = _homeAfter;
  }

  /* ================= إخفاء «مواعيد المحاضرات والواجبات» من الواجهة (بدون أي حذف) ================= */
  BP.schedPrompt = function () { return ''; };
  BP.cuHome = function () { return ''; };
  var _wk = BP.screens.weekly;
  if (typeof _wk === 'function') {
    BP.screens.weekly = function () {
      var h = _wk.apply(BP, arguments);
      return stripCard(h, 'المحاضرات والواجبات الجديدة');
    };
  }
  var _ss = BP.screens.schedsetup;
  if (typeof _ss === 'function') {
    BP.screens.schedsetup = function () { try { BP.go('home'); } catch (e) {} return ''; };
  }

  /* ================= الإشعارات: «تمام» يقفلها نهائيًا على الجهاز ================= */
  function nfKey() { return 'bp_nf:' + ((BP.user && BP.user.uid) || ''); }
  function nfSet() { try { return JSON.parse(localStorage.getItem(nfKey()) || '{}'); } catch (e) { return {}; } }
  function nfAdd(id) { var x = nfSet(); x[id] = 1; try { localStorage.setItem(nfKey(), JSON.stringify(x)); } catch (e) {} }
  var _nr = A.notifRead;
  A.notifRead = function (id) { nfAdd(id); if (_nr) return _nr.apply(this, arguments); };
  var _ann = A.annSeen;
  A.annSeen = function (id, ts) { if (_ann) return _ann.apply(this, arguments); };

  /* شبكة أمان: أي إشعار اتقفل مايتعرضش تاني حتى لو الحفظ على السيرفر فشل */
  var _homeX = BP.screens.home;
  if (typeof _homeX === 'function') {
    BP.screens.home = function () {
      var h = _homeX.apply(BP, arguments), seen = nfSet();
      Object.keys(seen).forEach(function (id) { h = stripCard(h, "A.notifRead('" + id + "')", '<div class="hint'); });
      return h;
    };
  }

  /* ================= فرق المذاكرة: طلبات انضمام بدل الكود ================= */
  var TM = { board: null, busy: false, msg: '' };
  function tmFmt(x) { var m = Math.round((x || 0) / 60); return m >= 60 ? Math.floor(m / 60) + ' س ' + (m % 60) + ' د' : m + ' د'; }
  async function tmLoad() { try { TM.board = await BP.db.rpc('team_board2'); } catch (e) { console.error(e); TM.board = { err: true }; } BP.rerender(); }
  var TMERR = { denied: 'مش متاح.', in: 'إنت أصلاً في فريق.', nocode: 'الفريق مش موجود.', full: 'الفريق ده اكتمل (٥ أعضاء).' };
  async function tmCall(fn, args) {
    if (TM.busy) return; TM.busy = true; TM.msg = '';
    try { var r = await BP.db.rpc(fn, args); if (r && r.ok === false) TM.msg = TMERR[r.e] || 'حصل خطأ.'; } catch (e) { TM.msg = 'حصل خطأ، جرّب تاني.'; }
    TM.busy = false; await tmLoad();
  }
  A.tmReq = function (code) { tmCall('team_req', { code: code, myname: BP.S.name || '' }); };
  A.tmReqCancel = function () { tmCall('team_req_cancel', {}); };
  A.tmReqOk = function (u) { tmCall('team_req_ok', { p_u: u }); };
  A.tmReqNo = function (u) { tmCall('team_req_no', { p_u: u }); };
  BP.screens.teams = function () {
    if (!TM.board) { tmLoad(); return '<h2 class="title">فرق المذاكرة</h2><div class="card mut">بيحمّل...</div>'; }
    if (TM.board.err) return '<h2 class="title">فرق المذاكرة</h2><div class="card mut">حصل خطأ في التحميل.</div><button class="btn sm" onclick="BP.rerender()">تحديث</button>';
    var b = TM.board, m = b.mine, h = '<h2 class="title">فرق المذاكرة</h2><p class="mut">فريق من ٣ إلى ٥ طلبة. كل أسبوع الفرق بتتنافس على متوسط وقت المذاكرة للفرد. تختار فريق وتبعتله طلب انضمام، واللي عمل الفريق يوافق أو يرفض.</p>';
    if (TM.msg) h += '<div class="hint" style="margin-bottom:10px">' + esc(TM.msg) + '</div>';
    if (m) {
      h += '<div class="card"><h3>' + esc(m.name) + '</h3>' +
        m.members.map(function (x) { return '<div class="blk"><b style="flex:1">' + esc(x.n) + (x.me ? ' (إنت)' : '') + '</b><span class="mut">' + tmFmt(x.sec) + '</span></div>'; }).join('') +
        (m.members.length < 3 ? '<div class="mut" style="margin-top:8px;font-size:13px">محتاجين ' + (3 - m.members.length) + ' عضو كمان عشان الفريق يدخل المسابقة.</div>' : '') +
        '<button class="btn sm ghost" style="margin-top:10px" onclick="A.tmLeave()">اخرج من الفريق</button></div>';
      if (b.own) {
        var rq = b.reqs || [];
        h += '<div class="card"><h3>طلبات الانضمام</h3>' + (rq.length ? rq.map(function (r) {
          return '<div class="blk" style="align-items:center"><b style="flex:1">' + esc(r.n) + '</b>' +
            '<button class="btn sm" style="margin-inline-start:6px" onclick="A.tmReqOk(\'' + esc(r.u) + '\')">موافقة</button>' +
            '<button class="btn sm ghost" style="margin-inline-start:6px" onclick="A.tmReqNo(\'' + esc(r.u) + '\')">رفض</button></div>';
        }).join('') : '<div class="mut">مفيش طلبات دلوقتي.</div>') + '</div>';
      }
    } else if (b.myreq) {
      var tn = ''; (b.teams || []).forEach(function (t) { if (t.code === b.myreq) tn = t.name; });
      h += '<div class="card"><h3>طلبك مستني الموافقة</h3><div class="mut">بعثت طلب انضمام لفريق «' + esc(tn || b.myreq) + '» واللي عمله لسه بيراجع. أول ما يوافق هتبقى عضو.</div><button class="btn sm ghost" style="margin-top:10px" onclick="A.tmReqCancel()">ألغِ الطلب</button></div>';
    } else {
      h += '<div class="card"><h3>اعمل فريق</h3><input id="tmn" maxlength="30" placeholder="اسم الفريق" style="width:100%;box-sizing:border-box;padding:14px 12px;font-size:16px;min-height:48px;display:block"><button class="btn sm" style="margin-top:8px;width:100%;min-height:46px" onclick="A.tmMake()">إنشاء</button></div>';
      var ts = (b.teams || []).filter(function (t) { return t.n < 5; });
      h += '<div class="card"><h3>اطلب انضمام لفريق</h3>' + (ts.length ? ts.map(function (t) {
        return '<div class="blk" style="align-items:center"><div style="flex:1"><b>' + esc(t.name) + '</b><div class="mut" style="font-size:12px">' + t.n + ' أعضاء</div></div>' +
          '<button class="btn sm" onclick="A.tmReq(\'' + esc(t.code) + '\')">اطلب انضمام</button></div>';
      }).join('') : '<div class="mut">لسه مفيش فرق متاحة للانضمام.</div>') + '</div>';
    }
    var tops = (b.tops || []).filter(function (t) { return t.n >= 3; });
    h += '<div class="card"><h3>ترتيب الفرق الأسبوع ده</h3>' + (tops.length ? tops.map(function (t, i) {
      return '<div class="blk"><b style="width:26px">' + (i + 1) + '</b><div style="flex:1"><b>' + esc(t.name) + (m && m.code === t.code ? ' (فريقك)' : '') + '</b><div class="mut" style="font-size:12px">' + t.n + ' أعضاء، الإجمالي ' + tmFmt(t.sec) + '</div></div><span class="mut">' + tmFmt(t.avg) + ' للفرد</span></div>';
    }).join('') : '<div class="mut">لسه مفيش فريق مكتمل (٣ أعضاء على الأقل).</div>') + '</div><button class="btn sm ghost" onclick="BP.screens.teams.reload()">تحديث</button>';
    return h;
  };
  BP.screens.teams.reload = function () { TM.board = null; BP.rerender(); };


  /* ================= AI: «اشرحلي» في الامتحان + اقتراح تصحيح المقالي ================= */
  function aiCfg() { var c = window.BP_CONFIG || {}; return { url: String(c.supabaseUrl || '').replace(/\/$/, ''), anon: c.supabaseAnonKey || '' }; }
  function aiTok() { try { var s = JSON.parse(localStorage.getItem('bp:sb') || 'null'); return (s && s.access_token) || ''; } catch (e) { return ''; } }
  async function aiCall(body) {
    var c = aiCfg(), t = aiTok();
    if (!c.url || !t) return { ok: false, status: 401, j: {} };
    try {
      var r = await fetch(c.url + '/functions/v1/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: c.anon, Authorization: 'Bearer ' + t },
        body: JSON.stringify(body)
      });
      var j = null; try { j = await r.json(); } catch (e) {}
      return { ok: r.ok, status: r.status, j: j || {} };
    } catch (e) { return { ok: false, status: 0, j: {} }; }
  }
  function aiChip(label, fn) {
    var b = document.createElement('button');
    b.className = 'chip';
    b.style.cssText = 'margin-top:8px;font-size:12px;opacity:.9';
    b.textContent = label; b.onclick = fn;
    return b;
  }
  function aiNote(el, text, cls) {
    var d = document.createElement('div');
    d.className = 'hint' + (cls ? ' ' + cls : '');
    d.style.cssText = 'margin-top:8px;font-size:13px;line-height:1.9;white-space:pre-wrap';
    d.textContent = text;
    el.appendChild(d);
    return d;
  }
  function aiDoneList() {
    var h2 = document.querySelector('h2.title');
    if (!h2 || (h2.textContent || '').indexOf('اتسلّم الامتحان') < 0) return;
    if (document.querySelector('.ai-qlist')) return;
    var mine = (BP.C.exam_subs || []).filter(function (r) { return r.owner === (BP.user && BP.user.uid); }).sort(function (a, b) { return (b.data.ts || 0) - (a.data.ts || 0); })[0];
    if (!mine) return;
    var ex = BP.rows('exams').find(function (e) { return e._id === mine.data.exam; });
    if (!ex) return;
    var qs = (ex.qs || []).filter(function (q) { return q.type !== 'essay' && q.text; });
    if (!qs.length) return;
    var card = document.createElement('div');
    card.className = 'card ai-qlist';
    card.innerHTML = '<h3 style="margin-bottom:4px">شرح الأسئلة</h3><div class="mut" style="font-size:12px;margin-bottom:6px">دوس «اشرحلي» على أي سؤال تفهم ليه الإجابة الصح هي كذا.</div>';
    qs.forEach(function (q, i) {
      var row = document.createElement('div');
      row.style.cssText = 'padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08)';
      var t = document.createElement('div');
      t.style.cssText = 'font-size:14px;line-height:1.8';
      t.textContent = (i + 1) + '. ' + q.text;
      row.appendChild(t);
      var btn = aiChip('اشرحلي', async function () {
        if (btn.getAttribute('data-busy')) return;
        btn.setAttribute('data-busy', '1'); btn.textContent = 'بيجهز الشرح...';
        var r = await aiCall({ kind: 'explain', q: q.text, opts: (q.opts || []), pick: -1 });
        btn.removeAttribute('data-busy'); btn.textContent = 'اشرحلي';
        if (r.ok && r.j && r.j.text) { aiNote(row, r.j.text); btn.remove(); }
        else if (r.status === 429) { aiNote(row, 'وصلت حد النهاردة، ارجع بكرة.', 'ai-limit'); }
        else { aiNote(row, 'الشرح مش جاهز دلوقتي، جرّب تاني بعد شوية.', 'ai-limit'); }
      });
      row.appendChild(btn);
      card.appendChild(row);
    });
    var host = h2.parentNode;
    var anchor = document.querySelector('.ai-share');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor.nextSibling);
    else if (host) host.insertBefore(card, h2.nextSibling ? h2.nextSibling.nextSibling : null);
  }

  function aiGradeButtons() {
    var ins = document.querySelectorAll('input[id^="gs_"]');
    Array.prototype.forEach.call(ins, function (inp) {
      var m = (inp.id || '').match(/^gs_(.+)_(\d+)$/);
      if (!m) return;
      var block = inp.closest ? inp.closest('div[style*="margin-top:10px"]') : null;
      if (!block || block.querySelector('.ai-gr')) return;
      var row = inp.closest('.row') || inp.parentNode;
      var max = +inp.getAttribute('max') || 1, qd = '', an = '', md = '';
      var pres = block.querySelectorAll('div[style*="white-space:pre-wrap"]');
      if (pres.length) qd = (pres[0].textContent || '').trim();
      Array.prototype.forEach.call(block.querySelectorAll('.hint'), function (h) {
        var t = (h.textContent || '').trim();
        if (/^الإجابة النموذجية/.test(t)) md = t.replace(/^الإجابة النموذجية:\s*/, '');
        else if (!an) an = t;
      });
      var btn = aiChip('اقترح تصحيح بالـAI', async function () {
        if (btn.getAttribute('data-busy')) return;
        btn.setAttribute('data-busy', '1'); btn.textContent = 'بيصحح...';
        var r = await aiCall({ kind: 'grade', q: qd, ans: an, model: md, max: max });
        btn.removeAttribute('data-busy'); btn.textContent = 'اقترح تصحيح بالـAI';
        if (r.ok && r.j && typeof r.j.score === 'number') {
          inp.value = String(r.j.score);
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          var fb = document.getElementById('gf_' + m[1] + '_' + m[2]);
          if (fb) { fb.value = String(r.j.notes || ''); fb.dispatchEvent(new Event('input', { bubbles: true })); }
          var note = block.querySelector('.ai-gn');
          if (!note) { note = aiNote(block, '', 'ai-gn'); note.className = 'hint ai-gn'; }
          note.textContent = 'اقتراح AI: ' + r.j.score + ' من ' + max + '. عدّل لو محتاج، ومش هيتحفظ غير لما تدوس «حفظ التصحيح».';
        } else if (r.status === 403) { aiNote(block, 'الاقتراح ده للإدارة بس.', 'ai-limit'); }
        else { aiNote(block, 'الاقتراح مش جاهز دلوقتي، جرّب تاني.', 'ai-limit'); }
      });
      btn.className += ' ai-gr';
      row.parentNode.insertBefore(btn, row);
    });
  }
  function aiExamShare() {
    var h2 = document.querySelector('h2.title');
    if (!h2 || (h2.textContent || '').indexOf('اتسلّم الامتحان') < 0) return;
    var card = h2.nextElementSibling || document.querySelector('.card');
    if (!card || card.querySelector('.ai-share')) return;
    var mine = (BP.C.exam_subs || []).filter(function (r) { return r.owner === (BP.user && BP.user.uid); }).sort(function (a, b) { return (b.data.ts || 0) - (a.data.ts || 0); })[0];
    if (!mine) return;
    var d = mine.data || {};
    var sc = BP.examTotal(d), mx = BP.examMax(d);
    var txt = 'امتحان ' + (d.title || '') + ': ' + sc + ' من ' + mx + '\nبكالوريا بلس | ذاكر صح\nhttps://m7md-fathy.github.io/bakaloria-plus/\nالبوت: https://t.me/BakaloriaPlus_bot';
    var wrap = document.createElement('div');
    wrap.className = 'ai-share';
    wrap.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap';
    var b1 = aiChip('شير النتيجة', async function () {
      try {
        if (navigator.share) { await navigator.share({ title: 'بكالوريا بلس | ذاكر صح', text: txt }); return; }
      } catch (e) {}
      aiCopy(txt, b1);
    });
    var b2 = aiChip('انسخ النتيجة', function () { aiCopy(txt, b2); });
    b1.className += ' ai-s1'; b2.className += ' ai-s2';
    wrap.appendChild(b1); wrap.appendChild(b2);
    card.appendChild(wrap);
  }
  function aiCopy(txt, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = 'اتنسخت ✓'; setTimeout(function () { btn.textContent = o; }, 1600); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(done, function () { prompt('انسخ النتيجة:', txt); }); return; }
    } catch (e) {}
    prompt('انسخ النتيجة:', txt);
  }
  function aiCleanBot() {
    Array.prototype.forEach.call(document.querySelectorAll('a'), function (a) {
      var href = a.getAttribute('href') || '', tx = (a.textContent || '');
      if (/ZAKERSA7/i.test(href)) {
        var box = a.parentNode;
        a.remove();
        if (box && box.children && box.children.length === 0 && /text-align:center/.test(box.getAttribute('style') || '')) box.remove();
      }
    });
  }
  /* منع رسم لينك البوت على شهادات الكانفس */
  try {
    var _ft = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t) {
      if (typeof t === 'string' && /ZAKERSA7|t\.me\//i.test(t)) return;
      return _ft.apply(this, arguments);
    };
  } catch (e) {}
  try { if (window.BP_CONFIG) window.BP_CONFIG.botUrl = ''; } catch (e) {}
  var _renderAI = BP.render;
  BP.render = function () {
    var out = _renderAI.apply(this, arguments);
    try { setTimeout(function () { try { aiGradeButtons(); aiExamShare(); aiDoneList(); aiCleanBot(); } catch (e) {} }, 0); } catch (e) {}
    return out;
  };

  /* ================= رسالة قبل نهاية الشهر المجاني ================= */
  function freeWarn() {
    if (!BP.S || BP.isAdmin) return '';
    var s = mySub();
    if (s.st !== 'free' || BP.S.fwarn) return '';
    var left = Math.ceil((s.free - Date.now()) / 86400000);
    if (left < 0 || left > 3) return '';
    return '<div class="card" id="fwarn"><h3 style="margin-bottom:6px">فاضل ' + (left || 0) + ' يوم ويخلص شهرك المجاني</h3>' +
      '<div class="mut" style="line-height:1.9">بعد كده ليدربورد المشتركين وجديد المنصة هيقفوا عليك. اشترك بـ ' + SUB.price + ' جنيه لمدة شهرين وتكمل عادي.</div>' +
      '<div style="margin-top:10px"><button class="btn sm" onclick="A.subGo()">اشترك</button></div></div>';
  }
  var _homeW = BP.screens.home;
  if (typeof _homeW === 'function') {
    BP.screens.home = function () {
      var h = _homeW.apply(BP, arguments), w = freeWarn();
      if (!w) return h;
      try { setTimeout(function () { if (document.getElementById('fwarn') && BP.S && !BP.S.fwarn) { BP.S.fwarn = Date.now(); BP.save(); } }, 0); } catch (e) {}
      return w + h;
    };
  }

  /* ================= لينكات القناة والمجتمع والبوت ================= */
  var _moreL = BP.screens.more;
  if (typeof _moreL === 'function') {
    var _moreLAfter = _moreL.after;
    BP.screens.more = function () {
      var h = _moreL.apply(BP, arguments);
      var L = [['قناة واتساب', 'https://whatsapp.com/channel/0029VbDjJwT9MF8vEobm132L'], ['مجتمع واتساب', 'https://chat.whatsapp.com/K3PTQrflJKR0LDqGHTZLpU'], ['بوت تليجرام', 'https://t.me/BakaloriaPlus_bot']];
      return h + '<div class="card" style="margin-top:14px"><h3 style="margin-bottom:4px">تابعنا</h3>' + L.map(function (x) {
        return '<a href="' + x[1] + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.08);color:inherit;text-decoration:none"><b>' + x[0] + '</b><span class="mut" style="font-size:12px">فتح ↗</span></a>';
      }).join('') + '</div>';
    };
    if (_moreLAfter) BP.screens.more.after = _moreLAfter;
  }


  /* ================= صفحة تعريفية قبل التسجيل ================= */
  var ST = { s: null, asked: false };
  async function stLoad() {
    try { ST.s = await BP.db.rpc('public_stats'); } catch (e) { ST.s = null; }
    BP.rerender();
  }
  function introHtml() {
    if (!ST.asked) { ST.asked = true; stLoad(); }
    var s = ST.s || {}, n = function (x) { return (x == null ? '—' : String(x)); };
    return '<div class="card" style="text-align:center;margin-bottom:14px">' +
      '<div class="kufi" style="color:var(--yt);font-size:13px;letter-spacing:1px">بكالوريا بلس | ذاكر صح</div>' +
      '<h2 class="title" style="margin:8px 0 6px">ذاكر صح، ووصل للي إنت عايزه</h2>' +
      '<div class="mut" style="line-height:1.9">امتحانات وملخصات ومتابعة لكل اللي بتذاكره — وأول شهر مجاني.</div>' +
      '<div style="display:flex;gap:8px;justify-content:center;margin:14px 0 2px;flex-wrap:wrap">' +
        '<div class="hint" style="flex:1;min-width:86px;text-align:center"><b style="font-size:20px;color:var(--yt)">' + n(s.exams) + '</b><div class="mut" style="font-size:12px">امتحان</div></div>' +
        '<div class="hint" style="flex:1;min-width:86px;text-align:center"><b style="font-size:20px;color:var(--yt)">' + n(s.summaries) + '</b><div class="mut" style="font-size:12px">ملخص</div></div>' +
        '<div class="hint" style="flex:1;min-width:86px;text-align:center"><b style="font-size:20px;color:var(--yt)">' + n(s.students) + '</b><div class="mut" style="font-size:12px">طالب</div></div>' +
      '</div>' +
      '<button class="btn" style="width:100%;margin-top:14px" onclick="A.introGo()">ابدأ مجانًا</button></div>';
  }
  A.introGo = function () {
    try { A.lmode('up'); } catch (e) {}
    setTimeout(function () { var el = document.getElementById('lph'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} el.focus(); } }, 80);
  };
  var _login = BP.screens.login;
  if (typeof _login === 'function') {
    BP.screens.login = function () { return introHtml() + _login.apply(BP, arguments); };
  }

})();
