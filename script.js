(function () {
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal on scroll, and start count-ups and in-card animations when a block comes into view
  var seen = new IntersectionObserver(function (items) {
    items.forEach(function (it) {
      if (!it.isIntersecting) return;
      it.target.classList.add("in");
      it.target.querySelectorAll("[data-count]").forEach(count);
      seen.unobserve(it.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".rv").forEach(function (el) { seen.observe(el); });

  function count(el) {
    var to = +el.dataset.count;
    if (still || to < 2) { el.textContent = to; return; }
    var t0 = performance.now();
    (function step(t) {
      var p = Math.min((t - t0) / 900, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  // Heatmap: 14 weeks, a fixed pattern so it looks the same on every visit
  var heat = document.getElementById("heat");
  if (heat) {
    var seed = 7;
    for (var i = 0; i < 98; i++) {
      seed = (seed * 9301 + 49297) % 233280;
      var r = seed / 233280, c = document.createElement("i");
      var level = r > 0.82 ? 3 : r > 0.6 ? 2 : r > 0.4 ? 1 : 0;
      if (level) c.className = "l" + level;
      if (i === 97) c.className = "today l3";
      c.style.setProperty("--d", i % 14 + Math.floor(i / 14));
      heat.appendChild(c);
    }
  }

  // Ticker of machines, doubled so the loop has no gap
  var names = ["Leg press", "Chest press", "Lat pulldown", "Shoulder press", "Seated row", "Leg curl", "Leg extension", "Cable fly", "Calf raise", "Hack squat"];
  var ticker = document.getElementById("ticker");
  if (ticker) {
    var html = names.map(function (n) { return "<span>" + n + "</span>"; }).join("");
    ticker.innerHTML = html + html;
  }

  // Hero machine: the pin walks up the stack and the plates above it lift
  var machine = document.getElementById("machine");
  if (machine) {
    var kg = document.getElementById("kg"), pin = document.getElementById("pin");
    var picks = [5, 6, 7, 8, 9], n = 0;
    var setPin = function (p) {
      pin.style.transform = "translateY(" + p * 44 + "px)";
      kg.textContent = p * 12.5 + " KG";
      for (var i = 1; i <= 9; i++) document.getElementById("pl" + i).classList.toggle("on", i <= p);
    };
    setPin(picks[0]);
    if (!still) {
      setInterval(function () {
        n = (n + 1) % picks.length;
        setPin(picks[n]);
        var pop = document.createElement("div");
        pop.className = "pop";
        pop.textContent = n === 0 ? "New week" : "+12.5 kg";
        pop.style.top = 8 + picks[n] * 7.1 + "%";
        machine.appendChild(pop);
        setTimeout(function () { pop.remove(); }, 1700);
      }, 2800);
    }
  }
})();
