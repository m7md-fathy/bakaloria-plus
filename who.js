/* «مين عمل ده» — صفحة تقدير تظهر أول حاجة للطالب بعد الدخول، ونصّها قابل للتعديل من الإدارة.
   ملف مستقل: بيضيف الشاشة والتحكم من غير ما يلمس أي كود تاني. */
(function () {
  var BP = window.BP; if (!BP) return;
  var DEF = {
    name: 'محمد فتحي',
    project: 'بكالوريا بلس | ذاكر صح',
    line: 'طالب في تانية بكالوريا عملها عشان زمايله يلاقوا اللي يساعدهم.',
    on: true
  };
  function cr() {
    var s = (BP.C && BP.C.set && BP.C.set.credits) || {};
    return {
      name: (s.name || DEF.name),
      project: (s.project || DEF.project),
      line: (s.line || DEF.line),
      on: s.on !== false
    };
  }
  BP.credits = cr;

  BP.screens.who = function () {
    var c = cr();
    return '<div class="card" style="max-width:520px;margin:18px auto;text-align:center">' +
      '<div class="kufi" style="color:var(--yt);font-size:13px;letter-spacing:1px">مين عمل ده</div>' +
      '<h2 class="title" style="margin:10px 0 6px">' + BP.esc(c.name) + '</h2>' +
      '<div class="mut" style="font-size:15px">' + BP.esc(c.project) + '</div>' +
      '<div style="margin:16px 0 4px;line-height:1.9">' + BP.esc(c.line) + '</div>' +
      '<div style="margin-top:22px"><button class="btn" onclick="A.whoDone()">يلا نبدأ</button></div>' +
      '</div>';
  };

  var A = window.A = window.A || {};
  A.whoDone = function () { try { sessionStorage.setItem('bp_who', '1'); } catch (e) {} BP.render(); };
  A.whoOpen = function () { try { sessionStorage.removeItem('bp_who'); } catch (e) {} BP.render(); };

  /* تظهر أول حاجة بعد الدخول — مرة واحدة في كل جلسة، ومش للأدمن */
  var _render = BP.render;
  BP.render = function () {
    try {
      if (BP.user && BP.S && !BP.isAdmin && cr().on) {
        var seen = false; try { seen = sessionStorage.getItem('bp_who') === '1'; } catch (e) {}
        if (!seen) {
          var m = document.getElementById('main'), n = document.getElementById('nav');
          if (m) m.innerHTML = BP.screens.who();
          if (n) n.innerHTML = '';
          return;
        }
      }
    } catch (e) {}
    return _render.apply(BP, arguments);
  };

  /* تعديل النص من الإدارة */
  var _admin = BP.screens.admin;
  if (typeof _admin === 'function') {
    var _adminAfter = _admin.after;
    BP.screens.admin = function () {
      var h = _admin.apply(BP, arguments);
      var c = cr();
      return h + '<div class="card" style="margin-top:14px"><h3 class="kufi" style="color:var(--yt)">مين عمل ده</h3>' +
        '<div class="mut" style="margin-bottom:10px">النص اللي بيظهر للطالب أول ما يدخل. سيب أي خانة فاضية عشان ترجع للنص الأصلي.</div>' +
        '<label class="mut">الاسم</label><input id="crName" value="' + BP.esc(c.name) + '">' +
        '<label class="mut">اسم المشروع</label><input id="crProject" value="' + BP.esc(c.project) + '">' +
        '<label class="mut">السطر القصير</label><textarea id="crLine" rows="3">' + BP.esc(c.line) + '</textarea>' +
        '<label style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" id="crOn" ' + (c.on ? 'checked' : '') + '> تظهر للطلبة</label>' +
        '<div><button class="btn sm" onclick="A.crSave()">حفظ</button> <button class="btn sm ghost" onclick="A.whoOpen()">معاينة</button></div>' +
        '</div>';
    };
    if (_adminAfter) BP.screens.admin.after = _adminAfter;
  }

  A.crSave = function () {
    var g = function (id) { var e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; };
    var on = !!(document.getElementById('crOn') || {}).checked;
    var d = { name: g('crName') || DEF.name, project: g('crProject') || DEF.project, line: g('crLine') || DEF.line, on: on, ts: Date.now() };
    BP.db.put('settings', 'credits', d).then(function () {
      alert('اتحفظ');
      return BP.loadCol('settings');
    }).then(function () { BP.rerender(); }).catch(function (e) { alert('الحفظ فشل: ' + e.message); });
  };
})();
