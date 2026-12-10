var P = {
  name: '',
  cls: 'Class 10',
  sec: '',
  roll: '',
  school: '',
  parent: '',
  phone: '',
  email: '',
  dob: '',
  photo: '',
  progress: {}
};

var U = null,
  ready = false,
  failed = false,
  TESTS = [],
  ALUMNI = [],
  mode = 'login',
  busy = false,
  splashStart = Date.now(),
  MIN_SPLASH_MS = 3400;

var LINKS = {
  linkedin: '',
  instagram: 'https://www.instagram.com/udaaniq.in_?bqrl=MWxhdHd0cjAyazhobw==',
  youtube: 'https://youtube.com/@udaaniqeducation?si=rbViJ0SQqSRXQXUN'
};

var GOOGLE_SVG = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

var PILL_LOGO = '<svg width="20" height="22" viewBox="0 0 34 38"><circle cx="5" cy="8" r="3.4" fill="#e8690b"/><path d="M5 14v9a10 10 0 0020 0V14" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M19 11l6-6 6 6" fill="none" stroke="#e8690b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

var BACK = '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M12 4l-6 6 6 6M6 10h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Back';

function E(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function hideSplash() {
  var sp = document.getElementById('splash');
  if (!sp || sp.dataset.hiding) return;
  sp.dataset.hiding = '1';
  var elapsed = Date.now() - splashStart;
  var wait = Math.max(0, MIN_SPLASH_MS - elapsed);
  setTimeout(function() {
    sp.classList.add('hide');
    setTimeout(function() {
      if (sp.parentNode) sp.style.display = 'none';
    }, 500);
  }, wait);
}

function toggleMenu() {
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuBtn');
  if (!nav) return;
  var open = nav.classList.toggle('show');
  if (btn) btn.classList.toggle('open', open);
}

function closeMenu() {
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuBtn');
  if (nav) nav.classList.remove('show');
  if (btn) btn.classList.remove('open');
}

function toast(msg) {
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._tt);
  window._tt = setTimeout(function() {
    el.classList.remove('show');
  }, 2800);
}

function displayName() {
  if (P.name && P.name.trim()) return P.name.trim();
  if (P.email) return P.email.split('@')[0];
  return 'Student';
}

function av() {
  var initial = (displayName()[0] || 'S').toUpperCase();
  return P.photo
    ? '<img src="' + E(P.photo) + '" alt="" onerror="this.parentNode.textContent=\'' + initial + '\'">'
    : initial;
}

function home() {
  var T = [
    ['#courses', 'My Courses', '<rect x="5" y="6" width="30" height="20" rx="3"/><path d="M15 34h10M20 26v8"/><path class="a" d="M16 12l-4 4 4 4M24 12l4 4-4 4"/>', 'Web Development (Frontend) · Interactive Lessons & Labs'],
    ['#tests', 'My Tests', '<path d="M10 5h14l7 7v23H10z"/><path d="M24 5v7h7"/><path class="a" d="M15 20h12M15 26h12"/>', 'Upcoming assessments & your scorecards'],
    ['#social', 'Go Social', '<path d="M7 16v8h6l12 7V9l-12 7z"/><path d="M13 24l2 8h4l-2-6"/><path class="a" d="M31 14v12"/>', 'Follow Udaaniq.in on Instagram, YouTube & LinkedIn'],
    ['#alumni', 'Alumni', '<path d="M3 15l17-8 17 8-17 8z"/><path d="M10 19v8c0 3 20 3 20 0v-8"/><path class="a" d="M36 16v10"/>', 'Meet students who built real skills with us'],
    ['#profile', 'Profile', '<circle cx="20" cy="14" r="6"/><path class="a" d="M8 34c0-7 5-11 12-11s12 4 12 11"/>', 'View & update your student details']
  ];

  var subLine = [P.cls, P.sec ? 'Section ' + P.sec : '', P.school].filter(Boolean).join(' · ') || 'Welcome to Udaaniq.in Student Portal';

  return (
    '<div class="hero">' +
      '<h1>Hello, ' + E(displayName()) + ' 👋</h1>' +
      '<p>' + E(subLine) + '</p>' +
    '</div>' +
    '<div class="exc">' +
      '<h2>Explore Dashboard</h2>' +
      '<div class="ex">' +
        T.map(function(t) {
          return '<a class="eb" href="' + t[0] + '"><div class="bd"><svg viewBox="0 0 40 40">' + t[2] + '</svg></div>' + t[1] + '<span>' + t[3] + '</span><em>→</em></a>';
        }).join('') +
      '</div>' +
    '</div>'
  );
}

function emptyBox(t, s) {
  return '<div class="card"><div class="empty"><b>' + t + '</b><p style="margin:6px 0 0;font-size:14px">' + s + '</p></div></div>';
}

function social() {
  var S = [
    { name: 'Instagram', icon: '◎', bg: 'linear-gradient(45deg,#f9a03f,#e1306c,#833ab4)', url: LINKS.instagram, desc: 'Reels, events & student highlights', soon: false },
    { name: 'YouTube', icon: '▶', bg: '#ff0000', url: LINKS.youtube, desc: 'Watch video lessons & tutorials', soon: false },
    { name: 'LinkedIn', icon: 'in', bg: '#0a66c2', url: LINKS.linkedin, desc: 'Official updates & announcements', soon: true }
  ];
  return (
    '<h1>Go Social</h1>' +
    '<div class="soc">' +
      S.map(function(s) {
        if (s.soon || !s.url) {
          return (
            '<div class="sc2 soon-card">' +
              '<div class="si" style="background:' + s.bg + '">' + s.icon + '</div>' +
              '<b>' + s.name + '</b>' +
              '<small>Udaaniq.in · ' + s.desc + '</small>' +
              '<span class="fl soon-fl">Coming Soon</span>' +
            '</div>'
          );
        }
        return (
          '<a class="sc2" href="' + E(s.url) + '" target="_blank" rel="noopener">' +
            '<div class="si" style="background:' + s.bg + '">' + s.icon + '</div>' +
            '<b>' + s.name + '</b>' +
            '<small>Udaaniq.in · ' + s.desc + '</small>' +
            '<span class="fl">Visit Channel →</span>' +
          '</a>'
        );
      }).join('') +
    '</div>'
  );
}

function alumniV() {
  return (
    '<h1>Alumni</h1>' +
    (ALUMNI.length
      ? '<div class="al">' +
          ALUMNI.map(function(a) {
            return (
              '<div class="ac">' +
                '<div class="av">' + (a.photo ? '<img src="' + E(a.photo) + '" alt="">' : E((a.name || '?')[0])) + '</div>' +
                '<b>' + E(a.name) + '</b>' +
                '<small>' + E(a.batch) + '</small>' +
                '<small style="color:var(--text);font-weight:600;margin-top:8px">' + E(a.role) + '</small>' +
                '<small>' + E(a.college) + '</small>' +
                '<span class="tag">Udaaniq Alumni</span>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      : emptyBox('Alumni directory coming soon', 'Stories and profiles of Udaaniq learners will appear here.'))
  );
}

function profile() {
  var f = [
    ['name', 'Full Name', 'Enter Full Name'],
    ['cls', 'Class', 'Enter Class (e.g. Class 10 or 12th Plus)'],
    ['sec', 'Section', 'Enter Section'],
    ['roll', 'Roll Number', 'Enter Roll Number'],
    ['school', 'School / Institute Name', 'Enter School or Institute Name'],
    ['dob', 'Date of Birth', 'Select Date of Birth'],
    ['parent', 'Parent / Guardian Name', 'Enter Parent or Guardian Name'],
    ['phone', 'Phone / WhatsApp Number', 'Enter Phone or WhatsApp Number']
  ];

  return (
    '<h1>My Profile</h1>' +
    '<div class="card">' +
      '<div class="pf">' +
        '<div class="av">' + av() + '</div>' +
        '<div>' +
          '<h2 style="margin:0 0 2px">' + E(displayName()) + '</h2>' +
          '<div style="color:var(--mute);font-size:14px;margin-bottom:12px">' + E(P.email) + '</div>' +
          '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px">' +
            '<label class="btn g" style="cursor:pointer;display:inline-flex">Change Photo<input type="file" accept="image/*" hidden onchange="photo(this)"></label>' +
            '<button class="out-btn" onclick="FB.logout()">Log out</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="card">' +
      '<h2>Personal & School Details</h2>' +
      '<div class="fields">' +
        f.map(function(x) {
          return (
            '<div>' +
              '<label>' + x[1] + '</label>' +
              '<input id="f_' + x[0] + '" placeholder="' + x[2] + '" value="' + E(P[x[0]]) + '" type="' + (x[0] == 'dob' ? 'date' : 'text') + '">' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<button onclick="save()">Save Profile</button>' +
    '</div>'
  );
}

function save() {
  var o = {};
  ['name', 'cls', 'sec', 'roll', 'school', 'dob', 'parent', 'phone'].forEach(function(k) {
    o[k] = document.getElementById('f_' + k).value.trim();
  });
  Object.assign(P, o);
  FB.saveProfile(o)
    .then(function() {
      route();
      toast('Profile updated successfully!');
    })
    .catch(function() {
      toast('Could not save profile. Check connection.');
    });
}

function photo(i) {
  var f = i.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function() {
    var im = new Image();
    im.onload = function() {
      var s = 256, c = document.createElement('canvas'), m = Math.min(im.width, im.height);
      c.width = c.height = s;
      c.getContext('2d').drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, s, s);
      P.photo = c.toDataURL('image/jpeg', 0.78);
      FB.saveProfile({ photo: P.photo }).then(function() {
        route();
        toast('Profile photo updated!');
      });
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
}

function setMode(m) {
  mode = m;
  busy = false;
  route();
}

function togglePw() {
  var inp = document.getElementById('a_pw');
  var btn = document.getElementById('pw_btn');
  if (!inp) return;
  if (inp.type === 'password') {
    inp.type = 'text';
    btn.textContent = 'Hide';
  } else {
    inp.type = 'password';
    btn.textContent = 'Show';
  }
}

function isLocalHost() {
  var h = location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || location.protocol === 'file:';
}

function authV() {
  var s = mode === 'signup';
  var f = mode === 'forgot';
  var nt = window.FIREBASE_CONFIG.apiKey.indexOf('PASTE') === 0
    ? '<div class="notice">Preview mode: Firebase is not connected yet. Paste your Firebase config in js/config.js.</div>'
    : '';

  var classOptions = [
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12',
    '12th Plus'
  ];

  return (
    '<div class="auth-wrap">' +
      '<div class="auth-card">' +
        '<div class="auth-pill-wrap">' +
          '<div class="auth-pill">' + PILL_LOGO + '<span>Udaan<i>iq</i>.in</span></div>' +
        '</div>' +
        nt +
        (!f
          ? '<div class="auth-tabs">' +
              '<button type="button" class="' + (!s ? 'on' : '') + '" onclick="setMode(\'login\')">Log In</button>' +
              '<button type="button" class="' + (s ? 'on' : '') + '" onclick="setMode(\'signup\')">Sign Up</button>' +
            '</div>'
          : '') +
        '<h1>' + (s ? 'Create account' : f ? 'Reset password' : 'Welcome back') + '</h1>' +
        '<p class="sub2">' + (s ? 'Join Udaaniq.in to start learning' : f ? 'Enter your registered email to get a password reset link' : 'Log in to your student dashboard') + '</p>' +

        (!f
          ? '<button type="button" class="google-btn" id="g_btn" onclick="doGoogle()">' +
              GOOGLE_SVG + '<span>Continue with Google</span>' +
            '</button>' +
            '<div class="or-div">or</div>'
          : '') +

        '<form method="post" autocomplete="on" onsubmit="event.preventDefault();doAuth()">' +
          (s
            ? '<div class="auth-row">' +
                '<div class="f"><label for="a_name">Full Name</label><input type="text" id="a_name" name="name" autocomplete="name" placeholder="Enter Full Name" required></div>' +
                '<div class="f"><label for="a_cls">Class</label><select id="a_cls" name="class">' +
                  classOptions.map(function(opt) {
                    return '<option value="' + opt + '"' + (opt === 'Class 10' ? ' selected' : '') + '>' + opt + '</option>';
                  }).join('') +
                '</select></div>' +
              '</div>'
            : '') +

          '<div class="f">' +
            '<label for="a_email">Email Address</label>' +
            '<input type="email" id="a_email" name="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="Enter Email Address" required>' +
          '</div>' +

          (!f
            ? '<div class="f">' +
                '<div class="pw-head">' +
                  '<label for="a_pw">Password</label>' +
                  (!s ? '<a class="forgot-lnk" onclick="setMode(\'forgot\')">Forgot password?</a>' : '') +
                '</div>' +
                '<div class="pw-wrap">' +
                  '<input type="password" id="a_pw" name="password" autocomplete="' + (s ? 'new-password' : 'current-password') + '" placeholder="' + (s ? 'Create Password (min. 6 characters)' : 'Enter Password') + '" required>' +
                  '<button type="button" id="pw_btn" class="pw-eye" onclick="togglePw()">Show</button>' +
                '</div>' +
              '</div>'
            : '') +

          '<div class="er" id="er"></div>' +
          '<button type="submit" class="full" id="sub_btn">' + (s ? 'Create Account' : f ? 'Send Reset Link' : 'Log In') + '</button>' +
        '</form>' +

        (f ? '<a class="back-lnk" onclick="setMode(\'login\')">← Back to Log In</a>' : '') +
      '</div>' +
    '</div>'
  );
}

function authErrText(e) {
  var map = {
    'auth/invalid-credential': 'Incorrect email or password.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Try again.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/email-already-in-use': 'This email is already registered. Please log in.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/missing-password': 'Please enter your password.',
    'auth/missing-email': 'Please enter your email address.',
    'auth/popup-closed-by-user': 'Google sign-in popup was closed before completing.',
    'auth/popup-blocked': 'Popup blocked by browser. Please allow popups and try again.',
    'auth/cancelled-popup-request': 'Sign-in cancelled. Please try again.',
    'auth/unauthorized-domain': isLocalHost()
      ? 'Local preview (' + location.hostname + ') is not added in Firebase Auth > Settings > Authorized domains. Use Email/Password here, or test Google Sign-In on your live domain (udaaniq.in).'
      : 'Domain (' + location.hostname + ') is not authorized in Firebase Console > Authentication > Settings > Authorized domains.',
    'x/name': 'Please enter your full name.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.'
  };
  return map[e && e.code] || (e && e.message) || 'Something went wrong. Please try again.';
}

async function doGoogle() {
  if (busy) return;
  var er = document.getElementById('er');
  var gb = document.getElementById('g_btn');
  er.style.color = '';
  er.textContent = '';

  if (!window.FB || !window.FB.googleLogin) {
    er.textContent = 'Firebase is not connected yet.';
    return;
  }

  busy = true;
  if (gb) {
    gb.disabled = true;
    gb.innerHTML = GOOGLE_SVG + '<span>Connecting to Google...</span>';
  }

  try {
    await window.FB.googleLogin();
  } catch (e) {
    busy = false;
    if (gb) {
      gb.disabled = false;
      gb.innerHTML = GOOGLE_SVG + '<span>Continue with Google</span>';
    }
    er.textContent = authErrText(e);
  }
}

async function doAuth() {
  if (busy) return;
  var g = function(i) {
    var e = document.getElementById(i);
    return e ? e.value.trim() : '';
  };
  var er = document.getElementById('er');
  var btn = document.getElementById('sub_btn');
  var em = g('a_email');
  var pe = document.getElementById('a_pw');
  var pw = pe ? pe.value : '';

  er.style.color = '';
  er.textContent = '';

  if (!window.FB) {
    er.textContent = 'Firebase is not connected yet.';
    return;
  }

  busy = true;
  var oldLabel = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = mode === 'signup' ? 'Creating account...' : mode === 'forgot' ? 'Sending link...' : 'Logging in...';
  }

  try {
    if (mode === 'signup') {
      if (!g('a_name')) throw { code: 'x/name' };
      await FB.signup({ name: g('a_name'), cls: g('a_cls'), email: em, pw: pw });
    } else if (mode === 'forgot') {
      await FB.reset(em);
      busy = false;
      if (btn) {
        btn.disabled = false;
        btn.textContent = oldLabel;
      }
      er.style.color = '#34d399';
      er.textContent = 'Password reset link sent! Check your inbox or spam folder.';
    } else {
      await FB.login(em, pw);
    }
  } catch (e) {
    busy = false;
    if (btn) {
      btn.disabled = false;
      btn.textContent = oldLabel;
    }
    er.textContent = authErrText(e);
  }
}

function boot(p, t, a, s) {
  U = 1;
  busy = false;
  P = Object.assign({}, P, p);
  if (typeof syncModule1ProgressFromProfile === 'function') {
    syncModule1ProgressFromProfile(P);
  }
  TESTS = t;
  ALUMNI = a;
  if (s && s.instagram) LINKS.instagram = s.instagram;
  if (s && s.youtube) LINKS.youtube = s.youtube;
  if (s && s.linkedin) LINKS.linkedin = s.linkedin;
  ready = true;
  route();
  hideSplash();
}

function authOut() {
  var was = U;
  U = null;
  busy = false;
  ready = true;
  if (was) {
    location.hash = '';
    location.reload();
  } else {
    route();
    hideSplash();
  }
}

function failNow() {
  failed = true;
  route();
  hideSplash();
}

function route() {
  var h = location.hash || '#home',
    app = document.getElementById('app');
  document.body.className = U ? '' : 'out';

  if (!ready) {
    if (failed) {
      app.innerHTML = emptyBox('Could not connect to Firebase', E(window.fbError || 'Open the site with Live Server (http://localhost) and check your Firebase config and internet.'));
    }
    return;
  }

  if (!U) {
    app.innerHTML = authV();
    return;
  }

  var viewHtml = '';
  var hideDefaultBack = false;
  if (h === '#courses') {
    viewHtml = typeof renderCoursesView === 'function' ? renderCoursesView() : '';
    if (typeof courseState !== 'undefined' && (courseState.view === 'modules' || courseState.view === 'module1')) {
      hideDefaultBack = true;
    }
  } else if (h === '#tests') {
    viewHtml = typeof renderTestsView === 'function' ? renderTestsView(TESTS, P.scores) : '';
  } else if (h === '#social') {
    viewHtml = social();
  } else if (h === '#profile') {
    viewHtml = profile();
  } else if (h === '#alumni') {
    viewHtml = alumniV();
  } else {
    h = '#home';
    viewHtml = home();
  }

  app.innerHTML = (h === '#home' || hideDefaultBack ? '' : '<a class="back" href="#home">' + BACK + '</a>') + viewHtml;
  document.getElementById('mini').innerHTML = av();
  closeMenu();
  document.querySelectorAll('#nav a').forEach(function(a) {
    a.className = a.getAttribute('href') == h ? 'on' : '';
  });
}

document.addEventListener('click', function(e) {
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuBtn');
  if (nav && nav.classList.contains('show') && !nav.contains(e.target) && btn && !btn.contains(e.target)) {
    closeMenu();
  }
});

addEventListener('hashchange', function() {
  if (location.hash !== '#courses' && typeof courseState !== 'undefined') {
    courseState.view = 'list';
  }
  route();
  scrollTo(0, 0);
});

route();

if (window.FIREBASE_CONFIG.apiKey.indexOf('PASTE') == 0) {
  authOut();
} else {
  setTimeout(function() {
    if (!ready) {
      failed = true;
      route();
      hideSplash();
    }
  }, 12000);
}
