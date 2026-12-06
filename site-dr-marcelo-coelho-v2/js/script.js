/**
 * Dr. Marcelo Coelho Advocacia - Lógica da Landing Page
 * Gerencia links rastreados do WhatsApp, renderização dinâmica dos serviços,
 * avaliações 5 estrelas e interações de navegação.
 */

const CONFIG = {
  whatsappNumero: "5511987044404",
  mensagemPadrao: "Olá, vim pelo anúncio de advocacia trabalhista Google e gostaria de mais informações."
};

// Dados dos 4 serviços trabalhistas em destaque
const SERVICOS_TRABALHISTAS = [
  {
    titulo: "Verbas Trabalhistas",
    descricao: "Receba todos os valores devidos na sua rescisão, como saldo de salário, aviso prévio, férias, 13º salário, horas extras e multa de 40% do FGTS.",
    icone: `<svg class="icon-xl" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>`
  },
  {
    titulo: "Reconhecimento de Vínculo",
    descricao: "Trabalhou sem registro ou como PJ cumprindo horários e ordens? Garantimos a anotação na sua carteira de trabalho e todos os direitos retroativos.",
    icone: `<svg class="icon-xl" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>`
  },
  {
    titulo: "Rescisão Indireta",
    descricao: "Saia da empresa sem perder seus direitos quando o empregador descumpre a lei (atraso de salário, falta de FGTS, assédio ou acúmulo de função).",
    icone: `<svg class="icon-xl" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>`
  },
  {
    titulo: "Reversão de Justa Causa",
    descricao: "Foi demitido por justa causa de forma injusta ou sem provas? Reverta a penalidade na Justiça e recupere o saque do FGTS, multa de 40% e seguro-desemprego.",
    icone: `<svg class="icon-xl" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>`
  }
];

// Depoimentos 5 estrelas do Google
const DEPOIMENTOS_GOOGLE = [
  {
    inicial: "C",
    nome: "Cliente Google",
    corAvatar: "#0F1742",
    texto: "Só temos a agradecer pelo ótimo serviço prestado."
  },
  {
    inicial: "F",
    nome: "Cliente Google",
    corAvatar: "#2563EB",
    texto: "Advogado competente, dedicado e muito comprometido com seus clientes."
  },
  {
    inicial: "M",
    nome: "Cliente Google",
    corAvatar: "#047857",
    texto: "Conseguiu concluir todas minhas necessidades com precisão."
  },
  {
    inicial: "P",
    nome: "Priscila Micelichi",
    corAvatar: "#D97706",
    texto: "Atendimento excelente, muito atencioso e esclareceu todas as minhas dúvidas sobre os meus direitos trabalhistas."
  }
];

const WHATSAPP_SVG = `<svg class="icon-md" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 20.2c-.151.512.327.988.838.834l3.11-.933A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
</svg>`;

const WHATSAPP_SVG_LG = `<svg class="icon-xl" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 20.2c-.151.512.327.988.838.834l3.11-.933A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
</svg>`;

function gerarLinkWhatsApp() {
  const textoCodificado = encodeURIComponent(CONFIG.mensagemPadrao);
  return `https://wa.me/${CONFIG.whatsappNumero}?text=${textoCodificado}`;
}

function renderizarServicos() {
  const container = document.getElementById("servicos-grid");
  if (!container) return;

  container.innerHTML = SERVICOS_TRABALHISTAS.map(servico => `
    <article class="service-card">
      <div>
        <div class="service-icon-box">
          ${servico.icone}
        </div>
        <h3 class="service-title">${servico.titulo}</h3>
        <p class="service-desc">${servico.descricao}</p>
      </div>
      <a href="#" class="btn-whatsapp btn-card js-whatsapp-link" data-origem="Card ${servico.titulo}">
        ${WHATSAPP_SVG}
        <span>Entre em Contato</span>
      </a>
    </article>
  `).join("");
}

function renderizarDepoimentos() {
  const container = document.getElementById("depoimentos-grid");
  if (!container) return;

  container.innerHTML = DEPOIMENTOS_GOOGLE.map(dep => `
    <article class="review-card">
      <div class="review-top">
        <div class="review-author">
          <div class="review-avatar" style="background-color: ${dep.corAvatar};">
            ${dep.inicial}
          </div>
          <div>
            <p class="author-name">${dep.nome}</p>
            <p class="author-tag">Avaliação 5 estrelas</p>
          </div>
        </div>
        <span class="stars">★★★★★</span>
      </div>
      <p class="review-text">"${dep.texto}"</p>
    </article>
  `).join("");
}

function configurarLinksWhatsApp() {
  const urlWhatsApp = gerarLinkWhatsApp();

  document.querySelectorAll(".js-whatsapp-icon").forEach(el => {
    el.innerHTML = WHATSAPP_SVG;
  });

  document.querySelectorAll(".js-whatsapp-icon-lg").forEach(el => {
    el.innerHTML = WHATSAPP_SVG_LG;
  });

  document.querySelectorAll(".js-whatsapp-link").forEach(link => {
    link.setAttribute("href", urlWhatsApp);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");

    link.addEventListener("click", () => {
      const origem = link.getAttribute("data-origem") || "Botão";
      if (typeof gtag === "function") {
        gtag("event", "clique_whatsapp", {
          event_category: "Contato",
          event_label: origem
        });
      }
    });
  });
}

function configurarVoltarAoTopo() {
  const btnTopo = document.getElementById("btn-voltar-topo");
  if (!btnTopo) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btnTopo.classList.add("visible");
    } else {
      btnTopo.classList.remove("visible");
    }
  });

  btnTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarServicos();
  renderizarDepoimentos();
  configurarLinksWhatsApp();
  configurarVoltarAoTopo();

  const anoEl = document.getElementById("ano-atual");
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }
});
