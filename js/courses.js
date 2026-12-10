var COURSE_ICONS = {
  web: '<svg viewBox="0 0 40 40" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="6" width="30" height="21" rx="3"/><path d="M15 34h10M20 27v7M16 13l-4 4 4 4M24 13l4 4-4 4"/></svg>'
};

var MODULE1_TOPICS = [
  {
    id: 0,
    num: 'Topic 1.1',
    title: 'Web Development क्या है?',
    shortDesc: 'Internet par websites aur web apps banane ki kala ko real-life examples se samjhein.',
    story: '<b>Socho aapke shehar mein ek nayi dukan khul rahi hai!</b> Offline dukan banane ke liye eent, cement, paint aur furniture lagta hai. Bilkul waise hi, Internet ki duniya mein apni digital dukan ya platform banane ke process ko <b>Web Development</b> kehte hain.<br><br>Frontend Development mein 3 main pillars hote hain:<br>• <b>HTML (Skeleton/Structure):</b> Jaise ghar ki deewarein aur kamre.<br>• <b>CSS (Design/Paint):</b> Jaise rang, tiles, lights aur sundar decoration.<br>• <b>JavaScript (Brain/Electricity):</b> Jaise switch dabane par pankha chalna ya bell bajna.',
    simTitle: 'Interactive Lab: X-Ray Mode (Dekho Bina CSS/JS Website Kaisi Dikhti Hai)',
    simTabs: [
      {
        label: '1. Sirf HTML (Skeleton)',
        html: '<div style="background:#fff;color:#000;padding:12px;border-radius:6px;font-family:serif"><h3 style="margin:0 0 6px">Udaaniq Store</h3><p style="margin:0 0 8px">Welcome to our website</p><button style="all:revert">Buy Now</button></div><div style="margin-top:8px;font-size:12.5px;color:#93c5fd">👆 Dekha? Bina CSS ke website bilkul plain black & white text hoti hai!</div>'
      },
      {
        label: '2. HTML + CSS (Styled)',
        html: '<div style="background:linear-gradient(135deg,#1e3a8a,#2563eb);color:#fff;padding:16px;border-radius:10px"><h3 style="margin:0 0 4px">Udaaniq Store ✨</h3><p style="margin:0 0 10px;opacity:0.9">Ab design, colors aur rounded button aa gaya!</p><span style="background:#e8690b;padding:6px 14px;border-radius:6px;font-weight:700;font-size:12px">Buy Now</span></div>'
      },
      {
        label: '3. HTML + CSS + JS (Interactive)',
        html: '<div style="background:#0f172a;color:#fff;padding:16px;border-radius:10px;border:1px solid #38bdf8"><h3 style="margin:0 0 4px">Udaaniq Smart Store ⚡</h3><p style="margin:0 0 8px;color:#7dd3fc">Cart Items: <b>1 Added!</b> (JavaScript ne click par count badha diya)</p><span style="background:#16a34a;padding:6px 14px;border-radius:6px;font-weight:700;font-size:12px">✓ Added to Cart</span></div>'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Website ka skeleton (structure) banane ke liye kaunsi language use hoti hai?',
        opts: ['CSS', 'HTML', 'Photoshop'],
        ans: 1
      },
      {
        q: 'Website ko sundar colors, fonts aur layout dene ka kaam kiska hai?',
        opts: ['CSS', 'Domain', 'Web Server'],
        ans: 0
      }
    ]
  },
  {
    id: 1,
    num: 'Topic 1.2',
    title: 'Website और Web Application में अंतर',
    shortDesc: 'Kab koi site sirf "Website" hoti hai aur kab woh "Web App" ban jaati hai?',
    story: '<b>Ek Digital Notice Board vs Ek Smart ATM Machine!</b><br>Jab aap kisi school ya news ki site kholte hain, toh wahan aap sirf information padhte hain — isse <b>Website</b> kehte hain.<br><br>Lekin jab aap <b>YouTube, Instagram, Gmail ya Udaaniq Dashboard</b> kholte hain, toh aap wahan login karte hain, video upload karte hain, quiz dete hain aur apna data save karte hain — isse <b>Web Application (Web App)</b> kehte hain!',
    vsLeftTitle: '📰 Website (Read & Inform)',
    vsLeft: [
      'Main goal: User ko jaankari dena',
      'User zyada tar sirf content padhta ya dekhta hai',
      'Examples: Wikipedia, School Info Site, Blog'
    ],
    vsRightTitle: '⚡ Web Application (Interact & Work)',
    vsRight: [
      'Main goal: User se kaam karwana aur data save karna',
      'Login, Signup, Cart, Chat, Dashboard jaise features',
      'Examples: YouTube, Amazon, Gmail, Udaaniq.in'
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Inme se kaunsa ek "Web Application" ka example hai?',
        opts: ['Ek simple school information page', 'Gmail ya YouTube jisme aap login karke kaam karte hain', 'Ek static PDF notice'],
        ans: 1
      },
      {
        q: 'Website aur Web Application mein sabse bada antar kya hai?',
        opts: ['Website phone par nahi chalti', 'Web Application mein user interaction aur data processing zyada hoti hai', 'Website mein internet nahi lagta'],
        ans: 1
      }
    ]
  },
  {
    id: 2,
    num: 'Topic 1.3',
    title: 'Frontend, Backend और Full Stack',
    shortDesc: 'Restaurant ke dining hall aur kitchen ke example se poora architecture samjhein.',
    story: '<b>Chalo ek Restaurant chalte hain! 🍕</b><br>• <b>Frontend (Dining Hall & Menu Card):</b> Jo kuch aapko screen par dikhta hai — buttons, colors, animations, text. Jaise restaurant ki sundar tables aur menu card.<br>• <b>Backend (Kitchen & Chef):</b> Jo parde ke peeche chalta hai — aapka password check karna, quiz ka score database mein save karna. Jaise kitchen mein chef khana banata hai.<br>• <b>Full Stack Developer (All-Rounder):</b> Woh developer jo Frontend aur Backend dono bana sakta hai!',
    simTitle: 'Interactive Lab: Restaurant Architecture Explorer',
    simTabs: [
      {
        label: '🎨 Frontend (Client Side)',
        html: '<b>Technologies:</b> HTML, CSS, JavaScript, React<br><b>Kaam:</b> User ko clean UI dikhana aur button clicks ko Backend tak bhejna. (Jaise Waiter order lekar kitchen jaata hai)'
      },
      {
        label: '⚙️ Backend (Server Side)',
        html: '<b>Technologies:</b> Node.js, Python, Java, Firebase / MongoDB<br><b>Kaam:</b> Login verify karna, database mein marks save karna aur security sambhalna. (Jaise Kitchen & Store Room)'
      },
      {
        label: '🚀 Full Stack Developer',
        html: '<b>Power:</b> Frontend + Backend + Database<br><b>Kaam:</b> Poori application akela end-to-end design, code aur launch kar sakta hai!'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'User ko browser screen par jo buttons, colors aur layout dikhai dete hain, use kya kehte hain?',
        opts: ['Backend', 'Frontend', 'Database'],
        ans: 1
      },
      {
        q: 'Jo developer Frontend aur Backend dono par kaam kar sakta hai, use kya kehte hain?',
        opts: ['Graphic Designer', 'Full Stack Developer', 'Hardware Engineer'],
        ans: 1
      }
    ]
  },
  {
    id: 3,
    num: 'Topic 1.4',
    title: 'Website कैसे काम करती है?',
    shortDesc: 'Address bar mein URL type karke Enter dabane ke baad 1 second mein kya-kya hota hai?',
    story: '<b>Jaise hi aap browser mein www.udaaniq.in likhkar Enter dabate hain, parde ke peeche 4 steps bijli ki tezi se hote hain:</b><br><br>1️⃣ <b>Request:</b> Aapka Browser (Client) internet ke through Server ko sandesh bhejta hai: <i>"Mujhe udaaniq.in ka home page chahiye!"</i><br>2️⃣ <b>DNS Lookup:</b> Phonebook ki tarah domain name ka asli IP address dhunda jaata hai.<br>3️⃣ <b>Server Processing:</b> Server files (HTML, CSS, JS) taiyar karta hai.<br>4️⃣ <b>Response:</b> Server woh files waapas bhejta hai aur aapka Browser unhe sundar page bana kar screen par dikha deta hai!',
    simTitle: 'Live Simulator: Click Karke Dekho Packet Kaise Travel Karta Hai',
    simTabs: [
      {
        label: 'Step 1: Browser Request 📤',
        html: '💻 <b>Your Laptop/Phone:</b> "GET /index.html HTTP/1.1" → Request Internet cable/Wi-Fi se nikal kar Server ki taraf ja rahi hai...'
      },
      {
        label: 'Step 2: Server Check 🖥️',
        html: '🏢 <b>Udaaniq Cloud Server:</b> Request mil gayi! User verified hai. HTML, CSS aur JS files pack ki ja rahi hain (Status: 200 OK)...'
      },
      {
        label: 'Step 3: Screen Render ✨',
        html: '🎉 <b>Browser Screen:</b> Files download ho gayi! Browser ne code padh kar aapke saamne Udaaniq Dashboard render kar diya!'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Jab aap browser mein koi website kholte hain, toh sabse pehle kaun kisko Request bhejta hai?',
        opts: ['Server, Browser ko', 'Browser (Client), Web Server ko', 'Monitor, Keyboard ko'],
        ans: 1
      },
      {
        q: 'Server se aane waale HTML/CSS code ko sundar web page mein kaun badalta hai?',
        opts: ['Web Browser (Chrome, Edge, Safari)', 'MS Word', 'Antivirus'],
        ans: 0
      }
    ]
  },
  {
    id: 4,
    num: 'Topic 1.5',
    title: 'Internet और WWW (World Wide Web)',
    shortDesc: 'Kya Internet aur WWW ek hi cheez hain? Nahi! Aaj dono ka asli farq samjhein.',
    story: '<b>Bahut log sochte hain Internet aur WWW ek hi hain — par dono alag hain!</b><br><br>🛣️ <b>Internet (Sadak / Highway Network):</b> Puri duniya ke crores computers, routers aur cables ka jaal jo ek-doosre se jude hain. Yeh hardware infrastructure hai.<br><br>🚗 <b>WWW - World Wide Web (Gaadiyan aur Dukaanein):</b> Internet ki sadak par chalne waali websites, web pages aur links ka collection (jise Tim Berners-Lee ne banaya tha).<br><br><i>Yaad rakhein:</i> Internet par Email, WhatsApp calls aur Online Games bhi chalte hain — aur WWW unhi services mein se ek sabse badi service hai!',
    vsLeftTitle: '🌐 Internet (Infrastructure)',
    vsLeft: [
      'Computers, cables, satellites aur routers ka global network',
      'Yeh hardware aur connection provide karta hai',
      'Email, FTP, Video Call aur WWW sab isi par chalte hain'
    ],
    vsRightTitle: '🕸️ World Wide Web (WWW)',
    vsRight: [
      'Websites aur web pages ka collection jo URLs se khulta hai',
      'HTTP/HTTPS rules aur HTML pages ka use karta hai',
      'Sirf Web Browser ke zariye access hota hai'
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Agar Internet ek "Highway (Sadak)" hai, toh World Wide Web (WWW) kya hai?',
        opts: ['Us sadak par chalne waali websites aur web pages ka collection', 'Computer ka keyboard', 'Wi-Fi ka password'],
        ans: 0
      },
      {
        q: 'Web pages ko ek doosre se jodne ke liye WWW mein kya use hota hai?',
        opts: ['Hyperlinks (Links)', 'Bluetooth', 'USB Cable'],
        ans: 0
      }
    ]
  },
  {
    id: 5,
    num: 'Topic 1.6',
    title: 'Browser और Web Server',
    shortDesc: 'Customer (Browser) aur Dukaandar (Web Server) ki jugalbandi samjhein.',
    story: '<b>Browser aur Web Server bilkul Customer aur Dukaandar ki tarah kaam karte hain:</b><br><br>🧭 <b>Web Browser (Customer):</b> Chrome, Safari, Firefox, Edge. Yeh aapke phone/laptop mein installed software hai jo aapki request server tak le jaata hai aur code ko padh kar screen par dikhata hai.<br><br>🏢 <b>Web Server (24x7 Dukaandar):</b> Ek super-powerful computer jo data center mein 24 ghante, 365 din on rehta hai. Iske andar website ki saari files, photos aur code store rehte hain.',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (Browser Renderer Test):</b> Neeche live HTML editor mein ek <code>&lt;h2&gt;</code> heading aur ek <code>&lt;p&gt;</code> paragraph likhkar dekhein ki Browser aapke code ko kaise screen par render karta hai!',
    starterCode: '<h2>Mera Pehla Web Page</h2>\n<p>Main Udaaniq par Frontend Development seekh raha hoon!</p>',
    checkFn: 'h2_p',
    quiz: [
      {
        q: 'Inme se kaunsa ek Web Browser hai?',
        opts: ['Google Chrome', 'Windows 11', 'Intel Core i5'],
        ans: 0
      },
      {
        q: 'Website ki files 24x7 kahan store rehti hain taaki koi bhi kabhi bhi khol sake?',
        opts: ['Sirf aapke phone ki gallery mein', 'Web Server par', 'Keyboard mein'],
        ans: 1
      }
    ]
  },
  {
    id: 6,
    num: 'Topic 1.7',
    title: 'Domain और Hosting',
    shortDesc: 'Ghar ka Pata (Domain) aur Ghar ki Zameen (Hosting) — kabhi nahi bhuloge!',
    story: '<b>Ek asli ghar banane ke liye 2 cheezein chahiye hoti hain:</b><br><br>📍 <b>Domain Name (Ghar ka Address):</b> Jaise <code>udaaniq.in</code> ya <code>google.com</code>. Asliyat mein har server ka ek mushkil number hota hai (jaise <code>142.250.190.46</code>). Insano ko numbers yaad nahi rehte, isliye hum aasan naam kharidte hain — yahi Domain hai.<br><br>🏠 <b>Web Hosting (Ghar ki Zameen / Plot):</b> Server par kiraye ki woh storage space jahan aap apni website ki HTML, CSS, JS aur image files rakhte hain.',
    vsLeftTitle: '📍 Domain Name',
    vsLeft: [
      'Website ka unique naam (e.g. udaaniq.in)',
      'Extensions: .in (India), .com (Commercial), .org, .edu',
      'Saalana (yearly) register kiya jaata hai'
    ],
    vsRightTitle: '💾 Web Hosting',
    vsRight: [
      'Server par website ki files rakhne ki jagah',
      'Bina hosting ke domain sirf ek khali address hai',
      'Examples: Vercel, Netlify, Hostinger, AWS'
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Website ke unique naam (jaise udaaniq.in) ko kya kehte hain?',
        opts: ['Web Hosting', 'Domain Name', 'HTTP'],
        ans: 1
      },
      {
        q: 'Website ki HTML, CSS aur image files ko server par store karne ki jagah ko kya kehte hain?',
        opts: ['Web Hosting', 'Browser Cache', 'URL Bar'],
        ans: 0
      }
    ]
  },
  {
    id: 7,
    num: 'Topic 1.8',
    title: 'HTTP और HTTPS का Introduction',
    shortDesc: 'Browser aur Server ke beech baat karne ke niyam aur Padlock (🔒) ki suraksha.',
    story: '<b>Jab Browser aur Server aapas mein baat karte hain, toh unke beech kuch niyam (Protocol) hote hain:</b><br><br>🔓 <b>HTTP (HyperText Transfer Protocol):</b> Isme data bina lock (plain text) ke internet par travel karta hai. Agar beech mein koi hacker baitha ho, toh woh password padh sakta hai!<br><br>🔒 <b>HTTPS (HTTP Secure):</b> Isme <b>SSL/TLS Encryption</b> ka taala lag jaata hai! Aapka password aur data secret code mein badal kar travel karta hai, jise koi beech mein nahi padh sakta.',
    simTitle: 'Security Lab: Dekho Hacker Ko HTTP vs HTTPS Mein Kya Dikhta Hai',
    simTabs: [
      {
        label: '⚠️ HTTP (Unsecure)',
        html: '<b>User ne bheja:</b> password = <code>tushar123</code><br><span style="color:#fca5a5"><b>Hacker ne pakda:</b> "tushar123" (Saaf-saaf dikh gaya! ❌)</span>'
      },
      {
        label: '🔒 HTTPS (Encrypted Safe)',
        html: '<b>User ne bheja:</b> password = <code>tushar123</code><br><span style="color:#86efac"><b>Hacker ne pakda:</b> "9f8a#kL2@xQ7!zP0" (Encrypted! Koi nahi padh sakta ✅)</span>'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'HTTPS mein "S" ka matlab kya hota hai?',
        opts: ['Simple', 'Secure', 'Speed'],
        ans: 1
      },
      {
        q: 'Online payment aur login ke liye kaunsa protocol safe maana jaata hai?',
        opts: ['HTTP', 'HTTPS (Lock icon ke saath)', 'Dono ek jaise hain'],
        ans: 1
      }
    ]
  },
  {
    id: 8,
    num: 'Topic 1.9',
    title: 'Static और Dynamic Websites (Final Lab)',
    shortDesc: 'Printed Poster vs Live Scoreboard — aur apna pehla complete HTML page banayein!',
    story: '<b>Module 1 ka aakhiri aur sabse zaroori concept!</b><br><br>🖼️ <b>Static Website:</b> Ek printed poster ki tarah hoti hai. Har visitor ko bilkul wahi same content dikhta hai jab tak developer khud code edit na kare. (Fast aur simple hoti hai).<br><br>🔄 <b>Dynamic Website:</b> Ek live cricket scoreboard ya Instagram feed ki tarah hoti hai. Har user ke liye alag data dikhta hai (jaise aapke dashboard par aapka naam aur aapke marks!).',
    hasCompiler: true,
    taskDesc: '<b>Final Module 1 Practical Challenge:</b> Apna ek mini Student Intro Card HTML mein banayein jisme kam se kam ek <code>&lt;h1&gt;</code> (aapka naam), ek <code>&lt;p&gt;</code> (aapki class/goal), aur ek <code>&lt;button&gt;</code> ho!',
    starterCode: '<h1>Hello, Main Udaaniq Student Hoon!</h1>\n<p>Maine Module 1 complete kar liya hai.</p>\n<button>Completed Module 1</button>',
    checkFn: 'h1_p_btn',
    quiz: [
      {
        q: 'Jis website par har user ko bilkul ek jaisa fixed content dikhta hai, use kya kehte hain?',
        opts: ['Dynamic Website', 'Static Website', 'Database App'],
        ans: 1
      },
      {
        q: 'Instagram feed ya Student Dashboard jisme har user ko apna alag data dikhta hai, woh kya hai?',
        opts: ['Static Website', 'Dynamic Website', 'Plain Text File'],
        ans: 1
      }
    ]
  }
];

var courseState = {
  view: 'list', // 'list' | 'modules' | 'module1'
  unlockedIdx: 0,
  activeTopicIdx: 0,
  simTabIdx: 0,
  compilerPassed: {}
};

function syncModule1ProgressFromProfile(profileObj) {
  var cloudVal = (profileObj && profileObj.progress && typeof profileObj.progress.webdev_m1 === 'number')
    ? profileObj.progress.webdev_m1
    : 0;
  var localVal = 0;
  try {
    localVal = parseInt(localStorage.getItem('udaaniq_m1_unlocked') || '0', 10) || 0;
  } catch (e) {}

  var best = Math.min(MODULE1_TOPICS.length, Math.max(0, cloudVal, localVal));
  courseState.unlockedIdx = best;
  courseState.activeTopicIdx = Math.min(best, MODULE1_TOPICS.length - 1);

  try {
    localStorage.setItem('udaaniq_m1_unlocked', String(best));
  } catch (e) {}

  if (best > cloudVal && window.FB && window.FB.saveCourseProgress) {
    window.FB.saveCourseProgress('webdev_m1', best).catch(function () {});
  }
}

syncModule1ProgressFromProfile(null);

function saveModule1Progress() {
  var val = courseState.unlockedIdx;
  try {
    localStorage.setItem('udaaniq_m1_unlocked', String(val));
  } catch (e) {}

  if (window.P) {
    window.P.progress = Object.assign({}, window.P.progress || {}, { webdev_m1: val });
  }
  if (window.FB && window.FB.saveCourseProgress) {
    window.FB.saveCourseProgress('webdev_m1', val).catch(function () {});
  }
}

function openCourseModules() {
  courseState.view = 'modules';
  route();
  scrollTo(0, 0);
}

function openWebDevModule1() {
  courseState.view = 'module1';
  courseState.simTabIdx = 0;
  route();
  scrollTo(0, 0);
}

function backToCourseList() {
  courseState.view = 'list';
  route();
  scrollTo(0, 0);
}

function selectTopic(idx) {
  if (idx > courseState.unlockedIdx) {
    toast('Pehle pichla topic aur uska quiz complete karein! 🔒');
    return;
  }
  courseState.activeTopicIdx = idx;
  courseState.simTabIdx = 0;
  route();
  setTimeout(function () {
    var el = document.getElementById('active-lesson-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60);
}

function setSimTab(i) {
  courseState.simTabIdx = i;
  route();
}

function runLiveCompiler(topicId) {
  var area = document.getElementById('code_input_' + topicId);
  var frame = document.getElementById('live_frame_' + topicId);
  var msg = document.getElementById('task_msg_' + topicId);
  if (!area || !frame) return;

  var code = area.value;
  var doc = frame.contentDocument || frame.contentWindow.document;
  doc.open();
  doc.write('<!DOCTYPE html><html><body style="font-family:Inter,sans-serif;padding:14px;color:#0f1d4d">' + code + '</body></html>');
  doc.close();

  var t = MODULE1_TOPICS[topicId];
  var low = code.toLowerCase();
  var passed = false;

  if (t.checkFn === 'h2_p') {
    passed = low.indexOf('<h2>') !== -1 && low.indexOf('</h2>') !== -1 && low.indexOf('<p>') !== -1 && low.indexOf('</p>') !== -1;
  } else if (t.checkFn === 'h1_p_btn') {
    passed = low.indexOf('<h1>') !== -1 && low.indexOf('</h1>') !== -1 &&
             low.indexOf('<p>') !== -1 && low.indexOf('</p>') !== -1 &&
             low.indexOf('<button>') !== -1 && low.indexOf('</button>') !== -1;
  }

  courseState.compilerPassed[topicId] = passed;
  if (msg) {
    if (passed) {
      msg.style.color = '#4ade80';
      msg.textContent = '✅ Shabaash! Practical task verified! Ab neeche quiz pass karke aage badhein.';
    } else {
      msg.style.color = '#fbbf24';
      msg.textContent = '⚠️ Required HTML tags abhi complete nahi hain. Upar diya task check karein.';
    }
  }
}

function submitTopicQuiz(topicId) {
  var t = MODULE1_TOPICS[topicId];
  if (t.hasCompiler && !courseState.compilerPassed[topicId]) {
    runLiveCompiler(topicId);
    if (!courseState.compilerPassed[topicId]) {
      toast('Pehle upar diya gaya HTML coding task run & verify karein!');
      return;
    }
  }

  for (var i = 0; i < t.quiz.length; i++) {
    var picked = document.querySelector('input[name="q_' + topicId + '_' + i + '"]:checked');
    if (!picked) {
      toast('Saare questions ka answer select karein!');
      return;
    }
    if (parseInt(picked.value, 10) !== t.quiz[i].ans) {
      toast('Kuch answer galat hain! Ek baar upar concept padh kar phir try karein.');
      return;
    }
  }

  if (courseState.unlockedIdx <= topicId) {
    courseState.unlockedIdx = topicId + 1;
    saveModule1Progress();
  }

  if (topicId + 1 < MODULE1_TOPICS.length) {
    courseState.activeTopicIdx = topicId + 1;
    courseState.simTabIdx = 0;
    toast('🎉 Topic Unlocked & Saved! Ab "' + MODULE1_TOPICS[topicId + 1].title + '" padhein!');
    route();
    setTimeout(function () {
      var el = document.getElementById('active-lesson-anchor');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  } else {
    toast('🏆 Badhai ho! Aapne Module 1 ke saare 9 topics complete kar liye!');
    route();
  }
}

function renderModulesDirectoryView() {
  var completedCount = Math.min(courseState.unlockedIdx, MODULE1_TOPICS.length);
  var pct = Math.round((completedCount / MODULE1_TOPICS.length) * 100);

  return (
    '<div class="mod-top-bar">' +
      '<button type="button" class="back" style="margin:0" onclick="backToCourseList()">' + BACK + ' to My Courses</button>' +
      '<div class="prog-pill">' +
        '<span>Overall Progress: ' + completedCount + '/' + MODULE1_TOPICS.length + '</span>' +
        '<div class="prog-track"><div class="prog-fill" style="width:' + pct + '%"></div></div>' +
        '<span>' + pct + '%</span>' +
      '</div>' +
    '</div>' +

    '<div class="mod-banner">' +
      '<span class="mod-tag">Web Development · Frontend Track</span>' +
      '<h2>Course Modules</h2>' +
      '<p>Step-by-step modules follow karein aur apni real websites banana shuru karein.</p>' +
    '</div>' +

    '<div class="mod-select-card">' +
      '<div class="mod-select-info">' +
        '<span class="mod-num-badge">● Module 1 · Active</span>' +
        '<h2>Module 1: Introduction to Web Development</h2>' +
        '<p>Web Development kya hai, Website vs Web App, Frontend-Backend-Full Stack, Internet & WWW, Browser & Server, Domain & Hosting, HTTP/HTTPS aur Static vs Dynamic Websites.</p>' +
        '<div class="mod-meta-row">' +
          '<span class="mod-meta-pill">📚 9 Interactive Topics</span>' +
          '<span class="mod-meta-pill">💻 Live HTML Compiler Lab</span>' +
          '<span class="mod-meta-pill">✅ Completed: ' + completedCount + '/9</span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="start-course-btn" style="margin-top:0" onclick="openWebDevModule1()">' +
        (completedCount > 0 ? 'Continue Module 1 →' : 'Open Module 1 →') +
      '</button>' +
    '</div>'
  );
}

function renderModule1View() {
  var completedCount = Math.min(courseState.unlockedIdx, MODULE1_TOPICS.length);
  var pct = Math.round((completedCount / MODULE1_TOPICS.length) * 100);
  var curr = MODULE1_TOPICS[courseState.activeTopicIdx] || MODULE1_TOPICS[0];
  var isCurrDone = courseState.unlockedIdx > curr.id;

  var html =
    '<div class="mod-top-bar">' +
      '<button type="button" class="back" style="margin:0" onclick="openCourseModules()">' + BACK + ' to Modules</button>' +
      '<div class="prog-pill">' +
        '<span>Module 1 Progress: ' + completedCount + '/' + MODULE1_TOPICS.length + '</span>' +
        '<div class="prog-track"><div class="prog-fill" style="width:' + pct + '%"></div></div>' +
        '<span>' + pct + '%</span>' +
      '</div>' +
    '</div>' +

    '<div class="mod-banner">' +
      '<span class="mod-tag">Web Development · Module 1</span>' +
      '<h2>Module 1: Introduction to Web Development</h2>' +
      '<p>Har topic ko practical examples aur live simulators ke saath samjhein. Har topic ke end mein quiz pass karke agla topic unlock karein!</p>' +
    '</div>' +

    '<div id="active-lesson-anchor" class="lesson-box">' +
      '<div class="lesson-header">' +
        '<span class="tc-num">' + curr.num + ' of 1.9</span>' +
        '<h2>' + curr.title + '</h2>' +
      '</div>' +

      '<div class="story-box">' + curr.story + '</div>';

  if (curr.vsLeft && curr.vsRight) {
    html +=
      '<div class="vs-grid">' +
        '<div class="vs-card">' +
          '<h4>' + curr.vsLeftTitle + '</h4>' +
          '<ul>' + curr.vsLeft.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="vs-card">' +
          '<h4>' + curr.vsRightTitle + '</h4>' +
          '<ul>' + curr.vsRight.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '</div>' +
      '</div>';
  }

  if (curr.simTabs) {
    var activeSim = curr.simTabs[courseState.simTabIdx] || curr.simTabs[0];
    html +=
      '<div class="sim-box">' +
        '<div class="sim-title">⚡ ' + curr.simTitle + '</div>' +
        '<div class="sim-tabs">' +
          curr.simTabs.map(function (st, idx) {
            return '<button type="button" class="sim-tab' + (idx === courseState.simTabIdx ? ' active' : '') + '" onclick="setSimTab(' + idx + ')">' + st.label + '</button>';
          }).join('') +
        '</div>' +
        '<div class="sim-screen">' + activeSim.html + '</div>' +
      '</div>';
  }

  if (curr.hasCompiler) {
    html +=
      '<div class="compiler-box">' +
        '<div class="task-banner">' + curr.taskDesc + '</div>' +
        '<div class="compiler-grid">' +
          '<div class="code-pane">' +
            '<div class="pane-lbl">HTML Code Editor</div>' +
            '<textarea id="code_input_' + curr.id + '" class="code-area" oninput="runLiveCompiler(' + curr.id + ')">' + E(curr.starterCode) + '</textarea>' +
          '</div>' +
          '<div class="prev-pane">' +
            '<div class="pane-lbl">Live Browser Preview</div>' +
            '<iframe id="live_frame_' + curr.id + '" class="live-frame"></iframe>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:10px">' +
          '<button type="button" style="margin:0;background:#e8690b" onclick="runLiveCompiler(' + curr.id + ')">▶ Run & Verify Code</button>' +
          '<div id="task_msg_' + curr.id + '" class="task-msg" style="margin:0;color:#93c5fd">Code edit karein ya Run button dabayein</div>' +
        '</div>' +
      '</div>';
  }

  html +=
      '<div class="quiz-gate">' +
        '<h3>' + (isCurrDone ? '✅ Topic Completed! (Revision Quiz)' : '🔐 Unlock Next Topic — Quick Check') + '</h3>' +
        '<p class="quiz-sub">' + (curr.hasCompiler ? 'Pehle upar HTML task verify karein aur neeche dono sawalon ke sahi jawab chunein:' : 'Dono sawalon ke sahi jawab chunein aur agla topic unlock karein:') + '</p>' +
        curr.quiz.map(function (qObj, qIdx) {
          return (
            '<div class="q-item">' +
              '<div class="q-title">Q' + (qIdx + 1) + '. ' + qObj.q + '</div>' +
              qObj.opts.map(function (opt, oIdx) {
                return (
                  '<label class="q-opt">' +
                    '<input type="radio" name="q_' + curr.id + '_' + qIdx + '" value="' + oIdx + '"' + (isCurrDone && oIdx === qObj.ans ? ' checked' : '') + '>' +
                    '<span>' + opt + '</span>' +
                  '</label>'
                );
              }).join('') +
            '</div>'
          );
        }).join('') +
        '<button type="button" class="unlock-btn" onclick="submitTopicQuiz(' + curr.id + ')">' +
          (curr.id + 1 < MODULE1_TOPICS.length ? 'Verify & Unlock Next Topic →' : 'Complete Module 1 🏆') +
        '</button>' +
      '</div>' +
    '</div>' +

    '<h2 style="font-size:18px;margin:24px 0 14px">All Topics in Module 1 (Step-by-Step Roadmap)</h2>' +
    '<div class="topic-grid">' +
      MODULE1_TOPICS.map(function (t) {
        var unlocked = t.id <= courseState.unlockedIdx;
        var done = t.id < courseState.unlockedIdx;
        var active = t.id === curr.id;
        var cls = 'topic-card ' + (done ? 'done-topic ' : '') + (active ? 'active-topic ' : '') + (unlocked ? 'unlocked' : 'locked-topic');
        var badge = done
          ? '<span class="tc-status done">✓ Completed</span>'
          : unlocked
            ? '<span class="tc-status curr">● Active</span>'
            : '<span class="tc-status lock">🔒 Locked</span>';

        return (
          '<div class="' + cls + '" onclick="selectTopic(' + t.id + ')">' +
            '<div>' +
              '<div class="tc-head"><span class="tc-num">' + t.num + '</span>' + badge + '</div>' +
              '<h3>' + t.title + '</h3>' +
              '<p>' + t.shortDesc + '</p>' +
            '</div>' +
            '<div class="tc-foot">' +
              '<span>' + (t.hasCompiler ? '💻 Includes HTML Lab' : '⚡ Interactive Lesson') + '</span>' +
              '<span>' + (unlocked ? 'Open →' : 'Locked') + '</span>' +
            '</div>' +
          '</div>'
        );
      }).join('') +
    '</div>';

  if (curr.hasCompiler) {
    setTimeout(function () {
      runLiveCompiler(curr.id);
    }, 30);
  }

  return html;
}

function renderCoursesView() {
  if (courseState.view === 'modules') {
    return renderModulesDirectoryView();
  }
  if (courseState.view === 'module1') {
    return renderModule1View();
  }

  return (
    '<h1>My Courses</h1>' +
    '<div class="course">' +
      '<div class="cic">' + COURSE_ICONS.web + '</div>' +
      '<div class="cb">' +
        '<span class="chip" style="margin:0;background:rgba(255,255,255,0.16)">Frontend Development</span>' +
        '<h2>Web Development</h2>' +
        '<p>Zero se modern aur responsive websites banana seekhein — practical examples, interactive labs aur live coding practice ke saath.</p>' +
        '<div>' +
          '<span class="chip">HTML · CSS · JavaScript</span>' +
          '<span class="chip">Hands-on Practice</span>' +
        '</div>' +
        '<button type="button" class="start-course-btn" onclick="openCourseModules()">Start Learning →</button>' +
      '</div>' +
    '</div>'
  );
}
