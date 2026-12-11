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

var MODULE2_TOPICS = [
  {
    id: 0,
    num: 'Topic 2.1',
    title: 'HTML क्या है?',
    shortDesc: 'HyperText Markup Language ka matlab aur har website ki neev ko samjhein.',
    story: '<b>HTML ka full form hai: HyperText Markup Language!</b><br>Yeh koi programming language (jaise C++ ya Python) nahi hai jisme math logic likha jaata hai — balki yeh ek <b>Markup Language</b> hai jo browser ko batati hai ki page par kaunsi cheez Heading hai, kaunsa Paragraph hai, kaunsi Photo hai aur kaunsa Link hai.<br><br>• <b>HyperText:</b> Aisa text jisme doosre web pages ke clickable links jude hon.<br>• <b>Markup:</b> Tags (<code>&lt;tag&gt;</code>) ki madad se content ko mark ya label karna.',
    simTitle: 'Interactive Lab: Dekho Plain Text vs HTML Markup Mein Kya Farq Hai',
    simTabs: [
      {
        label: '📄 Bina HTML Tags (Plain Text)',
        html: '<div style="background:#fff;color:#111;padding:12px;border-radius:6px;font-family:monospace">Udaaniq Academy Frontend Course Start Now</div><div style="margin-top:8px;font-size:12.5px;color:#93c5fd">Browser ko samajh hi nahi aaya ki kya heading hai aur kya button!</div>'
      },
      {
        label: '🏷️ HTML Tags Ke Saath',
        html: '<div style="background:#fff;color:#0f1d4d;padding:14px;border-radius:8px"><h3 style="margin:0 0 6px">&lt;h1&gt;Udaaniq Academy&lt;/h1&gt;</h3><p style="margin:0 0 8px">&lt;p&gt;Frontend Course&lt;/p&gt;</p><button style="all:revert">&lt;button&gt;Start Now&lt;/button&gt;</button></div>'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'HTML ka sahi full form kya hai?',
        opts: ['HyperText Markup Language', 'High Tech Modern Language', 'Hyperlink Text Management Logic'],
        ans: 0
      },
      {
        q: 'HTML ka mukhya kaam kya hota hai?',
        opts: ['Web page ka structure aur content define karna', 'Computer ka Wi-Fi speed badhana', 'Database hack karna'],
        ans: 0
      }
    ]
  },
  {
    id: 1,
    num: 'Topic 2.2',
    title: 'HTML का Structure',
    shortDesc: 'Har HTML document ka standard skeleton upar se neeche kaise bana hota hai?',
    story: '<b>Jaise ek insaan ke sharir mein Sir (Head) aur Dhad (Body) hota hai, bilkul waise hi har HTML file ka ek fixed structure hota hai:</b><br><br>1️⃣ <code>&lt;!DOCTYPE html&gt;</code> — Browser ko batata hai ki hum modern <b>HTML5</b> use kar rahe hain.<br>2️⃣ <code>&lt;html&gt; ... &lt;/html&gt;</code> — Poora web page isi root tag ke andar band rehta hai.<br>3️⃣ <code>&lt;head&gt; ... &lt;/head&gt;</code> — Page ki settings, title aur CSS links (jo page ke andar nahi dikhte).<br>4️⃣ <code>&lt;body&gt; ... &lt;/body&gt;</code> — Jo kuch bhi screen par dikhta hai (headings, photos, buttons), woh sab yahin likha jaata hai!',
    simTitle: 'Interactive Lab: HTML Document Tree Explorer',
    simTabs: [
      {
        label: '🌳 Complete Skeleton View',
        html: '<pre style="margin:0;color:#7dd3fc;font-family:\'Fira Code\',monospace;font-size:12.5px;line-height:1.6">&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;title&gt;Meri Website&lt;/title&gt;\n  &lt;/head&gt;\n  &lt;body&gt;\n    &lt;h1&gt;Namaste Duniya!&lt;/h1&gt;\n  &lt;/body&gt;\n&lt;/html&gt;</pre>'
      },
      {
        label: '🧠 &lt;head&gt; vs 👁️ &lt;body&gt;',
        html: '<b>&lt;head&gt;:</b> Browser tab ka naam (Title), SEO info, fonts aur CSS files rakhta hai.<br><b>&lt;body&gt;:</b> Main white/colored screen area jahan user content padhta aur click karta hai.'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'HTML document ke sabse upar likhi jaane waali kaunsi line browser ko HTML5 ke baare mein batati hai?',
        opts: ['<!DOCTYPE html>', '<start html5>', '<head version="5">'],
        ans: 0
      },
      {
        q: 'Web page ka saara visible content (headings, images, paragraphs) kis tag ke andar likha jaata hai?',
        opts: ['<head>', '<body>', '<title>'],
        ans: 1
      }
    ]
  },
  {
    id: 2,
    num: 'Topic 2.3',
    title: 'HTML Boilerplate',
    shortDesc: 'VS Code mein "!" dabate hi jo ready-made starter code aata hai, uski har line samjhein.',
    story: '<b>Jab bhi aap koi nayi HTML file banate hain, toh aapko har baar shuru se basic code likhne ki zaroorat nahi hoti — is ready-made template ko "HTML Boilerplate" kehte hain!</b><br><br>VS Code mein bas <code>!</code> likhkar <b>Enter</b> dabane par yeh poora boilerplate aa jaata hai:<br>• <code>&lt;meta charset="UTF-8"&gt;</code> — Taaki Hindi (देवनागरी), English aur Emojis (🚀) sab sahi dikhein.<br>• <code>&lt;meta name="viewport" ...&gt;</code> — Taaki website mobile phone ki screen par bhi bilkul fit dikhe (Responsive).<br>• <code>&lt;title&gt;Document&lt;/title&gt;</code> — Browser ke tab par dikhne waala naam.',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (Boilerplate Builder):</b> Neeche diye Boilerplate code mein <code>&lt;body&gt;</code> ke andar ek <code>&lt;h1&gt;</code> heading add karein aur Run dabayein!',
    starterCode: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Mera Boilerplate Page</title>\n</head>\n<body>\n  <h1>Mera Pehla Boilerplate Ready Hai!</h1>\n</body>\n</html>',
    checkFn: 'm2_boilerplate',
    quiz: [
      {
        q: 'HTML Boilerplate mein <meta charset="UTF-8"> ka kya kaam hai?',
        opts: ['Hindi, English aur emojis jaise sabhi characters ko sahi render karna', 'Page ka background blue karna', 'Internet speed check karna'],
        ans: 0
      },
      {
        q: 'Mobile screen par website ko responsive aur sahi zoom level par dikhane ke liye kaunsa meta tag lagta hai?',
        opts: ['viewport meta tag', 'audio tag', 'footer tag'],
        ans: 0
      }
    ]
  },
  {
    id: 3,
    num: 'Topic 2.4',
    title: 'HTML Tags और Elements',
    shortDesc: 'Tag aur Element mein kya farq hai? Interview ka sabse favorite sawal!',
    story: '<b>Bahut students "Tag" aur "Element" ko ek hi samajhte hain — par inme ek chhota sa smart farq hai:</b><br><br>🏷️ <b>HTML Tag:</b> Angle brackets <code>&lt; &gt;</code> ke andar likha keyword. Jaise sirf <code>&lt;p&gt;</code> ya <code>&lt;/p&gt;</code>.<br><br>📦 <b>HTML Element:</b> Opening Tag + Beech ka Content + Closing Tag — in teeno ko milakar ek poora <b>Element</b> banta hai!<br><i>Example:</i> <code>&lt;h1&gt;Welcome to Udaaniq&lt;/h1&gt;</code> ek poora <b>h1 Element</b> hai.',
    vsLeftTitle: '🏷️ HTML Tag',
    vsLeft: [
      'Sirf <tagname> ya </tagname> ko Tag kehte hain',
      'Yeh browser ko instruction dene ka marker hai',
      'Example: <h1> (Opening tag), </h1> (Closing tag)'
    ],
    vsRightTitle: '📦 HTML Element',
    vsRight: [
      'Opening Tag + Content + Closing Tag ka poora set',
      'Isme asli text ya nested elements hote hain',
      'Example: <p>Hello Students</p> ek complete Element hai'
    ],
    hasCompiler: false,
    quiz: [
      {
        q: '<p>Namaste India</p> — is poore code ko kya kaha jaayega?',
        opts: ['Sirf Closing Tag', 'Ek complete HTML Element', 'Ek Attribute'],
        ans: 1
      },
      {
        q: 'HTML tags hamesha kin brackets ke andar likhe jaate hain?',
        opts: ['Angle brackets < >', 'Curly brackets { }', 'Square brackets [ ]'],
        ans: 0
      }
    ]
  },
  {
    id: 4,
    num: 'Topic 2.5',
    title: 'Opening और Closing Tags',
    shortDesc: 'Paired (Container) Tags aur Self-Closing (Empty/Void) Tags ko aasani se pehchanein.',
    story: '<b>HTML mein tags 2 tarah ke hote hain:</b><br><br>1️⃣ <b>Container / Paired Tags (Opening + Closing):</b><br>Inhe shuru bhi karna padta hai aur forward slash <code>/</code> lagakar band bhi karna padta hai.<br><i>Example:</i> <code>&lt;b&gt;Important Text&lt;/b&gt;</code><br><br>2️⃣ <b>Empty / Void Tags (Sirf Opening Tag):</b><br>Inke andar koi text content nahi hota, isliye inka closing tag nahi hota!<br><i>Examples:</i> <code>&lt;br&gt;</code> (line break), <code>&lt;hr&gt;</code> (horizontal line), <code>&lt;img&gt;</code> (image), <code>&lt;input&gt;</code>.',
    vsLeftTitle: '🔓 Paired Tags (Opening + Closing)',
    vsLeft: [
      'Closing tag mein forward slash (/) lagta hai',
      'Inke andar text ya doosre tags rakhe jaate hain',
      'Examples: <h1>...</h1>, <p>...</p>, <div>...</div>'
    ],
    vsRightTitle: '⚡ Empty / Void Tags (No Closing Tag)',
    vsRight: [
      'Inka koi closing tag nahi hota',
      'Yeh akela tag hi apna kaam kar deta hai',
      'Examples: <br>, <hr>, <img>, <meta>'
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Closing tag likhte waqt tag ke naam se pehle kaunsa symbol lagaya jaata hai?',
        opts: ['Forward slash ( / )', 'Hash ( # )', 'Dollar ( $ )'],
        ans: 0
      },
      {
        q: 'Inme se kaunsa ek Empty (Void) tag hai jiska closing tag nahi hota?',
        opts: ['<p>', '<br>', '<h1>'],
        ans: 1
      }
    ]
  },
  {
    id: 5,
    num: 'Topic 2.6',
    title: 'Attributes',
    shortDesc: 'HTML tags ko extra power aur information dene waale Name="Value" pairs!',
    story: '<b>Socho aapne ek car kharidi (Tag: <code>&lt;car&gt;</code>), ab uska color red hai aur model 2026 hai — yeh uski properties (Attributes) hain!</b><br><br>HTML mein <b>Attributes</b> hamesha <b>Opening Tag</b> ke andar <code>name="value"</code> ke format mein likhe jaate hain:<br>• <code>&lt;a href="https://udaaniq.in"&gt;Visit Udaaniq&lt;/a&gt;</code> → Yahan <code>href</code> ek attribute hai jo link ka address batata hai.<br>• <code>&lt;img src="photo.jpg" alt="Student Photo"&gt;</code> → Yahan <code>src</code> aur <code>alt</code> attributes hain.<br>• <code>&lt;p title="Tooltip message"&gt;Hover me&lt;/p&gt;</code> → Mouse le jaane par tooltip dikhta hai!',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (Attributes Practice):</b> Neeche editor mein ek <code>&lt;a&gt;</code> link tag banayein jisme <code>href</code> attribute ho, aur ek <code>&lt;p&gt;</code> tag jisme <code>title</code> attribute ho!',
    starterCode: '<a href="https://udaaniq.in" target="_blank">Udaaniq Website Kholo</a>\n<p title="Yeh attribute se aaya tooltip hai!">Is paragraph par mouse le jaayein</p>',
    checkFn: 'm2_attr',
    quiz: [
      {
        q: 'HTML Attributes hamesha kahan likhe jaate hain?',
        opts: ['Opening Tag ke andar', 'Closing Tag ke baad', 'Browser ke URL bar mein'],
        ans: 0
      },
      {
        q: 'Anchor tag <a> mein website ka link dene ke liye kaunsa attribute use hota hai?',
        opts: ['href', 'src', 'bold'],
        ans: 0
      }
    ]
  },
  {
    id: 6,
    num: 'Topic 2.7',
    title: 'Head और Body',
    shortDesc: 'Page ke Control Room (<head>) aur Main Stage (<body>) ka poora role samjhein.',
    story: '<b>Ek theater show ki tarah samjhein:</b><br><br>🎛️ <b>&lt;head&gt; (Backstage Control Room):</b> Darshakon ko backstage wires nahi dikhte, par wahi poora show chalate hain. <code>&lt;head&gt;</code> mein hum <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code> tags, Google Fonts aur CSS stylesheets jodte hain.<br><br>🎭 <b>&lt;body&gt; (Main Stage):</b> Jo kuch audience ko stage par dikhta hai — headings, paragraphs, buttons, videos, forms — woh sab <code>&lt;body&gt;</code> ke andar hota hai.',
    simTitle: 'Interactive Lab: Dekho Kaunsi Cheez <head> Mein Jaati Hai Aur Kaunsi <body> Mein',
    simTabs: [
      {
        label: '🎛️ Inside <head>',
        html: '• <code>&lt;title&gt;Udaaniq Dashboard&lt;/title&gt;</code> (Browser Tab Title)<br>• <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> (CSS Design)<br>• <code>&lt;meta name="description" ...&gt;</code> (Google Search SEO)'
      },
      {
        label: '🎭 Inside <body>',
        html: '• <code>&lt;h1&gt;Welcome Student&lt;/h1&gt;</code> (Main Heading)<br>• <code>&lt;p&gt;Aaj hum HTML seekh rahe hain&lt;/p&gt;</code> (Text)<br>• <code>&lt;button&gt;Submit Quiz&lt;/button&gt;</code> (Interactive Button)'
      }
    ],
    hasCompiler: false,
    quiz: [
      {
        q: 'Browser ke tab par dikhne waala page ka naam kis tag ke andar likha jaata hai?',
        opts: ['<head> ke andar <title> tag mein', '<body> ke andar <br> tag mein', '<footer> mein'],
        ans: 0
      },
      {
        q: 'Kya hum ek HTML document mein ek se zyada <body> tags rakh sakte hain?',
        opts: ['Nahi, ek HTML page mein sirf ek <head> aur ek <body> hota hai', 'Haan, 10 body tags rakh sakte hain', 'Body tag zaroori nahi hota'],
        ans: 0
      }
    ]
  },
  {
    id: 7,
    num: 'Topic 2.8',
    title: 'Heading Tags (H1–H6)',
    shortDesc: 'Sabse badi main heading (H1) se lekar sabse chhoti sub-heading (H6) tak ka hierarchy system.',
    story: '<b>Akhbaar (Newspaper) dekha hai? Sabse upar badi headline hoti hai, phir chhoti sub-headings!</b><br><br>HTML mein headings ke liye 6 levels hote hain: <code>&lt;h1&gt;</code> se lekar <code>&lt;h6&gt;</code> tak:<br>• <code>&lt;h1&gt;</code> — Sabse badi aur sabse important heading (Main Page Title — poore page par generally ek baar use hoti hai).<br>• <code>&lt;h2&gt;</code> — Section headings.<br>• <code>&lt;h3&gt;</code> se <code>&lt;h6&gt;</code> — Chhoti sub-headings (<code>&lt;h6&gt;</code> sabse chhoti hoti hai).',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (Heading Hierarchy):</b> Neeche editor mein kam se kam <code>&lt;h1&gt;</code>, <code>&lt;h2&gt;</code>, aur <code>&lt;h3&gt;</code> teenon heading tags likhkar unka size difference live dekhein!',
    starterCode: '<h1>Heading 1 (Sabse Badi)</h1>\n<h2>Heading 2 (Section Title)</h2>\n<h3>Heading 3 (Sub-Heading)</h3>\n<h6>Heading 6 (Sabse Chhoti)</h6>',
    checkFn: 'm2_headings',
    quiz: [
      {
        q: 'HTML mein sabse badi aur sabse important heading ke liye kaunsa tag use hota hai?',
        opts: ['<h1>', '<h6>', '<head>'],
        ans: 0
      },
      {
        q: 'HTML mein total kitne heading tags available hote hain?',
        opts: ['6 (H1 se H6 tak)', '3 (H1 se H3 tak)', '10 (H1 se H10 tak)'],
        ans: 0
      }
    ]
  },
  {
    id: 8,
    num: 'Topic 2.9',
    title: 'Paragraph Tag',
    shortDesc: '<p> tag kaise text blocks banata hai aur extra spaces ko kaise handle karta hai?',
    story: '<b>Web page par lambe sentences ya articles likhne ke liye <code>&lt;p&gt; ... &lt;/p&gt;</code> (Paragraph Tag) ka use hota hai.</b><br><br>💡 <b>Ek Secret Browser Rule (Whitespace Collapsing):</b><br>Agar aap <code>&lt;p&gt;</code> tag ke andar 10 baar Space dabayein ya Enter dabakar nayi line mein likhein, toh bhi Browser un sabko milakar <b>sirf ek single space</b> dikhata hai! Har naya paragraph shuru karne ke liye naya <code>&lt;p&gt;</code> tag lagana padta hai.',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (Paragraphs):</b> Neeche editor mein 2 alag-alag <code>&lt;p&gt;</code> paragraphs likhein — pehle mein apna intro aur doosre mein apna goal!',
    starterCode: '<p>Mera naam Udaaniq Learner hai aur main Frontend Development seekh raha hoon.</p>\n<p>Mera goal hai ki main apni khud ki interactive websites bana sakoon.</p>',
    checkFn: 'm2_para',
    quiz: [
      {
        q: 'HTML mein paragraph likhne ke liye kaunsa tag use hota hai?',
        opts: ['<p>', '<para>', '<text>'],
        ans: 0
      },
      {
        q: 'Agar aap <p> tag ke andar 5 extra spaces dete hain, toh browser screen par kitne spaces dikhayega?',
        opts: ['Sirf 1 space', 'Poore 5 spaces', 'Error dikhayega'],
        ans: 0
      }
    ]
  },
  {
    id: 9,
    num: 'Topic 2.10',
    title: 'Line Break और Horizontal Line',
    shortDesc: '<br> se nayi line mein jaana aur <hr> se section divider line khinchna seekhein.',
    story: '<b>Kabhi-kabhi humein naya paragraph banaye bina usi paragraph ke andar line todni hoti hai (jaise poem ya address likhte waqt):</b><br><br>↵ <b><code>&lt;br&gt;</code> (Line Break Tag):</b> Yeh text ko tod kar turant agli line mein le jaata hai. Yeh ek Empty tag hai.<br><br>➖ <b><code>&lt;hr&gt;</code> (Horizontal Rule Tag):</b> Yeh screen par ek poori aadi (horizontal) line khinch deta hai jo do topics ya sections ko alag karti hai. Yeh bhi Empty tag hai!',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (BR & HR):</b> Neeche editor mein <code>&lt;br&gt;</code> lagakar address ko 2 lines mein todein aur <code>&lt;hr&gt;</code> lagakar ek divider line banayein!',
    starterCode: '<p>Udaaniq Academy,<br>Bhopal, Madhya Pradesh</p>\n<hr>\n<p>Upar ek horizontal divider line aa gayi hai!</p>',
    checkFn: 'm2_br_hr',
    quiz: [
      {
        q: 'Text ko tod kar agli line mein le jaane ke liye kaunsa tag lagta hai?',
        opts: ['<br>', '<lb>', '<break>'],
        ans: 0
      },
      {
        q: 'Web page par do sections ke beech ek horizontal divider line banane ke liye kaunsa tag use hota hai?',
        opts: ['<hr>', '<line>', '<tr>'],
        ans: 0
      }
    ]
  },
  {
    id: 10,
    num: 'Topic 2.11',
    title: 'Comments',
    shortDesc: 'Code mein apne notes likhna jo browser screen par kabhi nahi dikhte!',
    story: '<b>Socho aapne 500 lines ka HTML code likha. 2 mahine baad aapko yaad nahi rahega ki kaunsa section kisliye banaya tha!</b><br><br>Iske liye hum <b>HTML Comments</b> use karte hain:<br><code>&lt;!-- Yeh mera comment hai, browser isse ignore kar dega --&gt;</code><br><br>• Comments browser screen par bilkul nahi dikhte.<br>• Yeh code ko samajhne aur temporarily kisi code line ko hide/test karne ke kaam aate hain.',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (HTML Comments):</b> Neeche editor mein <code>&lt;!-- ... --&gt;</code> ke andar ek comment likhein aur dekhein ki woh Live Preview screen par hide rehta hai!',
    starterCode: '<!-- Yeh comment sirf developer ke liye hai -->\n<h3>Yeh heading screen par dikhegi</h3>\n<!-- <p>Yeh paragraph comment out hai isliye nahi dikhega</p> -->',
    checkFn: 'm2_comment',
    quiz: [
      {
        q: 'HTML mein comment likhne ka sahi syntax kaunsa hai?',
        opts: ['<!-- Comment text -->', '// Comment text', '/* Comment text */'],
        ans: 0
      },
      {
        q: 'Kya HTML comments website ke visitor ko screen par dikhai dete hain?',
        opts: ['Nahi, browser comments ko screen par render nahi karta', 'Haan, red color mein dikhte hain', 'Sirf mobile par dikhte hain'],
        ans: 0
      }
    ]
  },
  {
    id: 11,
    num: 'Topic 2.12',
    title: 'Text Formatting Tags',
    shortDesc: 'Bold, Italic, Underline, Highlight, Subscript (H₂O) aur Superscript (x²) seekhein!',
    story: '<b>Notes banate waqt hum important words ko bold, underline ya highlighter se mark karte hain — HTML mein bhi yeh sab tags hain:</b><br><br>• <code>&lt;b&gt;</code> ya <code>&lt;strong&gt;</code> — Text ko <b>Bold (mota)</b> karne ke liye.<br>• <code>&lt;i&gt;</code> ya <code>&lt;em&gt;</code> — Text ko <i>Italic (tircha)</i> karne ke liye.<br>• <code>&lt;u&gt;</code> — Text ke neeche <u>Underline</u> lagane ke liye.<br>• <code>&lt;mark&gt;</code> — Text ko <mark>Yellow Highlight</mark> karne ke liye.<br>• <code>&lt;sub&gt;</code> — Neeche likhne ke liye (jaise H<sub>2</sub>O).<br>• <code>&lt;sup&gt;</code> — Upar power likhne ke liye (jaise 10<sup>2</sup> = 100).',
    hasCompiler: true,
    taskDesc: '<b>Practical Task (Formatting Lab):</b> Neeche editor mein <code>&lt;b&gt;</code> (ya <code>&lt;strong&gt;</code>), <code>&lt;i&gt;</code> (ya <code>&lt;em&gt;</code>), aur <code>&lt;mark&gt;</code> tags ka use karke text format karein!',
    starterCode: '<p>Yeh ek <b>Bold</b> word hai aur yeh <i>Italic</i> hai.</p>\n<p>Exam ke liye <mark>HTML Formatting</mark> bahut important hai!</p>\n<p>Water Formula: H<sub>2</sub>O | Math: a<sup>2</sup> + b<sup>2</sup></p>',
    checkFn: 'm2_format',
    quiz: [
      {
        q: 'Chemistry formula H₂O mein "2" ko neeche likhne ke liye kaunsa tag use hota hai?',
        opts: ['<sub>', '<sup>', '<small>'],
        ans: 0
      },
      {
        q: 'Text ko yellow highlighter ki tarah highlight karne ke liye kaunsa HTML tag lagta hai?',
        opts: ['<mark>', '<u>', '<del>'],
        ans: 0
      }
    ]
  },
  {
    id: 12,
    num: 'Topic 2.13',
    title: 'HTML Entities (Final Lab)',
    shortDesc: 'Special symbols (©, ₹, ♥) aur screen par <p> tag ko code ki tarah dikhane ka jaadu!',
    story: '<b>Socho aapko apne web page par likhna hai: "HTML mein &lt;p&gt; tag paragraph hota hai".</b><br>Agar aap seedha <code>&lt;p&gt;</code> likhoge, toh browser use tag samajh kar chhupa dega!<br><br>Isliye special characters dikhane ke liye <b>HTML Entities</b> (jo <code>&amp;</code> se shuru aur <code>;</code> par khatam hoti hain) use hoti hain:<br>• <code>&amp;lt;</code> → <b>&lt;</b> (Less than)<br>• <code>&amp;gt;</code> → <b>&gt;</b> (Greater than)<br>• <code>&amp;amp;</code> → <b>&amp;</b> (Ampersand)<br>• <code>&amp;copy;</code> → <b>&copy;</b> (Copyright symbol)<br>• <code>&amp;#8377;</code> → <b>&#8377;</b> (Indian Rupee symbol)<br>• <code>&amp;nbsp;</code> → Extra Non-Breaking Space',
    hasCompiler: true,
    taskDesc: '<b>Final Module 2 Practical Challenge:</b> Neeche editor mein kam se kam 2 HTML Entities (jaise <code>&amp;copy;</code> aur <code>&amp;lt;</code> / <code>&amp;gt;</code>) use karke apna footer & code note banayein!',
    starterCode: '<p>HTML mein &lt;h1&gt; sabse badi heading hoti hai.</p>\n<p>Course Fee: &#8377;0 (Free for Udaaniq Students)</p>\n<p>&copy; 2026 Udaaniq.in &amp; Team</p>',
    checkFn: 'm2_entities',
    quiz: [
      {
        q: 'Browser screen par "<" (less than) symbol dikhane ke liye kaunsi HTML entity use hoti hai?',
        opts: ['&lt;', '&gt;', '&copy;'],
        ans: 0
      },
      {
        q: 'Har HTML Entity kis symbol se shuru hoti hai aur kis par khatam hoti hai?',
        opts: ['& se shuru aur ; par khatam', '# se shuru aur @ par khatam', '< se shuru aur > par khatam'],
        ans: 0
      }
    ]
  }
];

var courseState = {
  view: 'list', // 'list' | 'modules' | 'module1' | 'module2'
  unlockedIdx: 0,
  activeTopicIdx: 0,
  m2UnlockedIdx: 0,
  m2ActiveTopicIdx: 0,
  simTabIdx: 0,
  compilerPassed: {}
};

function syncAllCourseProgressFromProfile(profileObj) {
  var cloudM1 = (profileObj && profileObj.progress && typeof profileObj.progress.webdev_m1 === 'number')
    ? profileObj.progress.webdev_m1
    : 0;
  var localM1 = 0;
  try {
    localM1 = parseInt(localStorage.getItem('udaaniq_m1_unlocked') || '0', 10) || 0;
  } catch (e) {}

  var bestM1 = Math.min(MODULE1_TOPICS.length, Math.max(0, cloudM1, localM1));
  courseState.unlockedIdx = bestM1;
  courseState.activeTopicIdx = Math.min(bestM1, MODULE1_TOPICS.length - 1);

  try {
    localStorage.setItem('udaaniq_m1_unlocked', String(bestM1));
  } catch (e) {}

  if (bestM1 > cloudM1 && window.FB && window.FB.saveCourseProgress) {
    window.FB.saveCourseProgress('webdev_m1', bestM1).catch(function () {});
  }

  var cloudM2 = (profileObj && profileObj.progress && typeof profileObj.progress.webdev_m2 === 'number')
    ? profileObj.progress.webdev_m2
    : 0;
  var localM2 = 0;
  try {
    localM2 = parseInt(localStorage.getItem('udaaniq_m2_unlocked') || '0', 10) || 0;
  } catch (e) {}

  var bestM2 = Math.min(MODULE2_TOPICS.length, Math.max(0, cloudM2, localM2));
  courseState.m2UnlockedIdx = bestM2;
  courseState.m2ActiveTopicIdx = Math.min(bestM2, MODULE2_TOPICS.length - 1);

  try {
    localStorage.setItem('udaaniq_m2_unlocked', String(bestM2));
  } catch (e) {}

  if (bestM2 > cloudM2 && window.FB && window.FB.saveCourseProgress) {
    window.FB.saveCourseProgress('webdev_m2', bestM2).catch(function () {});
  }
}

function syncModule1ProgressFromProfile(profileObj) {
  syncAllCourseProgressFromProfile(profileObj);
}

syncAllCourseProgressFromProfile(null);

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

function saveModule2Progress() {
  var val = courseState.m2UnlockedIdx;
  try {
    localStorage.setItem('udaaniq_m2_unlocked', String(val));
  } catch (e) {}

  if (window.P) {
    window.P.progress = Object.assign({}, window.P.progress || {}, { webdev_m2: val });
  }
  if (window.FB && window.FB.saveCourseProgress) {
    window.FB.saveCourseProgress('webdev_m2', val).catch(function () {});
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

function openWebDevModule2() {
  courseState.view = 'module2';
  courseState.simTabIdx = 0;
  route();
  scrollTo(0, 0);
}

function backToCourseList() {
  courseState.view = 'list';
  route();
  scrollTo(0, 0);
}

function selectTopic(idx, modNum) {
  var m = modNum || 1;
  var unlocked = m === 2 ? courseState.m2UnlockedIdx : courseState.unlockedIdx;
  if (idx > unlocked) {
    toast('Pehle pichla topic aur uska quiz complete karein! 🔒');
    return;
  }
  if (m === 2) {
    courseState.m2ActiveTopicIdx = idx;
  } else {
    courseState.activeTopicIdx = idx;
  }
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

function runLiveCompiler(topicId, modNum) {
  var m = modNum || 1;
  var key = m + '_' + topicId;
  var area = document.getElementById('code_input_' + key);
  var frame = document.getElementById('live_frame_' + key);
  var msg = document.getElementById('task_msg_' + key);
  if (!area || !frame) return;

  var code = area.value;
  var doc = frame.contentDocument || frame.contentWindow.document;
  doc.open();
  doc.write('<!DOCTYPE html><html><body style="font-family:Inter,sans-serif;padding:14px;color:#0f1d4d">' + code + '</body></html>');
  doc.close();

  var topicsArr = m === 2 ? MODULE2_TOPICS : MODULE1_TOPICS;
  var t = topicsArr[topicId];
  var low = code.toLowerCase();
  var passed = false;

  if (t.checkFn === 'h2_p') {
    passed = low.indexOf('<h2>') !== -1 && low.indexOf('</h2>') !== -1 && low.indexOf('<p>') !== -1 && low.indexOf('</p>') !== -1;
  } else if (t.checkFn === 'h1_p_btn') {
    passed = low.indexOf('<h1>') !== -1 && low.indexOf('</h1>') !== -1 &&
             low.indexOf('<p>') !== -1 && low.indexOf('</p>') !== -1 &&
             low.indexOf('<button>') !== -1 && low.indexOf('</button>') !== -1;
  } else if (t.checkFn === 'm2_boilerplate') {
    passed = low.indexOf('<!doctype html>') !== -1 && low.indexOf('<html') !== -1 &&
             low.indexOf('<head>') !== -1 && low.indexOf('<body>') !== -1 &&
             low.indexOf('<h1>') !== -1 && low.indexOf('</h1>') !== -1;
  } else if (t.checkFn === 'm2_attr') {
    passed = low.indexOf('<a') !== -1 && low.indexOf('href=') !== -1 && low.indexOf('title=') !== -1;
  } else if (t.checkFn === 'm2_headings') {
    passed = low.indexOf('<h1>') !== -1 && low.indexOf('<h2>') !== -1 && low.indexOf('<h3>') !== -1;
  } else if (t.checkFn === 'm2_para') {
    var pMatches = low.match(/<p[\s>]/g);
    passed = pMatches && pMatches.length >= 2 && low.indexOf('</p>') !== -1;
  } else if (t.checkFn === 'm2_br_hr') {
    passed = (low.indexOf('<br>') !== -1 || low.indexOf('<br/>') !== -1 || low.indexOf('<br />') !== -1) &&
             (low.indexOf('<hr>') !== -1 || low.indexOf('<hr/>') !== -1 || low.indexOf('<hr />') !== -1);
  } else if (t.checkFn === 'm2_comment') {
    passed = code.indexOf('<!--') !== -1 && code.indexOf('-->') !== -1;
  } else if (t.checkFn === 'm2_format') {
    var hasBold = low.indexOf('<b>') !== -1 || low.indexOf('<strong>') !== -1;
    var hasItalic = low.indexOf('<i>') !== -1 || low.indexOf('<em>') !== -1;
    var hasMark = low.indexOf('<mark>') !== -1;
    passed = hasBold && hasItalic && hasMark;
  } else if (t.checkFn === 'm2_entities') {
    var entMatches = code.match(/&[a-zA-Z0-9#]+;/g);
    passed = entMatches && entMatches.length >= 2;
  }

  courseState.compilerPassed[key] = passed;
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

function submitTopicQuiz(topicId, modNum) {
  var m = modNum || 1;
  var key = m + '_' + topicId;
  var topicsArr = m === 2 ? MODULE2_TOPICS : MODULE1_TOPICS;
  var t = topicsArr[topicId];

  if (t.hasCompiler && !courseState.compilerPassed[key]) {
    runLiveCompiler(topicId, m);
    if (!courseState.compilerPassed[key]) {
      toast('Pehle upar diya gaya HTML coding task run & verify karein!');
      return;
    }
  }

  for (var i = 0; i < t.quiz.length; i++) {
    var picked = document.querySelector('input[name="q_' + key + '_' + i + '"]:checked');
    if (!picked) {
      toast('Saare questions ka answer select karein!');
      return;
    }
    if (parseInt(picked.value, 10) !== t.quiz[i].ans) {
      toast('Kuch answer galat hain! Ek baar upar concept padh kar phir try karein.');
      return;
    }
  }

  if (m === 2) {
    if (courseState.m2UnlockedIdx <= topicId) {
      courseState.m2UnlockedIdx = topicId + 1;
      saveModule2Progress();
    }
    if (topicId + 1 < topicsArr.length) {
      courseState.m2ActiveTopicIdx = topicId + 1;
      courseState.simTabIdx = 0;
      toast('🎉 Topic Unlocked & Saved! Ab "' + topicsArr[topicId + 1].title + '" padhein!');
      route();
      setTimeout(function () {
        var el = document.getElementById('active-lesson-anchor');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      toast('🏆 Badhai ho! Aapne Module 2: HTML Fundamentals ke saare 13 topics complete kar liye!');
      route();
    }
  } else {
    if (courseState.unlockedIdx <= topicId) {
      courseState.unlockedIdx = topicId + 1;
      saveModule1Progress();
    }
    if (topicId + 1 < topicsArr.length) {
      courseState.activeTopicIdx = topicId + 1;
      courseState.simTabIdx = 0;
      toast('🎉 Topic Unlocked & Saved! Ab "' + topicsArr[topicId + 1].title + '" padhein!');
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
}

function renderModulesDirectoryView() {
  var m1Done = Math.min(courseState.unlockedIdx, MODULE1_TOPICS.length);
  var m2Done = Math.min(courseState.m2UnlockedIdx, MODULE2_TOPICS.length);
  var totalTopics = MODULE1_TOPICS.length + MODULE2_TOPICS.length;
  var totalDone = m1Done + m2Done;
  var pct = Math.round((totalDone / totalTopics) * 100);

  return (
    '<div class="mod-top-bar">' +
      '<button type="button" class="back" style="margin:0" onclick="backToCourseList()">' + BACK + ' to My Courses</button>' +
      '<div class="prog-pill">' +
        '<span>Overall Progress: ' + totalDone + '/' + totalTopics + '</span>' +
        '<div class="prog-track"><div class="prog-fill" style="width:' + pct + '%"></div></div>' +
        '<span>' + pct + '%</span>' +
      '</div>' +
    '</div>' +

    '<div class="mod-banner">' +
      '<span class="mod-tag">Frontend Web Development · Curriculum</span>' +
      '<h2>Course Modules</h2>' +
      '<p>Step-by-step modules follow karein aur apni real websites banana shuru karein.</p>' +
    '</div>' +

    '<div class="mod-select-card" style="margin-bottom:16px">' +
      '<div class="mod-select-info">' +
        '<span class="mod-num-badge">● Module 1 · Active</span>' +
        '<h2>Module 1: Introduction to Web Development</h2>' +
        '<p>Web Development kya hai, Website vs Web App, Frontend-Backend-Full Stack, Internet & WWW, Browser & Server, Domain & Hosting, HTTP/HTTPS aur Static vs Dynamic Websites.</p>' +
        '<div class="mod-meta-row">' +
          '<span class="mod-meta-pill">📚 9 Interactive Topics</span>' +
          '<span class="mod-meta-pill">💻 Live HTML Compiler Lab</span>' +
          '<span class="mod-meta-pill">✅ Completed: ' + m1Done + '/' + MODULE1_TOPICS.length + '</span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="start-course-btn" style="margin-top:0" onclick="openWebDevModule1()">' +
        (m1Done > 0 ? 'Continue Module 1 →' : 'Open Module 1 →') +
      '</button>' +
    '</div>' +

    '<div class="mod-select-card">' +
      '<div class="mod-select-info">' +
        '<span class="mod-num-badge">● Module 2 · Active</span>' +
        '<h2>Module 2: HTML Fundamentals</h2>' +
        '<p>HTML kya hai, Structure, Boilerplate, Tags & Elements, Opening & Closing Tags, Attributes, Head & Body, Headings (H1–H6), Paragraph, Line Break & Horizontal Line, Comments, Text Formatting aur HTML Entities.</p>' +
        '<div class="mod-meta-row">' +
          '<span class="mod-meta-pill">📚 13 Interactive Topics</span>' +
          '<span class="mod-meta-pill">💻 7 Live HTML Coding Labs</span>' +
          '<span class="mod-meta-pill">✅ Completed: ' + m2Done + '/' + MODULE2_TOPICS.length + '</span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="start-course-btn" style="margin-top:0" onclick="openWebDevModule2()">' +
        (m2Done > 0 ? 'Continue Module 2 →' : 'Open Module 2 →') +
      '</button>' +
    '</div>'
  );
}

function renderSingleModuleView(modNum) {
  var isM2 = modNum === 2;
  var topicsArr = isM2 ? MODULE2_TOPICS : MODULE1_TOPICS;
  var unlockedIdx = isM2 ? courseState.m2UnlockedIdx : courseState.unlockedIdx;
  var activeIdx = isM2 ? courseState.m2ActiveTopicIdx : courseState.activeTopicIdx;

  var completedCount = Math.min(unlockedIdx, topicsArr.length);
  var pct = Math.round((completedCount / topicsArr.length) * 100);
  var curr = topicsArr[activeIdx] || topicsArr[0];
  var isCurrDone = unlockedIdx > curr.id;
  var key = modNum + '_' + curr.id;
  var ofLabel = isM2 ? ('2.' + topicsArr.length) : ('1.' + topicsArr.length);

  var bannerTag = isM2 ? 'Frontend Web Development · Module 2' : 'Frontend Web Development · Module 1';
  var bannerTitle = isM2 ? 'Module 2: HTML Fundamentals' : 'Module 1: Introduction to Web Development';
  var bannerDesc = isM2
    ? 'HTML ke saare core building blocks — Boilerplate, Tags, Attributes, Headings, Formatting aur Entities ko live coding labs ke saath master karein!'
    : 'Har topic ko practical examples aur live simulators ke saath samjhein. Har topic ke end mein quiz pass karke agla topic unlock karein!';
  var roadmapHeading = isM2
    ? 'All Topics in Module 2 (Step-by-Step Roadmap)'
    : 'All Topics in Module 1 (Step-by-Step Roadmap)';

  var html =
    '<div class="mod-top-bar">' +
      '<button type="button" class="back" style="margin:0" onclick="openCourseModules()">' + BACK + ' to Modules</button>' +
      '<div class="prog-pill">' +
        '<span>Module ' + modNum + ' Progress: ' + completedCount + '/' + topicsArr.length + '</span>' +
        '<div class="prog-track"><div class="prog-fill" style="width:' + pct + '%"></div></div>' +
        '<span>' + pct + '%</span>' +
      '</div>' +
    '</div>' +

    '<div class="mod-banner">' +
      '<span class="mod-tag">' + bannerTag + '</span>' +
      '<h2>' + bannerTitle + '</h2>' +
      '<p>' + bannerDesc + '</p>' +
    '</div>' +

    '<div id="active-lesson-anchor" class="lesson-box">' +
      '<div class="lesson-header">' +
        '<span class="tc-num">' + curr.num + ' of ' + ofLabel + '</span>' +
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
            '<textarea id="code_input_' + key + '" class="code-area" oninput="runLiveCompiler(' + curr.id + ', ' + modNum + ')">' + E(curr.starterCode) + '</textarea>' +
          '</div>' +
          '<div class="prev-pane">' +
            '<div class="pane-lbl">Live Browser Preview</div>' +
            '<iframe id="live_frame_' + key + '" class="live-frame"></iframe>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:10px">' +
          '<button type="button" style="margin:0;background:#e8690b" onclick="runLiveCompiler(' + curr.id + ', ' + modNum + ')">▶ Run & Verify Code</button>' +
          '<div id="task_msg_' + key + '" class="task-msg" style="margin:0;color:#93c5fd">Code edit karein ya Run button dabayein</div>' +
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
                    '<input type="radio" name="q_' + key + '_' + qIdx + '" value="' + oIdx + '"' + (isCurrDone && oIdx === qObj.ans ? ' checked' : '') + '>' +
                    '<span>' + opt + '</span>' +
                  '</label>'
                );
              }).join('') +
            '</div>'
          );
        }).join('') +
        '<button type="button" class="unlock-btn" onclick="submitTopicQuiz(' + curr.id + ', ' + modNum + ')">' +
          (curr.id + 1 < topicsArr.length ? 'Verify & Unlock Next Topic →' : 'Complete Module ' + modNum + ' 🏆') +
        '</button>' +
      '</div>' +
    '</div>' +

    '<h2 style="font-size:18px;margin:24px 0 14px">' + roadmapHeading + '</h2>' +
    '<div class="topic-grid">' +
      topicsArr.map(function (t) {
        var unlocked = t.id <= unlockedIdx;
        var done = t.id < unlockedIdx;
        var active = t.id === curr.id;
        var cls = 'topic-card ' + (done ? 'done-topic ' : '') + (active ? 'active-topic ' : '') + (unlocked ? 'unlocked' : 'locked-topic');
        var badge = done
          ? '<span class="tc-status done">✓ Completed</span>'
          : unlocked
            ? '<span class="tc-status curr">● Active</span>'
            : '<span class="tc-status lock">🔒 Locked</span>';

        return (
          '<div class="' + cls + '" onclick="selectTopic(' + t.id + ', ' + modNum + ')">' +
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
      runLiveCompiler(curr.id, modNum);
    }, 30);
  }

  return html;
}

function renderModule1View() {
  return renderSingleModuleView(1);
}

function renderModule2View() {
  return renderSingleModuleView(2);
}

function renderCoursesView() {
  if (courseState.view === 'modules') {
    return renderModulesDirectoryView();
  }
  if (courseState.view === 'module1') {
    return renderModule1View();
  }
  if (courseState.view === 'module2') {
    return renderModule2View();
  }

  return (
    '<h1>My Courses</h1>' +
    '<div class="course">' +
      '<div class="cic">' + COURSE_ICONS.web + '</div>' +
      '<div class="cb">' +
        '<span class="chip" style="margin:0;background:rgba(255,255,255,0.16)">Frontend Development</span>' +
        '<h2>Frontend Web Development</h2>' +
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
