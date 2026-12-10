(async function () {
  var B = "https://www.gstatic.com/firebasejs/10.12.2/", m;
  try {
    m = await Promise.all([
      import(B + "firebase-app.js"),
      import(B + "firebase-auth.js"),
      import(B + "firebase-firestore.js")
    ]);
  } catch (e) {
    window.fbError = "Could not load the Firebase library: " + (e && e.message ? e.message : e) + ". Check your internet, ad blocker or browser tracking prevention.";
    window.failNow();
    return;
  }

  var A = m[0], Au = m[1], F = m[2], cfg = window.FIREBASE_CONFIG;
  if (cfg.apiKey.indexOf("PASTE") === 0) {
    window.authOut();
    return;
  }

  var app, auth, db, googleProvider, uid = null, su = false;
  try {
    app = A.initializeApp(cfg);
    auth = Au.getAuth(app);
    db = F.getFirestore(app);
    googleProvider = new Au.GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });
  } catch (e) {
    window.fbError = "Firebase setup failed: " + e.message;
    window.failNow();
    return;
  }

  async function load(u) {
    uid = u.uid;
    var userRef = F.doc(db, "users", uid);
    var r = await F.getDoc(userRef), p;

    if (r.exists()) {
      p = r.data();
      var patch = {};
      if (!p.name && u.displayName) { p.name = u.displayName; patch.name = u.displayName; }
      if (!p.photo && u.photoURL) { p.photo = u.photoURL; patch.photo = u.photoURL; }
      if (!p.progress) { p.progress = {}; patch.progress = {}; }
      if (Object.keys(patch).length) {
        F.updateDoc(userRef, patch).catch(function () {});
      }
    } else {
      p = {
        name: u.displayName || "",
        cls: "Class 10",
        sec: "",
        roll: "",
        school: "",
        dob: "",
        parent: "",
        phone: u.phoneNumber || "",
        email: u.email || "",
        photo: u.photoURL || "",
        progress: {},
        done: {}
      };
      await F.setDoc(userRef, p);
    }

    var tests = [], alumni = [], social = {};
    try {
      tests = (await F.getDocs(F.collection(db, "tests"))).docs.map(function (d) {
        return Object.assign({ id: d.id }, d.data());
      });
    } catch (e) {}

    try {
      alumni = (await F.getDocs(F.collection(db, "alumni"))).docs.map(function (d) {
        return Object.assign({ id: d.id }, d.data());
      });
    } catch (e) {}

    try {
      var s = await F.getDoc(F.doc(db, "config", "social"));
      if (s.exists()) social = s.data();
    } catch (e) {}

    window.boot(p, tests, alumni, social);
  }

  function bad(e) {
    window.fbError = "Could not load your data: " + (e && e.message ? e.message : e);
    window.failNow();
  }

  Au.onAuthStateChanged(auth, function (u) {
    if (su) return;
    if (u) load(u).catch(bad);
    else window.authOut();
  }, bad);

  window.FB = {
    async signup(d) {
      su = true;
      try {
        var c = await Au.createUserWithEmailAndPassword(auth, d.email, d.pw);
        if (d.name) {
          Au.updateProfile(c.user, { displayName: d.name }).catch(function () {});
        }
        await F.setDoc(F.doc(db, "users", c.user.uid), {
          name: d.name,
          cls: d.cls,
          sec: "",
          roll: "",
          school: "",
          dob: "",
          parent: "",
          phone: "",
          email: d.email,
          photo: "",
          progress: {},
          done: {}
        });
        su = false;
        await load(c.user);
      } catch (e) {
        su = false;
        throw e;
      }
    },
    async googleLogin() {
      su = true;
      try {
        var res = await Au.signInWithPopup(auth, googleProvider);
        su = false;
        await load(res.user);
      } catch (e) {
        su = false;
        throw e;
      }
    },
    login: function (e, p) {
      return Au.signInWithEmailAndPassword(auth, e, p);
    },
    reset: function (e) {
      return Au.sendPasswordResetEmail(auth, e);
    },
    logout: function () {
      try { localStorage.removeItem('udaaniq_m1_unlocked'); } catch (e) {}
      return Au.signOut(auth);
    },
    saveProfile: function (d) {
      return F.setDoc(F.doc(db, "users", uid), d, { merge: true });
    },
    saveCourseProgress: function (courseKey, unlockedLevel) {
      if (!uid) return Promise.resolve();
      var payload = { progress: {} };
      payload.progress[courseKey] = unlockedLevel;
      return F.setDoc(F.doc(db, "users", uid), payload, { merge: true });
    }
  };
})();
