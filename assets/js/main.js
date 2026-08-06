/* =========================================================================
   Agência360 — JavaScript único, sem bibliotecas.
   Tudo é opcional: se este ficheiro não carregar, o site continua legível
   e navegável. Os acordeões abrem, os contadores mostram o valor final e
   o formulário continua a submeter.
   ========================================================================= */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Menu móvel ------------------------------------------------------ */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      nav.setAttribute("data-open", String(!open));
      document.body.style.overflow = !open ? "hidden" : "";
    });

    // Fechar ao navegar para uma âncora da mesma página
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && window.innerWidth <= 880) {
        var href = e.target.closest("a").getAttribute("href") || "";
        if (href.charAt(0) === "#") {
          burger.setAttribute("aria-expanded", "false");
          nav.setAttribute("data-open", "false");
          document.body.style.overflow = "";
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.getAttribute("data-open") === "true") {
        burger.setAttribute("aria-expanded", "false");
        nav.setAttribute("data-open", "false");
        document.body.style.overflow = "";
        burger.focus();
      }
    });
  }

  /* --- Submenu de Serviços em ecrã estreito ---------------------------- */
  // Em rato o submenu abre por :hover (CSS). Em toque não há hover, por isso
  // o primeiro toque no pai abre em vez de navegar.
  Array.prototype.forEach.call(
    document.querySelectorAll(".nav__parent > a"),
    function (link) {
      link.addEventListener("click", function (e) {
        if (window.innerWidth > 880) return;
        var parent = link.parentElement;
        if (parent.getAttribute("data-open") !== "true") {
          e.preventDefault();
          parent.setAttribute("data-open", "true");
        }
      });
    },
  );

  /* --- FAQ ------------------------------------------------------------- */
  Array.prototype.forEach.call(
    document.querySelectorAll(".faq__q"),
    function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq__item");
        var open = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", String(!open));
        btn.setAttribute("aria-expanded", String(!open));
      });
    },
  );

  /* --- Contadores ------------------------------------------------------
     No site original em WordPress estes números ficavam presos em 0 — o
     contador nunca disparava. Aqui o valor final vive no atributo
     `data-count` e é escrito de imediato se não houver IntersectionObserver
     ou se o visitante pedir menos movimento.                              */
  function animarContador(el) {
    var alvo = parseFloat(el.getAttribute("data-count"));
    var sufixo = el.getAttribute("data-suffix") || "";
    var casas = (el.getAttribute("data-count").split(".")[1] || "").length;

    if (reduced || !window.requestAnimationFrame) {
      el.textContent = alvo.toFixed(casas) + sufixo;
      return;
    }

    var duracao = 1600;
    var inicio = null;

    function passo(ts) {
      if (inicio === null) inicio = ts;
      var p = Math.min((ts - inicio) / duracao, 1);
      // easing out-expo: arranca depressa e assenta devagar
      var e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = (alvo * e).toFixed(casas) + sufixo;
      if (p < 1) requestAnimationFrame(passo);
    }

    requestAnimationFrame(passo);
  }

  var contadores = document.querySelectorAll("[data-count]");

  if (contadores.length) {
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(contadores, animarContador);
    } else {
      var obsNum = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
              animarContador(entrada.target);
              obsNum.unobserve(entrada.target);
            }
          });
        },
        { threshold: 0.4 },
      );
      Array.prototype.forEach.call(contadores, function (el) {
        obsNum.observe(el);
      });
    }
  }

  /* --- Revelação ao scroll --------------------------------------------- */
  var reveals = document.querySelectorAll(".reveal");

  if (reveals.length) {
    if (reduced || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(reveals, function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var obsRev = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
              entrada.target.classList.add("is-visible");
              obsRev.unobserve(entrada.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      Array.prototype.forEach.call(reveals, function (el) {
        obsRev.observe(el);
      });
    }
  }

  /* --- Formulário -> WhatsApp ------------------------------------------
     Site estático, sem backend. Ao submeter compomos a mensagem e abrimos
     o WhatsApp da agência. Nenhum pedido se perde por não haver servidor.
     Para receber por e-mail, ligar a Formspree/Netlify Forms — ver README. */
  var form = document.getElementById("form-contacto");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var linhas = [
        "*Novo pedido pelo website*",
        "",
        "Nome: " + (d.get("nome") || "—"),
        "Empresa: " + (d.get("empresa") || "—"),
        "E-mail: " + (d.get("email") || "—"),
        "Telefone: " + (d.get("telefone") || "—"),
        "Serviço: " + (d.get("servico") || "—"),
        "",
        d.get("mensagem") || "",
      ];
      var numero = form.getAttribute("data-wa") || "258866610649";
      window.open(
        "https://api.whatsapp.com/send?phone=" +
          numero +
          "&text=" +
          encodeURIComponent(linhas.join("\n")),
        "_blank",
        "noopener",
      );
      var nota = document.getElementById("form-nota");
      if (nota) {
        nota.textContent =
          "Abrimos o WhatsApp com o seu pedido já escrito. Basta enviar.";
      }
    });
  }

  /* --- Ano do rodapé ---------------------------------------------------
     O original mostrava «© 2022» em todas as páginas. Aqui é sempre o ano
     corrente, sem ninguém ter de se lembrar.                              */
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-ano]"),
    function (el) {
      el.textContent = String(new Date().getFullYear());
    },
  );
})();
