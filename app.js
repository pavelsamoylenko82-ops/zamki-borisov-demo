(function () {
  var S = window.SITE;
  if (!S) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* контакты из config.js */
  $$("[data-tel]").forEach(function (a) {
    a.setAttribute("href", "tel:" + S.phoneRaw);
  });
  $$("[data-phone]").forEach(function (el) { el.textContent = S.phonePretty; });
  $$("[data-schedule]").forEach(function (el) { el.textContent = S.schedule; });
  $$("[data-hours]").forEach(function (el) { el.textContent = S.hours; });
  $$("[data-ymaps]").forEach(function (a) { a.setAttribute("href", S.yandexMaps); });

  var taskValue = $("#taskValue");
  var fTask = $("#fTask");

  $$("[data-tg]").forEach(function (a) {
    a.setAttribute("href", S.telegram);
  });
  $$("[data-viber]").forEach(function (a) {
    a.setAttribute("href", S.viber);
  });
  $$("[data-msg]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      window.open(S.telegram, "_blank", "noopener");
    });
  });

  /* 4. услуги */
  var svcGrid = $("#servicesGrid");
  if (svcGrid) {
    S.services.forEach(function (s) {
      var card = document.createElement("article");
      card.className = "svc reveal";

      var media = document.createElement("div");
      media.className = "svc__media";
      var pic = document.createElement("picture");
      var src = document.createElement("source");
      src.type = "image/webp";
      src.setAttribute(
        "srcset",
        "assets/" + s.photo + "-400.webp 400w, assets/" + s.photo + "-800.webp 800w, assets/" + s.photo + "-1600.webp 1600w"
      );
      src.setAttribute("sizes", "(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 350px");
      var img = document.createElement("img");
      img.src = "assets/" + s.photo + ".jpg";
      img.width = 1400;
      img.height = 933;
      img.alt = s.title + " в Борисове";
      img.loading = "lazy";
      pic.appendChild(src);
      pic.appendChild(img);
      media.appendChild(pic);

      var body = document.createElement("div");
      body.className = "svc__body";
      var h = document.createElement("h3");
      h.className = "svc__t";
      h.textContent = s.title;
      var p = document.createElement("p");
      p.className = "svc__p";
      p.textContent = s.text;
      var link = document.createElement("a");
      link.className = "svc__btn";
      link.href = "#situation";
      link.textContent = "Узнать стоимость";
      link.addEventListener("click", function () {
        selectTask(s.title);
      });
      body.appendChild(h);
      body.appendChild(p);
      body.appendChild(link);

      card.appendChild(media);
      card.appendChild(body);
      svcGrid.appendChild(card);
    });
  }

  /* 5. ситуации */
  var chipsGrid = $("#chipsGrid");
  var chips = [];

  function selectTask(label) {
    fTask.value = label;
    if (taskValue) taskValue.textContent = label;
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", c.textContent === label ? "true" : "false");
    });
    var tg = $("[data-tg]");
    var vb = $("[data-viber]");
    if (tg) tg.setAttribute("href", S.telegram);
    if (vb) vb.setAttribute("href", S.viber);
    var status = $("#leadStatus");
    if (status) status.textContent = "";
  }

  if (chipsGrid) {
    S.situations.forEach(function (label) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("aria-pressed", "false");
      b.textContent = label;
      b.addEventListener("click", function () { selectTask(label); });
      chipsGrid.appendChild(b);
      chips.push(b);
    });
  }

  /* 6. шаги */
  var stepsGrid = $("#stepsGrid");
  if (stepsGrid) {
    S.steps.forEach(function (st, i) {
      var d = document.createElement("div");
      d.className = "step reveal";
      var n = document.createElement("span");
      n.className = "step__n";
      n.textContent = String(i + 1);
      var t = document.createElement("h3");
      t.className = "step__t";
      t.textContent = st.title;
      var p = document.createElement("p");
      p.className = "step__p";
      p.textContent = st.text;
      d.appendChild(n);
      d.appendChild(t);
      d.appendChild(p);
      stepsGrid.appendChild(d);
    });
  }

  /* 7. отзывы */
  var revGrid = $("#reviewsGrid");
  if (revGrid) {
    S.reviews.forEach(function (r) {
      var d = document.createElement("article");
      d.className = "rev reveal";
      var stars = document.createElement("div");
      stars.className = "rev__stars";
      stars.textContent = "*****";
      stars.setAttribute("aria-label", "Оценка 5 из 5");
      var p = document.createElement("p");
      p.className = "rev__text";
      p.textContent = "\u00AB" + r.text + "\u00BB";
      var meta = document.createElement("div");
      meta.className = "rev__meta";
      var nm = document.createElement("span");
      nm.className = "rev__name";
      nm.textContent = r.name + ", " + r.year;
      var src = document.createElement("span");
      src.className = "rev__src";
      src.textContent = r.source;
      meta.appendChild(nm);
      meta.appendChild(src);
      d.appendChild(stars);
      d.appendChild(p);
      d.appendChild(meta);
      revGrid.appendChild(d);
    });
  }

  /* форма */
  var form = $("#leadForm");
  var status = $("#leadStatus");
  var submitBtn = $("#submitBtn");
  var phone = $("#fPhone");

  if (phone) {
    phone.addEventListener("input", function () {
      var d = phone.value.replace(/\D/g, "");
      if (d.indexOf("375") === 0) d = d.slice(3);
      d = d.slice(0, 9);
      var out = "+375";
      if (d.length > 0) out += " (" + d.slice(0, 2);
      if (d.length >= 2) out += ")";
      if (d.length > 2) out += " " + d.slice(2, 5);
      if (d.length > 5) out += "-" + d.slice(5, 7);
      if (d.length > 7) out += "-" + d.slice(7, 9);
      phone.value = out;
    });
  }

  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = $("#fName").value.trim();
      var digits = phone.value.replace(/\D/g, "");
      if (name.length < 2) {
        status.className = "lead__status is-err";
        status.textContent = "Напишите имя, чтобы знать, как к вам обращаться.";
        return;
      }
      if (digits.length < 12) {
        status.className = "lead__status is-err";
        status.textContent = "Проверьте номер телефона: нужен формат +375 (29) 000-00-00.";
        return;
      }
      status.className = "lead__status is-ok";
      status.textContent = "Заявка готова. Открываю Telegram и Viber: отправьте сообщение мастеру, и я перезвоню.";
      submitBtn.disabled = true;
      var txt = "Заявка: " + (fTask.value || "уточнить задачу") + ". Имя: " + name + ". Телефон: " + phone.value;
      window.open(S.telegramShare + encodeURIComponent(txt) + "&text=" + encodeURIComponent(txt), "_blank", "noopener");
      setTimeout(function () { submitBtn.disabled = false; }, 1500);
    });
  }

  /* появление секций */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = $$(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
