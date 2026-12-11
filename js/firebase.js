(async function () {
  var B = "https://www.gstatic.com/firebasejs/10.12.2/", m;
  try {
    var loadWithTimeout = function (p, ms) {
      return Promise.race([
        p,
        new Promise(function (_, reject) {
          setTimeout(function () {
            reject(new Error("Firebase SDK load timed out (blocked or offline in preview)."));
          }, ms);
        })
      ]);
    };
    m = await loadWithTimeout(Promise.all([
      import(B + "firebase-app.js"),
      import(B + "firebase-auth.js"),
      import(B + "firebase-firestore.js")
    ]), 4500);
  } catch (e) {
    window.fbError = "Could not load the Firebase library: " + (e && e.message ? e.message : e) + ". Check your internet, ad blocker or browser tracking prevention.";
    window.failNow();
    return;
  }

  var A = m[0], Au = m[1], F = m[2], cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey || cfg.apiKey.indexOf("PASTE") === 0) {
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

  function isPasswordUser(u) {
    return u && Array.isArray(u.providerData) && u.providerData.some(function (p) {
      return p.providerId === "password";
    });
  }

  function isGoogleUser(u) {
    return u && Array.isArray(u.providerData) && u.providerData.some(function (p) {
      return p.providerId === "google.com";
    });
  }

  async function load(u, isFreshGoogleLogin) {
    try {
      await u.reload();
    } catch (e) {}

    if (isPasswordUser(u) && !u.emailVerified) {
      var unverifiedEmail = u.email || "";
      await Au.signOut(auth);
      if (window.onUnverifiedAuth) {
        window.onUnverifiedAuth(unverifiedEmail, "password");
      }
      return;
    }

    uid = u.uid;
    var userRef = F.doc(db, "users", uid);
    var r = await F.getDoc(userRef), p;

    if (r.exists()) {
      p = r.data();
      if (isGoogleUser(u) && p.googleVerified === false) {
        if (isFreshGoogleLogin) {
          p.googleVerified = true;
          await F.updateDoc(userRef, { googleVerified: true }).catch(function () {});
        } else {
          var gEmail = u.email || "";
          await Au.signOut(auth);
          if (window.onUnverifiedAuth) {
            window.onUnverifiedAuth(gEmail, "google");
          }
          return;
        }
      }

      var patch = {};
      if (!p.name && u.displayName) { p.name = u.displayName; patch.name = u.displayName; }
      if (!p.photo && u.photoURL) { p.photo = u.photoURL; patch.photo = u.photoURL; }
      if (!p.progress) { p.progress = {}; patch.progress = {}; }
      if (Object.keys(patch).length) {
        F.updateDoc(userRef, patch).catch(function () {});
      }
    } else {
      var requireGoogleVerify = isGoogleUser(u);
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
        googleVerified: !requireGoogleVerify,
        progress: {},
        done: {}
      };
      await F.setDoc(userRef, p);

      if (requireGoogleVerify) {
        try {
          await Au.sendEmailVerification(u);
        } catch (err) {}
        var firstGoogleEmail = u.email || "";
        await Au.signOut(auth);
        if (window.onUnverifiedAuth) {
          window.onUnverifiedAuth(firstGoogleEmail, "google");
        }
        return;
      }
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

  Au.getRedirectResult(auth).then(function (res) {
    if (res && res.user) {
      load(res.user, true).catch(bad);
    }
  }).catch(function (e) {
    if (e && e.code && window.onGoogleRedirectError) {
      window.onGoogleRedirectError(e);
    }
  });

  Au.onAuthStateChanged(auth, function (u) {
    if (su) return;
    if (u) load(u, false).catch(bad);
    else window.authOut();
  }, bad);

  window.FB = {
    async signup(d) {
      su = true;
      try {
        var c = await Au.createUserWithEmailAndPassword(auth, d.email, d.pw);
        if (d.name) {
          await Au.updateProfile(c.user, { displayName: d.name }).catch(function () {});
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
          googleVerified: true,
          progress: {},
          done: {}
        });
        await Au.sendEmailVerification(c.user);
        await Au.signOut(auth);
        su = false;
        return { verificationSent: true, email: d.email };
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
        await load(res.user, true);
      } catch (e) {
        if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment" || e.code === "auth/cancelled-popup-request")) {
          su = false;
          await Au.signInWithRedirect(auth, googleProvider);
          return;
        }
        su = false;
        throw e;
      }
    },
    async resendGoogleVerification() {
      su = true;
      try {
        var res = await Au.signInWithPopup(auth, googleProvider);
        await Au.sendEmailVerification(res.user);
        await Au.signOut(auth);
        su = false;
        return { sent: true };
      } catch (e) {
        su = false;
        throw e;
      }
    },
    async login(e, p) {
      su = true;
      try {
        var c = await Au.signInWithEmailAndPassword(auth, e, p);
        await c.user.reload();
        if (!c.user.emailVerified) {
          await Au.signOut(auth);
          su = false;
          throw { code: "auth/email-not-verified", email: e };
        }
        su = false;
        await load(c.user, false);
      } catch (err) {
        su = false;
        throw err;
      }
    },
    async resendVerification(e, p) {
      su = true;
      try {
        var c = await Au.signInWithEmailAndPassword(auth, e, p);
        await c.user.reload();
        if (c.user.emailVerified) {
          su = false;
          await load(c.user, false);
          return { alreadyVerified: true };
        }
        await Au.sendEmailVerification(c.user);
        await Au.signOut(auth);
        su = false;
        return { sent: true };
      } catch (err) {
        su = false;
        throw err;
      }
    },
    reset: function (e) {
      return Au.sendPasswordResetEmail(auth, e);
    },
    logout: function () {
      try { localStorage.removeItem('udaaniq_m1_unlocked'); localStorage.removeItem('udaaniq_m2_unlocked'); } catch (e) {}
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
