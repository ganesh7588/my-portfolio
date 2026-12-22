// Progressive enhancement only: every page is fully readable without this file.
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme toggle — remembers the choice per browser.
  var themeBtn = document.querySelector(".theme-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = doc.dataset.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      doc.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Mobile menu.
  var menuBtn = document.querySelector(".menu-btn");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileNav.dataset.open = String(open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.dataset.open === "true") { menuBtn.click(); menuBtn.focus(); }
    });
  }

  // Reading progress bar.
  var bar = document.querySelector(".progress");
  if (bar && !reduce) {
    var raf = 0;
    var update = function () {
      raf = 0;
      var max = doc.scrollHeight - doc.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? doc.scrollTop / max : 0) + ")";
    };
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  }

  // Scroll reveal (content is visible by default if IO is unavailable).
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
    setTimeout(function () { reveals.forEach(function (el) { el.classList.add("is-in"); }); }, 3000);
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Case-study table of contents: highlight current section.
  var tocLinks = document.querySelectorAll(".cs-toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove("is-current"); });
          var link = map[en.target.id];
          if (link) link.classList.add("is-current");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) tio.observe(el); });
  }

  // Sticky story: swap the image as steps scroll past.
  document.querySelectorAll("[data-story]").forEach(function (story) {
    var imgs = story.querySelectorAll(".story-frame img");
    var steps = story.querySelectorAll(".story-step");
    if (!("IntersectionObserver" in window)) return;
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = Number(en.target.dataset.i);
        steps.forEach(function (s, j) { s.classList.toggle("is-active", i === j); });
        imgs.forEach(function (im, j) { im.classList.toggle("is-active", i === j); });
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { sio.observe(s); });
  });

  // Before/after compare slider (native range input = keyboard accessible).
  document.querySelectorAll(".compare").forEach(function (c) {
    var input = c.querySelector("input");
    if (!input) return;
    var set = function () { c.style.setProperty("--pos", input.value + "%"); };
    input.addEventListener("input", set);
    set();
  });

  // Category filters (projects, writing).
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var name = group.getAttribute("data-filter-group");
    var list = document.querySelector('[data-filter-list="' + name + '"]');
    if (!list) return;
    var items = list.querySelectorAll("[data-category]");
    var buttons = group.querySelectorAll("button");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        items.forEach(function (it) { it.hidden = !(v === "All" || it.getAttribute("data-category") === v); });
      });
    });
  });

  // Horizontal card scrollers: buttons, drag, keyboard, progress and focus dimming.
  document.querySelectorAll("[data-scroller]").forEach(function (root) {
    var track = root.querySelector(".scroller-track");
    var items = Array.prototype.slice.call(track.children);
    var prev = root.querySelector("[data-scroller-prev]");
    var next = root.querySelector("[data-scroller-next]");
    var idx = root.querySelector("[data-scroller-index]");
    var bar = root.querySelector("[data-scroller-bar]");
    var step = function () { return items[0] ? items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth; };
    var go = function (dir) { track.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" }); };
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    var sync = function () {
      var max = track.scrollWidth - track.clientWidth;
      var p = max > 0 ? track.scrollLeft / max : 1;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      if (bar) bar.style.transform = "scaleX(" + Math.max(p, 1 / items.length) + ")";
      var trackLeft = track.getBoundingClientRect().left;
      var current = 0;
      items.forEach(function (it, i) {
        var off = it.getBoundingClientRect().left - trackLeft;
        if (off < step() / 2) current = i;
        it.classList.toggle("is-dim", off > track.clientWidth - step() / 3 || off < -step() / 2);
      });
      if (max > 0 && track.scrollLeft >= max - 2) current = items.length - 1;
      if (idx) idx.textContent = String(current + 1).padStart(2, "0");
    };
    track.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    // Drag to scroll with a mouse (touch already scrolls natively).
    var startX = 0, startLeft = 0, moved = false, down = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      if (moved) {
        track.classList.remove("is-dragging");
        var i = Math.round(track.scrollLeft / step());
        track.scrollTo({ left: i * step(), behavior: reduce ? "auto" : "smooth" });
      }
    });
    // Spotlight follows the pointer inside each card.
    root.querySelectorAll(".card--situation").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  });

  // Typing effect on CTA headings, started when the heading scrolls into view.
  document.querySelectorAll("[data-type]").forEach(function (h) {
    var ghost = h.querySelector(".type-ghost");
    var live = h.querySelector(".type-live");
    if (!ghost || !live || reduce || !("IntersectionObserver" in window)) return;
    var text = ghost.textContent;
    var tio = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      tio.disconnect();
      h.classList.add("is-typing");
      var i = 0;
      var tick = function () {
        i += 1;
        live.textContent = text.slice(0, i);
        if (i < text.length) setTimeout(tick, text.charAt(i - 1) === "," ? 180 : 28);
        else { h.classList.remove("is-typing"); h.classList.add("is-typed"); }
      };
      setTimeout(tick, 250);
    }, { threshold: 0.6 });
    tio.observe(h);
  });

  // Header shadow once the page has scrolled.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Stagger siblings that reveal together, and number list items for timed ticks.
  document.querySelectorAll(".grid-2, .grid-3, .grid-4, .work-list, .outcomes").forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--stagger", i % 6); });
  });
  document.querySelectorAll(".checklist--quiet").forEach(function (ul) {
    Array.prototype.forEach.call(ul.children, function (li, i) { li.style.setProperty("--i", i); });
  });

  // Pointer glow inside cards.
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  // Primary buttons lean slightly toward the pointer.
  if (fine && !reduce) {
    document.querySelectorAll(".btn--primary, .btn--accent").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        btn.style.transform = "translate(" + (x * 6).toFixed(1) + "px," + (y * 5 - 1).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  // Numbers count up the first time they are seen.
  if ("IntersectionObserver" in window && !reduce) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, full = el.textContent, m = full.match(/^([\d,]+)(.*)$/);
        if (!m) return;
        var target = parseInt(m[1].replace(/,/g, ""), 10), suffix = m[2], t0 = performance.now(), dur = 1100;
        if (!(target > 1)) return;
        var step = function (now) {
          var p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
          el.textContent = Math.round(target * e).toLocaleString("en-US") + suffix;
          if (p < 1) requestAnimationFrame(step); else el.textContent = full;
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".metric-num").forEach(function (el) { cio.observe(el); });
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-seen"); bio.unobserve(en.target); } });
    }, { threshold: 0.3 });
    document.querySelectorAll(".chart").forEach(function (el) { bio.observe(el); });
  } else {
    document.querySelectorAll(".chart").forEach(function (el) { el.classList.add("is-seen"); });
  }

  // Token panel: switch collections.
  document.querySelectorAll("[data-tp]").forEach(function (tp) {
    var tabs = tp.querySelectorAll("[data-tp-tab]"), panels = tp.querySelectorAll("[data-tp-panel]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var i = tab.getAttribute("data-tp-tab");
        tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); });
        panels.forEach(function (p) {
          var on = p.getAttribute("data-tp-panel") === i;
          p.hidden = !on;
          p.classList.remove("is-switching");
          if (on) { void p.offsetWidth; p.classList.add("is-switching"); p.parentNode.scrollTop = 0; }
        });
      });
    });
  });

  // Angled component sheet: cards drop in, and the sheet tilts with the pointer.
  document.querySelectorAll("[data-iso]").forEach(function (iso) {
    iso.querySelectorAll(".iso-card").forEach(function (c, i) { c.style.setProperty("--n", i); });
    if (!fine || reduce) return;
    iso.addEventListener("pointermove", function (e) {
      var r = iso.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      iso.style.setProperty("--rx", (56 - y * 8).toFixed(2) + "deg");
      iso.style.setProperty("--rz", (-34 + x * 8).toFixed(2) + "deg");
    });
    iso.addEventListener("pointerleave", function () { iso.style.removeProperty("--rx"); iso.style.removeProperty("--rz"); });
  });


  // Blog: highlight the current heading in the post's contents.
  var postToc = document.querySelectorAll(".post-toc a");
  if (postToc.length && "IntersectionObserver" in window) {
    var pmap = {};
    postToc.forEach(function (l) { pmap[l.getAttribute("href").slice(1)] = l; });
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        postToc.forEach(function (l) { l.classList.remove("is-current"); });
        if (pmap[en.target.id]) pmap[en.target.id].classList.add("is-current");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(pmap).forEach(function (id) { var el = document.getElementById(id); if (el) pio.observe(el); });
  }

  // Reactions: odometer counts, gauge needles, and a shared count when the site has storage.
  document.querySelectorAll("[data-react]").forEach(function (box) {
    var post = box.getAttribute("data-react");
    var btns = Array.prototype.slice.call(box.querySelectorAll(".react-btn"));
    var note = box.querySelector("[data-react-note]");
    var key = "react:" + post, mineKey = "react-mine:" + post;
    var store = { get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
                  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
    var counts = {}, mine = store.get(mineKey, {}), shared = false;
    btns.forEach(function (b) { counts[b.getAttribute("data-react-id")] = 0; });

    // Build enough digit columns for a number and roll each to its digit.
    var setOdo = function (odo, n) {
      var digits = String(Math.max(0, n)).split("");
      var cols = odo.querySelectorAll(".odo-col");
      while (cols.length < digits.length) {
        var c = cols[0].cloneNode(true);
        c.querySelector(".odo-strip").style.setProperty("--d", 0);
        odo.insertBefore(c, odo.firstChild);
        cols = odo.querySelectorAll(".odo-col");
      }
      while (cols.length > digits.length) { odo.removeChild(cols[0]); cols = odo.querySelectorAll(".odo-col"); }
      requestAnimationFrame(function () {
        cols.forEach(function (c, i) { c.querySelector(".odo-strip").style.setProperty("--d", digits[i]); });
      });
    };

    var render = function () {
      var max = 0;
      Object.keys(counts).forEach(function (k) { max = Math.max(max, counts[k]); });
      btns.forEach(function (b) {
        var id = b.getAttribute("data-react-id"), n = counts[id] || 0;
        setOdo(b.querySelector("[data-odo]"), n);
        b.querySelector("[data-react-sr]").textContent = n;
        b.setAttribute("aria-label", b.querySelector(".react-label").textContent + ", " + n + (n === 1 ? " reaction" : " reactions"));
        b.setAttribute("aria-pressed", String(!!mine[id]));
        b.style.setProperty("--share", max ? (n / max).toFixed(3) : 0);
      });
    };

    var burst = function (b) {
      if (reduce) return;
      var colors = ["#ff9a62", "#1b36ff", "#c2410c", "#93a2ff", "#1f6b3f"];
      for (var i = 0; i < 10; i++) {
        var p = document.createElement("span");
        p.className = "react-burst";
        var ang = (i / 10) * Math.PI * 2, dist = 30 + Math.random() * 18;
        p.style.setProperty("--bx", Math.cos(ang) * dist + "px");
        p.style.setProperty("--by", Math.sin(ang) * dist + "px");
        p.style.background = colors[i % colors.length];
        b.appendChild(p);
        setTimeout(function (el) { return function () { el.remove(); }; }(p), 750);
      }
    };

    // Start from this browser's saved counts; replace with shared counts if the API answers.
    var local = store.get(key, null);
    if (local) Object.keys(counts).forEach(function (k) { counts[k] = local[k] || 0; });
    render();
    fetch("/api/reactions?post=" + encodeURIComponent(post), { headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { shared = true; counts = d.counts; render(); })
      .catch(function () { if (note) note.hidden = false; });

    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-react-id"), on = !mine[id], delta = on ? 1 : -1;
        mine[id] = on; store.set(mineKey, mine);
        counts[id] = Math.max(0, (counts[id] || 0) + delta);
        if (!shared) store.set(key, counts);
        b.classList.remove("is-pop"); void b.offsetWidth;
        if (on) { b.classList.add("is-pop"); burst(b); }
        render();
        if (shared) {
          fetch("/api/reactions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ post: post, id: id, delta: delta }) })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (d) { if (d && d.counts) { counts = d.counts; render(); } })
            .catch(function () {});
        }
      });
    });
  });

  // Design-system token demo.
  var themes = {
    light: { "--d-bg": "#f6f6f2", "--d-surface": "#ffffff", "--d-ink": "#111111", "--d-muted": "#5c5c63", "--d-line": "#e3e3dc", "--d-accent": "#1b36ff", "--d-accent-ink": "#ffffff" },
    dark: { "--d-bg": "#0f1014", "--d-surface": "#181a20", "--d-ink": "#f1f1ee", "--d-muted": "#a9a9b3", "--d-line": "#2c2e36", "--d-accent": "#93a2ff", "--d-accent-ink": "#0b0b0c" },
    partner: { "--d-bg": "#f3f7f4", "--d-surface": "#ffffff", "--d-ink": "#10261b", "--d-muted": "#4a5e53", "--d-line": "#d7e3db", "--d-accent": "#0f7a4a", "--d-accent-ink": "#ffffff" },
  };
  document.querySelectorAll("[data-demo]").forEach(function (demo) {
    var stage = demo.querySelector(".demo-stage");
    var code = demo.querySelector("[data-demo-code]");
    var state = { theme: "light", radius: "12", density: "20" };
    var render = function () {
      var t = themes[state.theme];
      Object.keys(t).forEach(function (k) { stage.style.setProperty(k, t[k]); });
      stage.style.setProperty("--d-radius", state.radius + "px");
      stage.style.setProperty("--d-pad", state.density + "px");
      if (code) {
        code.textContent = "/* " + state.theme + " theme */\n" +
          Object.keys(t).map(function (k) { return k.replace("--d-", "--") + ": " + t[k] + ";"; }).join("\n") +
          "\n--radius: " + state.radius + "px;\n--space-inset: " + state.density + "px;";
      }
    };
    demo.querySelectorAll(".seg").forEach(function (seg) {
      var key = seg.getAttribute("data-group");
      seg.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          state[key] = b.getAttribute("data-v");
          seg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          render();
        });
      });
    });
    render();
  });
})();

/* v3 creative layer: ink hero, rotating word, marker highlights, doodles,
   pixel-dissolve image reveals and a grid-snapping pixel trail. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var hasIO = "IntersectionObserver" in window;
  var css = function (name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); };

  // Light up marker highlights and draw doodles when they scroll into view.
  var lit = document.querySelectorAll(".hl, .doodle");
  var light = function (el) { el.classList.add(el.classList.contains("hl") ? "is-lit" : "is-drawn"); };
  if (hasIO && !reduce) {
    var lio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { light(e.target); lio.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    lit.forEach(function (el) { lio.observe(el); });
  } else { lit.forEach(light); }

  // Rotating word in the home hero.
  var rot = document.querySelector("[data-rotate]");
  if (rot && !reduce) {
    var words = []; try { words = JSON.parse(rot.getAttribute("data-rotate")); } catch (e) {}
    var w = rot.querySelector(".rotator-word"), i = 0;
    if (w && words.length > 1) setInterval(function () {
      w.classList.add("is-out");
      setTimeout(function () {
        i = (i + 1) % words.length; w.textContent = words[i];
        w.classList.remove("is-out"); w.classList.add("is-in-start");
        void w.offsetWidth; w.classList.remove("is-in-start");
      }, 420);
    }, 2800);
  }

  // Generative ink: soft colour blobs drifting behind the hero, leaning toward the pointer.
  var ink = document.querySelector("[data-ink]");
  if (ink && ink.getContext) {
    var ctx = ink.getContext("2d"), W = 0, H = 0, px = .7, py = .3, tx = .7, ty = .3, t0 = performance.now(), running = true;
    var cols = function () { return ["--tint-peach", "--tint-lilac", "--tint-mint", "--tint-butter", "--tint-sky"].map(css); };
    var palette = cols();
    var size = function () { var r = ink.getBoundingClientRect(); W = ink.width = Math.max(1, r.width / 3); H = ink.height = Math.max(1, r.height / 3); };
    var blobs = [[.72, .28, .34, 0], [.88, .62, .3, 1.7], [.55, .7, .26, 3.1], [.2, .2, .22, 4.4], [.95, .15, .2, 5.6]];
    var draw = function (now) {
      var t = (now - t0) / 1000;
      px += (tx - px) * .04; py += (ty - py) * .04;
      ctx.clearRect(0, 0, W, H);
      blobs.forEach(function (b, k) {
        var x = (b[0] + Math.sin(t * .23 + b[3]) * .06 + (px - .5) * .12) * W;
        var y = (b[1] + Math.cos(t * .19 + b[3]) * .08 + (py - .5) * .12) * H;
        var r = b[2] * Math.max(W, H) * (1 + Math.sin(t * .4 + k) * .08);
        var g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, palette[k] || "#eee"); g.addColorStop(1, "transparent");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
      });
      if (running && !reduce) requestAnimationFrame(draw);
    };
    size(); requestAnimationFrame(draw);
    window.addEventListener("resize", function () { size(); if (reduce) requestAnimationFrame(draw); });
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var repaint = function () { setTimeout(function () { palette = cols(); if (reduce) requestAnimationFrame(draw); }, 30); };
    mq.addEventListener && mq.addEventListener("change", repaint);
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-theme-toggle], .theme-btn")) repaint(); });
    var hero = ink.parentElement;
    if (fine) hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; });
    if (hasIO) new IntersectionObserver(function (es) { var was = running; running = es[0].isIntersecting; if (running && !was && !reduce) requestAnimationFrame(draw); }).observe(hero);

    // Pixel trail: squares that snap to a 14px grid and fade out in steps.
    if (fine && !reduce) {
      var last = 0, G = 14;
      hero.addEventListener("pointermove", function (e) {
        var now = performance.now(); if (now - last < 45) return; last = now;
        if (e.target.closest && e.target.closest("a, button")) return;
        var r = hero.getBoundingClientRect();
        var p = document.createElement("span");
        p.className = "pixel-dot";
        p.style.left = Math.floor((e.clientX - r.left) / G) * G + "px";
        p.style.top = Math.floor((e.clientY - r.top) / G) * G + "px";
        p.style.background = Math.random() < .5 ? css("--flare") : css("--accent");
        p.style.opacity = (.35 + Math.random() * .4).toFixed(2);
        hero.appendChild(p);
        setTimeout(function () { p.remove(); }, 900);
      });
    }
  }

  // Pixel-dissolve reveal for project imagery.
  var media = document.querySelectorAll(".work-media, .cs-cover, .fig-media");
  if (media.length && hasIO && !reduce) {
    media.forEach(function (m) {
      var c = document.createElement("canvas");
      c.className = "pixel-veil"; c.setAttribute("aria-hidden", "true");
      m.appendChild(c);
    });
    var pio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        pio.unobserve(e.target);
        var c = e.target.querySelector(".pixel-veil"); if (!c) return;
        var r = e.target.getBoundingClientRect(), S = 22;
        var cw = Math.ceil(r.width / S), ch = Math.ceil(r.height / S);
        c.width = cw; c.height = ch;
        var x = c.getContext("2d"), cells = [];
        var tint = getComputedStyle(e.target).backgroundColor;
        x.fillStyle = tint && tint !== "rgba(0, 0, 0, 0)" ? tint : css("--surface-muted") || "#eee";
        x.fillRect(0, 0, cw, ch);
        for (var k = 0; k < cw * ch; k++) cells.push(k);
        for (var j = cells.length - 1; j > 0; j--) { var q = Math.floor(Math.random() * (j + 1)); var tmp = cells[j]; cells[j] = cells[q]; cells[q] = tmp; }
        var per = Math.ceil(cells.length / 14), n = 0;
        var tick = function () {
          for (var s = 0; s < per && n < cells.length; s++, n++) x.clearRect(cells[n] % cw, Math.floor(cells[n] / cw), 1, 1);
          if (n < cells.length) setTimeout(tick, 45); else c.remove();
        };
        setTimeout(tick, 120);
      });
    }, { rootMargin: "0px 0px -15% 0px" });
    media.forEach(function (m) { pio.observe(m); });
  }
})();

/* Pixel dusk scene behind the closing call-to-action.
   Drawn into a low-res buffer (one cell = P css px) and scaled up crisp.
   Static parts (sky, sun or moon, mountains, trees) are cached; each frame
   adds clouds, birds and lanterns, then mirrors everything into the lake with
   a shimmer. Pointer pushes lanterns, clicks release one, moving over the
   water sends ripples. Reduced motion: one still frame. */
(function () {
  "use strict";
  var host = document.querySelector("[data-scene]");
  if (!host) return;
  var canvas = host.querySelector("canvas");
  if (!canvas || !canvas.getContext) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ctx = canvas.getContext("2d");
  var P, cols, rows, horizon, img, buf, base, dark, pal;
  var lanterns = [], birds = [], clouds = [], ripples = [], stars = [];
  var pointer = { x: -999, y: -999 }, visible = false, raf = 0, last = 0, t = 0;

  var rgb = function (h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
  var pack = function (c) { return ((255 << 24) | (c[2] << 16) | (c[1] << 8) | c[0]) >>> 0; };
  var mix = function (a, b, k) { return [a[0] + (b[0] - a[0]) * k | 0, a[1] + (b[1] - a[1]) * k | 0, a[2] + (b[2] - a[2]) * k | 0]; };
  var unpack = function (v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255]; };
  var bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  var dith = function (x, y) { return (bayer[(y & 3) * 4 + (x & 3)] + .5) / 16; };
  // Seeded noise so the landscape is the same on every visit.
  var seed = 7; var rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  var noise1 = function (n, oct) {
    var out = new Float32Array(n), amp = 1, sum = 0;
    for (var o = 0; o < oct; o++) {
      var step = Math.max(2, (n / (3 * Math.pow(2, o))) | 0), pts = [];
      for (var i = 0; i <= n / step + 2; i++) pts.push(rnd());
      for (var x = 0; x < n; x++) { var f = x / step, i0 = f | 0, u = f - i0; u = u * u * (3 - 2 * u); out[x] += (pts[i0] + (pts[i0 + 1] - pts[i0]) * u) * amp; }
      sum += amp; amp *= .5;
    }
    for (var k = 0; k < n; k++) out[k] /= sum;
    return out;
  };

  var isDark = function () {
    var a = document.documentElement.getAttribute("data-theme");
    return a ? a === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  };
  var palettes = {
    light: { skyTop: "#eef2ff", skyMid: "#f6e8f2", skyLow: "#ffd9c7", sun: "#f6a25a", sunHi: "#ffc978", far: "#c9c3ef", mid: "#9d93dd", near: "#6f66c4", tree: "#2f746c", treeHi: "#3f8f7f", lake: "#dfe2f6", ground: "#eef0fa", cloud: "#ffffff", bird: "#5b5680", lantern: ["#e3572b", "#f6a03a", "#ffd36b"] },
    dark: { skyTop: "#0b0d1e", skyMid: "#1a1838", skyLow: "#3a2a55", sun: "#efe3bf", sunHi: "#fff6d8", far: "#3d3672", mid: "#2b275c", near: "#1e1b45", tree: "#0f2d2c", treeHi: "#16403b", lake: "#141532", ground: "#0e0f1c", cloud: "#3a3868", bird: "#a7a3d6", lantern: ["#ff6a3d", "#ffac4d", "#ffe08a"] },
  };

  function build() {
    var r = host.getBoundingClientRect();
    P = r.width < 640 ? 5 : 6;
    cols = Math.ceil(r.width / P); rows = Math.ceil(r.height / P);
    canvas.width = cols; canvas.height = rows;
    canvas.style.width = cols * P + "px"; canvas.style.height = rows * P + "px";
    host.style.setProperty("--cell", P + "px");
    var padB = parseFloat(getComputedStyle(host).paddingBottom) || 300;
    var landRows = Math.round(padB / P);
    horizon = rows - Math.round(landRows * .42);
    dark = isDark(); var p = palettes[dark ? "dark" : "light"]; pal = {};
    Object.keys(p).forEach(function (k) { pal[k] = Array.isArray(p[k]) ? p[k].map(rgb) : rgb(p[k]); });
    img = ctx.createImageData(cols, rows); buf = new Uint32Array(img.data.buffer);
    base = new Uint32Array(cols * horizon);
    seed = 7;
    // Sky gradient, dithered between bands.
    for (var y = 0; y < horizon; y++) {
      var k = y / horizon;
      for (var x = 0; x < cols; x++) {
        var kk = Math.min(1, Math.max(0, k + (dith(x, y) - .5) * .06));
        var c = kk < .55 ? mix(pal.skyTop, pal.skyMid, kk / .55) : mix(pal.skyMid, pal.skyLow, (kk - .55) / .45);
        base[y * cols + x] = pack(c);
      }
    }
    // Sun (light) or moon (dark), sitting low.
    var skyH = Math.round(landRows * .62);
    var sx = Math.round(cols * .5), sy = horizon - Math.round(skyH * .42), sr = Math.max(6, Math.round(skyH * (dark ? .17 : .22)));
    for (var yy = -sr; yy <= sr; yy++) for (var xx = -sr; xx <= sr; xx++) {
      var d = Math.sqrt(xx * xx + yy * yy), py = sy + yy, px = sx + xx;
      if (py < 0 || py >= horizon || px < 0 || px >= cols) continue;
      if (dark && d < sr && ((xx - sr * .3) * (xx - sr * .3) + (yy + sr * .2) * (yy + sr * .2) < sr * sr * .05 || (xx + sr * .35) * (xx + sr * .35) + (yy - sr * .35) * (yy - sr * .35) < sr * sr * .03)) { base[py * cols + px] = pack(mix(pal.sun, pal.skyMid, .25)); continue; } // craters
      if (d < sr) base[py * cols + px] = pack(d < sr * .55 && !dark ? pal.sunHi : pal.sun);
      else if (!dark && d < sr * 1.9 && dith(px, py) < .35 * (1 - (d - sr) / (sr * .9))) base[py * cols + px] = pack(mix(unpack(base[py * cols + px]), pal.sun, .45));
    }
    // Three mountain layers, far to near. Ridged noise for peaks; an envelope keeps
    // the middle low so the sun and the heading sit in open sky.
    var layers = [[pal.far, .18, .85, 3, .5], [pal.mid, .1, .7, 4, .25], [pal.near, .04, .5, 5, 0]];
    layers.forEach(function (L, li) {
      var n = noise1(cols, L[3]);
      for (var x = 0; x < cols; x++) {
        var u = x / cols, edge = Math.abs(u - .5 + (li - 1) * .08) * 2;
        var env = .1 + .9 * Math.pow(edge, 1.3);
        var ridge = 1 - Math.abs(n[x] * 2 - 1);
        var hgt = skyH * (L[1] + L[2] * (.35 + .65 * ridge) * env);
        var top = Math.round(horizon - hgt);
        for (var y = Math.max(0, top); y < horizon; y++) {
          var shade = (y - top) / Math.max(1, horizon - top);
          var c = mix(L[0], pal.skyLow, L[4] * (1 - shade) * .6);
          if (y <= top + 1 && dith(x, y) > .55) continue;
          if (li < 2 && shade > .4 && dith(x, y) < .12) c = mix(c, layers[li + 1][0], .5);
          base[y * cols + x] = pack(c);
        }
      }
    });
    // Pine clusters along the shore, with gaps between them.
    var x = 0;
    while (x < cols) {
      var cluster = 2 + (rnd() * 6 | 0);
      for (var k2 = 0; k2 < cluster && x < cols; k2++) {
        var th = 3 + (rnd() * Math.max(3, rows * .035) | 0), col = rnd() < .45 ? pal.treeHi : pal.tree;
        for (var ty = 0; ty < th; ty++) {
          var w = Math.floor(((ty + 1) / th) * 2.2);
          for (var dx = -w; dx <= w; dx++) { var X = x + dx, Y = horizon - th + ty; if (X >= 0 && X < cols && Y >= 0) base[Y * cols + X] = pack(col); }
        }
        x += 2 + (rnd() * 3 | 0);
      }
      x += 4 + (rnd() * 14 | 0);
    }
    for (var gx = 0; gx < cols; gx++) { base[(horizon - 1) * cols + gx] = pack(pal.tree); }
    // Moving things.
    stars = []; if (dark) for (var s = 0; s < cols * horizon / 140; s++) stars.push([rnd() * cols | 0, rnd() * horizon * .7 | 0, rnd() * 6.28]);
    clouds = []; for (var c2 = 0; c2 < 5; c2++) clouds.push({ x: rnd() * cols, y: 4 + rnd() * horizon * .35, w: 8 + rnd() * 18 | 0, v: .6 + rnd() * 1.2 });
    birds = []; for (var b = 0; b < 3; b++) birds.push({ x: rnd() * cols, y: 6 + rnd() * horizon * .4, v: 4 + rnd() * 3, ph: rnd() * 6 });
    if (!lanterns.length) for (var l = 0; l < 12; l++) lanterns.push(newLantern(rnd() * cols, horizon * (.15 + rnd() * .8)));
  }

  function newLantern(x, y) { return { x: x, y: y, vx: 0, sway: Math.random() * 6.28, v: .9 + Math.random() * 1.1, big: Math.random() < .3, life: 1 }; }

  function put(x, y, c, a) {
    x |= 0; y |= 0; if (x < 0 || y < 0 || x >= cols || y >= horizon) return;
    var i = y * cols + x; buf[i] = a == null || a >= 1 ? pack(c) : pack(mix(unpack(buf[i]), c, a));
  }

  function frame(dt) {
    t += dt;
    buf.set(base);
    // Stars twinkle.
    for (var s = 0; s < stars.length; s++) { var st = stars[s], a = .35 + .65 * Math.max(0, Math.sin(t * 1.3 + st[2])); put(st[0], st[1], [255, 248, 225], a); }
    // Clouds drift.
    clouds.forEach(function (c) {
      c.x += c.v * dt; if (c.x - c.w > cols) c.x = -c.w * 2;
      for (var i = 0; i < c.w; i++) { put(c.x + i, c.y, pal.cloud, .75); if (i > 2 && i < c.w - 3) put(c.x + i, c.y - 1, pal.cloud, .55); }
    });
    // Birds flap across.
    birds.forEach(function (b) {
      b.x += b.v * dt; if (b.x > cols + 4) { b.x = -6; b.y = 6 + Math.random() * horizon * .4; }
      var up = Math.sin(t * 9 + b.ph) > 0;
      put(b.x, b.y, pal.bird); put(b.x - 1, b.y - (up ? 1 : 0), pal.bird); put(b.x + 1, b.y - (up ? 1 : 0), pal.bird);
      put(b.x - 2, b.y - (up ? 2 : 0), pal.bird, .7); put(b.x + 2, b.y - (up ? 2 : 0), pal.bird, .7);
    });
    // Lanterns rise, sway, and lean away from the pointer.
    for (var i = lanterns.length - 1; i >= 0; i--) {
      var L = lanterns[i];
      var dx = L.x - pointer.x, dy = L.y - pointer.y, d2 = dx * dx + dy * dy;
      if (d2 < 400) L.vx += (dx / Math.sqrt(d2 + .01)) * 9 * dt;
      L.vx *= .96; L.x += (L.vx + Math.sin(t * .8 + L.sway) * .5) * dt * 3; L.y -= L.v * dt;
      if (L.y < horizon * .35) L.life -= dt * .18;
      if (L.life <= 0 || L.y < -4) { if (lanterns.length > 12) lanterns.splice(i, 1); else lanterns[i] = newLantern(Math.random() * cols, horizon - 2 - Math.random() * 6); continue; }
      var lc = pal.lantern, w = L.big ? 2 : 1, h = L.big ? 4 : 3, x0 = Math.round(L.x), y0 = Math.round(L.y), al = Math.min(1, L.life * 1.4);
      for (var gy = -2; gy <= h + 1; gy++) for (var gx = -2; gx <= w + 1; gx++) {
        var ox = gx < 0 ? -gx : (gx >= w ? gx - w + 1 : 0), oy = gy < 0 ? -gy : (gy >= h ? gy - h + 1 : 0), dd = ox + oy;
        if (dd === 0 || dd > 2) continue;
        put(x0 + gx, y0 + gy, lc[2], (dd === 1 ? .22 : .08) * al);
      }
      for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) put(x0 + xx, y0 + yy, yy === 0 ? lc[0] : (yy === h - 1 ? lc[2] : lc[1]), al);
    }
    // Lake: mirror the sky with a shimmer and pointer ripples, fading into the ground colour.
    var depth = rows - horizon;
    for (var y = horizon; y < rows; y++) {
      var k = (y - horizon) / depth, src = horizon - 1 - Math.round((y - horizon) * 1.1);
      var amp = 1 + k * 3, base_off = Math.sin(t * 1.6 + y * .7) * amp * (reduce ? 0 : 1);
      for (var x = 0; x < cols; x++) {
        var off = base_off;
        for (var r = 0; r < ripples.length; r++) {
          var R = ripples[r], rx = x - R.x, ry = (y - R.y) * 2.4, dist = Math.sqrt(rx * rx + ry * ry), ring = dist - R.age * 16;
          if (ring > -3 && ring < 3) off += Math.cos(ring) * 2.2 * (1 - R.age / 2.2);
        }
        var sx = Math.min(cols - 1, Math.max(0, Math.round(x + off)));
        var c = src >= 0 ? unpack(buf[src * cols + sx]) : pal.lake;
        var fade = Math.min(1, .38 + k * .9 + (dith(x, y) - .5) * .18);
        buf[y * cols + x] = pack(k > .82 ? mix(mix(c, pal.lake, fade), pal.ground, (k - .82) / .18) : mix(c, pal.lake, fade));
      }
    }
    for (var q = ripples.length - 1; q >= 0; q--) { ripples[q].age += dt; if (ripples[q].age > 2.2) ripples.splice(q, 1); }
    ctx.putImageData(img, 0, 0);
  }

  function loop(now) {
    var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    frame(dt);
    if (visible && !reduce) raf = requestAnimationFrame(loop);
  }
  var start = function () { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(loop); } };
  var stop = function () { cancelAnimationFrame(raf); raf = 0; };

  build(); frame(0);
  if (reduce) { for (var w = 0; w < 30; w++) frame(.05); }

  var cell = function (e) { var r = host.getBoundingClientRect(); return { x: (e.clientX - r.left) / P, y: (e.clientY - r.top) / P }; };
  var lastRipple = 0;
  host.addEventListener("pointermove", function (e) {
    var c = cell(e); pointer.x = c.x; pointer.y = c.y;
    if (c.y > horizon && performance.now() - lastRipple > 160) { ripples.push({ x: c.x, y: c.y, age: 0 }); lastRipple = performance.now(); if (ripples.length > 8) ripples.shift(); }
  });
  host.addEventListener("pointerleave", function () { pointer.x = pointer.y = -999; });
  host.addEventListener("click", function (e) {
    if (e.target.closest("a, button")) return;
    var c = cell(e);
    if (c.y < horizon) { lanterns.push(newLantern(c.x, c.y)); if (lanterns.length > 28) lanterns.shift(); }
    else ripples.push({ x: c.x, y: c.y, age: 0 });
    if (reduce) frame(0);
  });

  var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { build(); frame(0); }, 150); });
  var rebuildTheme = function () { setTimeout(function () { build(); frame(0); }, 40); };
  var mq = window.matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener && mq.addEventListener("change", rebuildTheme);
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".theme-btn")) rebuildTheme(); });

  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(host);
  else { visible = true; start(); }

  // Copy-email button.
  var copy = host.querySelector("[data-copy]");
  if (copy) copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Copied ✓"; copy.classList.add("is-done"); setTimeout(function () { copy.textContent = "Copy"; copy.classList.remove("is-done"); }, 1800); };
    var fail = function () { copy.textContent = "Press ⌘/Ctrl+C"; var a = copy.previousElementSibling; if (a) { var r = document.createRange(); r.selectNodeContents(a); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(copy.getAttribute("data-copy")).then(done, fail); else fail();
  });
})();

/* Quote showcase: words fill in with scroll; accents light up as they are reached. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-quote]").forEach(function (sec) {
    var words = Array.prototype.slice.call(sec.querySelectorAll(".qw"));
    var accents = sec.querySelectorAll(".qa");
    if (reduce || !words.length) { accents.forEach(function (a) { a.classList.add("is-lit"); }); return; }
    sec.setAttribute("data-quote-ready", "");
    var text = sec.querySelector(".qs-text"), ticking = false;
    var update = function () {
      ticking = false;
      var r = text.getBoundingClientRect(), vh = window.innerHeight;
      // 0 when the quote's top enters the lower tenth of the viewport; 1 by the time it sits mid-screen.
      var p = (vh * .9 - r.top) / Math.max(1, r.height + vh * .1);
      p = Math.max(0, Math.min(1, p));
      var n = Math.round(p * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("is-on", i < n);
      accents.forEach(function (a) {
        var ws = a.querySelectorAll(".qw"), lastW = ws[ws.length - 1];
        if (lastW && lastW.classList.contains("is-on")) a.classList.add("is-lit");
      });
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  });
})();
