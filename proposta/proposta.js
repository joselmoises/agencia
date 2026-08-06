/* =========================================================================
   Maqueta da proposta — comportamento.
   Tudo é opcional: sem JavaScript o site continua legível e navegável, os
   contadores mostram o valor final e o tema segue a preferência do sistema.
   ========================================================================= */
(function () {
  "use strict";

  var reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Tema ------------------------------------------------------------
     O atributo já foi escrito no <html> pelo script inline do <head>, antes
     de a página pintar, para não haver um flash branco a entrar no escuro.
     Aqui só se trata do botão.                                             */
  var raiz = document.documentElement;
  var btnTema = document.querySelector("[data-tema-btn]");

  function aplicar(tema) {
    raiz.setAttribute("data-tema", tema);
    try {
      localStorage.setItem("a360-tema", tema);
    } catch (e) {
      /* modo privado: fica só nesta sessão */
    }
    if (btnTema) {
      btnTema.setAttribute("aria-pressed", String(tema === "escuro"));
      btnTema.setAttribute(
        "aria-label",
        tema === "escuro" ? "Mudar para tema claro" : "Mudar para tema escuro",
      );
    }
  }

  if (btnTema) {
    // Estado inicial do botão, seja o tema vindo do localStorage ou do sistema
    var actual =
      raiz.getAttribute("data-tema") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");
    aplicar(actual);

    btnTema.addEventListener("click", function () {
      aplicar(raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro");
    });
  }

  /* --- Menu em ecrã estreito ------------------------------------------- */
  var burger = document.querySelector("[data-menu-btn]");
  var menu = document.getElementById("menu");

  if (burger && menu) {
    burger.addEventListener("click", function () {
      var aberto = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!aberto));
      menu.setAttribute("data-aberto", String(!aberto));
      document.body.style.overflow = !aberto ? "hidden" : "";
    });

    menu.addEventListener("click", function (e) {
      if (!e.target.closest("a")) return;
      burger.setAttribute("aria-expanded", "false");
      menu.setAttribute("data-aberto", "false");
      document.body.style.overflow = "";
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (menu.getAttribute("data-aberto") !== "true") return;
      burger.setAttribute("aria-expanded", "false");
      menu.setAttribute("data-aberto", "false");
      document.body.style.overflow = "";
      burger.focus();
    });
  }

  /* --- Acordeões (FAQ) -------------------------------------------------- */
  Array.prototype.forEach.call(
    document.querySelectorAll(".faq__q"),
    function (b) {
      b.addEventListener("click", function () {
        var item = b.closest(".faq__i");
        var aberto = item.getAttribute("data-aberto") === "true";
        item.setAttribute("data-aberto", String(!aberto));
        b.setAttribute("aria-expanded", String(!aberto));
      });
    },
  );

  /* --- Contadores -------------------------------------------------------
     Valores reais do site original, dos atributos data-to-value do
     Elementor: 99%, 700, 120+ e 4.9.                                       */
  function contar(el) {
    var alvo = parseFloat(el.dataset.n);
    var suf = el.dataset.s || "";
    var casas = (el.dataset.n.split(".")[1] || "").length;

    if (reduzido || !window.requestAnimationFrame) {
      el.textContent = alvo.toFixed(casas) + suf;
      return;
    }

    var t0 = null;
    requestAnimationFrame(function passo(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / 1500, 1);
      var e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = (alvo * e).toFixed(casas) + suf;
      if (p < 1) requestAnimationFrame(passo);
    });
  }

  /* --- Revelação e contadores, ao entrar no ecrã ------------------------ */
  var alvos = document.querySelectorAll("[data-n], .rev");

  if (!("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(alvos, function (el) {
      if (el.dataset.n) contar(el);
      else el.classList.add("on");
    });
  } else {
    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          if (e.target.dataset.n) contar(e.target);
          else e.target.classList.add("on");
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.18 },
    );
    Array.prototype.forEach.call(alvos, function (el) {
      obs.observe(el);
    });
  }

  /* --- Ano do rodapé ---------------------------------------------------- */
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-ano]"),
    function (el) {
      el.textContent = String(new Date().getFullYear());
    },
  );
})();
