/* =========================================================================
   Agência360 — JavaScript único, sem bibliotecas.
   Tudo é opcional: se este ficheiro não carregar, o site continua legível
   e navegável. Os acordeões abrem (são <details> nativos), os contadores
   mostram o valor final e o formulário continua a submeter.
   ========================================================================= */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var todos = function (sel, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), fn);
  };

  /* --- Gaveta de navegação em ecrã estreito ---------------------------- */
  var burger = document.querySelector(".burger");
  var drawer = document.getElementById("drawer");
  var overlay = document.querySelector(".overlay");
  var fechar = document.querySelector(".drawer__close");

  function menu(abrir) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", abrir);
    if (overlay) overlay.classList.toggle("is-open", abrir);
    if (burger) burger.setAttribute("aria-expanded", String(abrir));
    document.body.style.overflow = abrir ? "hidden" : "";
    if (abrir) {
      var primeiro = drawer.querySelector("a, button");
      if (primeiro) primeiro.focus();
    } else if (burger) {
      burger.focus();
    }
  }

  if (burger) burger.addEventListener("click", function () { menu(true); });
  if (overlay) overlay.addEventListener("click", function () { menu(false); });
  if (fechar) fechar.addEventListener("click", function () { menu(false); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      menu(false);
    }
  });

  // Um toque num link da gaveta fecha-a — no telemóvel a navegação é
  // instantânea entre páginas da mesma origem e a gaveta ficaria por cima.
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu(false);
    });
  }

  /* --- Cabeçalho e botão de voltar ao topo ----------------------------- */
  var header = document.querySelector(".header");
  var aoTopo = document.querySelector(".to-top");

  function aoRolar() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-stuck", y > 8);
    if (aoTopo) aoTopo.classList.toggle("is-visible", y > 600);
  }

  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  if (aoTopo) {
    aoTopo.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* --- Contadores ------------------------------------------------------
     No site original em WordPress estes números ficavam presos em 0 — o
     contador nunca disparava. Aqui o valor final vive no atributo
     `data-count` e é escrito de imediato se não houver IntersectionObserver
     ou se o visitante pedir menos movimento.                              */
  function animarContador(el) {
    var bruto = el.getAttribute("data-count");
    var alvo = parseFloat(bruto);
    var sufixo = el.getAttribute("data-suffix") || "";
    var casas = (bruto.split(".")[1] || "").length;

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
     Para receber por e-mail, ligar a Formspree/Netlify Forms — ver README.

     As duas únicas frases de interface deste ficheiro escolhem-se pelo
     `lang` do <html>, que o gerador escreve por página. Um dicionário
     pequeno evita ter de servir um main.js por idioma.                    */
  var LINGUA = (document.documentElement.lang || "pt").slice(0, 2);

  var FRASES = {
    pt: {
      titulo: "*Novo pedido pelo website*",
      nome: "Nome",
      empresa: "Empresa",
      email: "E-mail",
      telefone: "Telefone",
      servico: "Serviço",
      enviado: "Abrimos o WhatsApp com o seu pedido já escrito. Basta enviar.",
    },
    en: {
      titulo: "*New enquiry from the website*",
      nome: "Name",
      empresa: "Company",
      email: "E-mail",
      telefone: "Phone",
      servico: "Service",
      enviado: "We opened WhatsApp with your enquiry already written. Just send it.",
    },
  };

  var L = FRASES[LINGUA] || FRASES.pt;

  var form = document.getElementById("form-contacto");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var d = new FormData(form);
      var linhas = [
        L.titulo,
        "",
        L.nome + ": " + (d.get("nome") || "—"),
        L.empresa + ": " + (d.get("empresa") || "—"),
        L.email + ": " + (d.get("email") || "—"),
        L.telefone + ": " + (d.get("telefone") || "—"),
        L.servico + ": " + (d.get("servico") || "—"),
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
        nota.textContent = L.enviado;
      }
    });
  }

  /* --- Ano do rodapé ---------------------------------------------------
     O original mostrava «© 2022» em todas as páginas. Aqui é sempre o ano
     corrente, sem ninguém ter de se lembrar.                              */
  todos("[data-ano]", function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
