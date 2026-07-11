(function() {
  "use strict";

  /* ── PAGE SYSTEM ── */
  function showPage(id) {
    document.querySelectorAll(".page").forEach(function(p) {
      p.classList.remove("active");
    });
    var pg = document.getElementById("page-" + id);
    if (pg) {
      pg.classList.add("active");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("nav").classList.remove("solid");
    setTimeout(function() {
      var els = document.querySelectorAll("#page-" + id + " .sr, #page-" + id + " .sl, #page-" + id + " .sr2");
      els.forEach(function(el) { io.observe(el); });
      var cnts = document.querySelectorAll("#page-" + id + " [data-count]");
      cnts.forEach(function(el) { co.observe(el); });
    }, 80);
  }

  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (el) {
      var top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: top, behavior: "smooth" });
    }
  }

  /* ── NAV CLICKS ── */
  document.getElementById("navBrand").addEventListener("click", function() { showPage("home"); });
  document.getElementById("navAbout").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("about"); }, 80); });
  document.getElementById("navServices").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("services"); }, 80); });
  document.getElementById("navProcess").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("process"); }, 80); });
  document.getElementById("navWhy").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("why"); }, 80); });
  document.getElementById("navContact").addEventListener("click", function() { showPage("contact"); });
  document.getElementById("navAppt").addEventListener("click", function() { showPage("appointment"); });

  /* ── MOBILE MENU CLICKS ── */
  document.getElementById("mHome").addEventListener("click", function() { showPage("home"); closeMob(); });
  document.getElementById("mAbout").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("about"); }, 80); closeMob(); });
  document.getElementById("mServices").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("services"); }, 80); closeMob(); });
  document.getElementById("mProcess").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("process"); }, 80); closeMob(); });
  document.getElementById("mWhy").addEventListener("click", function() { showPage("home"); setTimeout(function() { scrollToSection("why"); }, 80); closeMob(); });
  document.getElementById("mContact").addEventListener("click", function() { showPage("contact"); closeMob(); });
  document.getElementById("mAppt").addEventListener("click", function() { showPage("appointment"); closeMob(); });

  /* ── BUTTON CLICKS ── */
  document.getElementById("heroApptBtn").addEventListener("click", function() { showPage("appointment"); });
  document.getElementById("heroServBtn").addEventListener("click", function() { scrollToSection("services"); });
  document.getElementById("aboutApptBtn").addEventListener("click", function() { showPage("appointment"); });
  document.getElementById("ctaApptBtn").addEventListener("click", function() { showPage("appointment"); });
  document.getElementById("contactApptBtn").addEventListener("click", function() { showPage("appointment"); });

  /* Footer links */
  var fAbout = document.getElementById("fAbout");
  if (fAbout) fAbout.addEventListener("click", function() { scrollToSection("about"); });
  var fWhy = document.getElementById("fWhy");
  if (fWhy) fWhy.addEventListener("click", function() { scrollToSection("why"); });
  var fProcess = document.getElementById("fProcess");
  if (fProcess) fProcess.addEventListener("click", function() { scrollToSection("process"); });
  var fContact = document.getElementById("fContact");
  if (fContact) fContact.addEventListener("click", function() { showPage("contact"); });
  var fHome2 = document.getElementById("fHome2");
  if (fHome2) fHome2.addEventListener("click", function() { showPage("home"); });
  var fContact2 = document.getElementById("fContact2");
  if (fContact2) fContact2.addEventListener("click", function() { showPage("contact"); });
  var fHome3 = document.getElementById("fHome3");
  if (fHome3) fHome3.addEventListener("click", function() { showPage("home"); });
  var fAppt3 = document.getElementById("fAppt3");
  if (fAppt3) fAppt3.addEventListener("click", function() { showPage("appointment"); });

  /* ── CURSOR ── */
  var cur = document.getElementById("cur");
  var curR = document.getElementById("curRing");
  var mx = 0, my = 0, rx = 0, ry = 0;
  if (window.matchMedia("(hover:hover)").matches) {
    document.addEventListener("mousemove", function(e) {
      mx = e.clientX; my = e.clientY;
      cur.style.left = mx + "px"; cur.style.top = my + "px";
    });
    (function tick() {
      rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13;
      curR.style.left = rx + "px"; curR.style.top = ry + "px";
      requestAnimationFrame(tick);
    })();
    document.querySelectorAll("a, button, .svc-card, .val-card, .test-card, .info-card, .c-card").forEach(function(el) {
      el.addEventListener("mouseenter", function() {
        cur.style.transform = "translate(-50%,-50%) scale(2.2)";
        curR.style.opacity = ".2"; curR.style.transform = "translate(-50%,-50%) scale(1.4)";
      });
      el.addEventListener("mouseleave", function() {
        cur.style.transform = "translate(-50%,-50%) scale(1)";
        curR.style.opacity = ".45"; curR.style.transform = "translate(-50%,-50%) scale(1)";
      });
    });
  }

  /* ── NAV SCROLL ── */
  var nav = document.getElementById("nav");
  var stt = document.getElementById("stt");
  window.addEventListener("scroll", function() {
    nav.classList.toggle("solid", window.scrollY > 55);
    stt.classList.toggle("show", window.scrollY > 380);
  }, { passive: true });

  /* ── HAMBURGER ── */
  var ham = document.getElementById("ham");
  var mob = document.getElementById("mob");
  var mopen = false;
  ham.addEventListener("click", function() {
    mopen = !mopen;
    mob.classList.toggle("open", mopen);
    var spans = ham.querySelectorAll("span");
    if (mopen) {
      spans[0].style.transform = "rotate(45deg) translate(5px,5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px,-5px)";
    } else {
      spans.forEach(function(s) { s.style.transform = ""; s.style.opacity = ""; });
    }
  });
  function closeMob() {
    mopen = false;
    mob.classList.remove("open");
    ham.querySelectorAll("span").forEach(function(s) { s.style.transform = ""; s.style.opacity = ""; });
  }

  /* ── SCROLL REVEAL ── */
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add("v"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".sr, .sl, .sr2").forEach(function(el) { io.observe(el); });

  /* ── COUNT-UP ── */
  var co = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var suf = el.dataset.suf || "";
      var tgt = parseFloat(el.dataset.count) || 0;
      var steps = 55, inc = tgt / steps, cur2 = 0;
      var t = setInterval(function() {
        cur2 = Math.min(cur2 + inc, tgt);
        el.textContent = (Number.isInteger(tgt) ? Math.round(cur2) : cur2.toFixed(1)) + suf;
        if (cur2 >= tgt) clearInterval(t);
      }, 28);
      co.unobserve(el);
    });
  }, { threshold: 0.55 });
  document.querySelectorAll("[data-count]").forEach(function(el) { co.observe(el); });

  /* ── HERO MOBILE IMG ── */
  function handleHeroImg() {
    var mob_img = document.querySelector(".hero-vis-mob");
    if (mob_img) {
      mob_img.style.display = window.innerWidth <= 860 ? "block" : "none";
    }
  }
  handleHeroImg();
  window.addEventListener("resize", handleHeroImg, { passive: true });

  /* ── FORMS: real email delivery via FormSubmit (no backend needed) ── */
  var RCM_EMAIL = "jrcmservices1@gmail.com";
  var RCM_WHATSAPP = "918408040257"; // country code + number, no + or spaces

  function fieldsToText(form) {
    var lines = [];
    new FormData(form).forEach(function(value, key) {
      if (value) lines.push(key + ": " + value);
    });
    return lines.join("\n");
  }

  function setupEmailForm(formId, btnId, subject, successMsg) {
    var form = document.getElementById(formId);
    var btn = document.getElementById(btnId);
    var msgEl = document.getElementById(formId === "apptForm" ? "apptFormMsg" : "contactFormMsg");
    if (!form || !btn) return;

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      var required = form.querySelectorAll("[required]");
      for (var i = 0; i < required.length; i++) {
        if (!required[i].value.trim()) {
          if (msgEl) { msgEl.style.color = "#c0392b"; msgEl.textContent = "Please fill in all required fields."; }
          required[i].focus();
          return;
        }
      }

      var orig = btn.textContent;
      btn.textContent = "Sending...";
      btn.disabled = true;
      if (msgEl) { msgEl.style.color = ""; msgEl.textContent = ""; }

      var formData = new FormData(form);
      formData.append("_subject", subject);
      formData.append("_captcha", "false");
      formData.append("_template", "table");

      fetch("https://formsubmit.co/ajax/" + RCM_EMAIL, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData
      })
      .then(function(res) { return res.json(); })
      .then(function() {
        btn.textContent = orig;
        btn.disabled = false;
        if (msgEl) { msgEl.style.color = "#059669"; msgEl.textContent = successMsg; }
        form.reset();
      })
      .catch(function() {
        btn.textContent = orig;
        btn.disabled = false;
        if (msgEl) {
          msgEl.style.color = "#c0392b";
          msgEl.textContent = "Could not send right now. Please try the WhatsApp button below, or email us directly at " + RCM_EMAIL + ".";
        }
      });
    });
  }

  function setupWhatsappButton(formId, btnId, heading) {
    var form = document.getElementById(formId);
    var btn = document.getElementById(btnId);
    if (!form || !btn) return;
    btn.addEventListener("click", function() {
      var text = heading + "\n\n" + fieldsToText(form);
      var url = "https://wa.me/" + RCM_WHATSAPP + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank");
    });
  }

  setupEmailForm("apptForm", "apptBtn", "New Appointment Request - J RCM Services", "Appointment request sent! We will confirm within 24 hours.");
  setupEmailForm("contactForm", "contactBtn", "New Contact Message - J RCM Services", "Message sent! We will get back to you shortly.");
  setupWhatsappButton("apptForm", "apptWhatsappBtn", "New Appointment Request");
  setupWhatsappButton("contactForm", "contactWhatsappBtn", "New Contact Message");

})();
