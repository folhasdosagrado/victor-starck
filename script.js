/* =========================================
   POSTS DO DIÁRIO (Copie um bloco para adicionar novos)
   ========================================= */
const posts = [
  {
    id: 1,
    titulo: "Por que comecei a estudar as ervas na Quimbanda",
    categoria: "ervas",
    categoriaLabel: "Ervas",
    data: "Dezembro de 2026",
    resumo: "Minhas primeiras anotações sobre o respeito às folhas, a variação entre casas e o cuidado botânico.",
    conteudo: [
      "Quando comecei minha caminhada como iniciante na Quimbanda, uma das primeiras coisas que me chamou atenção foi a profundidade do uso das ervas. Não se trata de seguir uma receita pronta, mas de compreender o contexto, a intenção e o fundamento da própria casa.",
      "Cada terreiro tem suas particularidades e ensinamentos passados pelo Tata e pelo Nganga. Por isso, este diário nasceu como um caderno aberto: registrar o que estudo com segurança, respeito aos mais velhos e consciência de que sempre há muito mais a aprender."
    ]
  },
  {
    id: 2,
    titulo: "A importância de ouvir antes de falar na caminhada",
    categoria: "relatos",
    categoriaLabel: "Relatos",
    data: "Dezembro de 2026",
    resumo: "Reflexões de um iniciante sobre humildade, silêncio e o valor da hierarquia.",
    conteudo: [
      "Na internet é comum ver pessoas com pouco tempo de caminhada tentando ditar regras absolutas. O aprendizado real acontece no chão da casa, ouvindo quem já caminhou muito antes de nós.",
      "Ter o suporte do nosso Nganga Bafwa e do nosso Tata me mostra diariamente que estudar é essencial, mas nunca substitui a vivência e o respeito à hierarquia."
    ]
  },
  {
    id: 3,
    titulo: "Cada casa tem seu fundamento",
    categoria: "fundamentos",
    categoriaLabel: "Fundamentos",
    data: "Dezembro de 2026",
    resumo: "Entendendo por que práticas variam de uma vertente ou terreiro para outro sem perder a seriedade.",
    conteudo: [
      "Ao ler diferentes livros e conversar com pessoas de outras linhagens, percebemos rapidamente que não existe uma única cartilha rígida para tudo.",
      "O essencial é entender a lógica da sua própria raiz, manter a disciplina nos estudos e respeitar o modo como cada casa conduz seus trabalhos."
    ]
  }
];

/* =========================================
   NAVEGAÇÃO ENTRE SEÇÕES
   ========================================= */
const navLinks = document.querySelectorAll(".nav-link");
const secoes = document.querySelectorAll(".secao");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const tituloBase = document.title;

function irParaSecao(idSecao, moverFoco = true) {
  secoes.forEach(s => s.classList.remove("ativa"));
  navLinks.forEach(l => l.classList.remove("ativo"));

  const alvo = document.getElementById(idSecao);
  if (alvo) alvo.classList.add("ativa");

  const linkAtivo = document.querySelector(`.nav-link[data-secao="${idSecao}"]`);
  if (linkAtivo) linkAtivo.classList.add("ativo");

  fecharMenu();
  if (window.location.hash !== `#${idSecao}`) {
    history.pushState(null, "", `#${idSecao}`);
  }
  const titulo = alvo && alvo.querySelector("h1");
  document.title = titulo ? `${titulo.textContent} | Folhas do Sagrado` : tituloBase;
  if (moverFoco) document.getElementById("conteudo-principal").focus({ preventScroll: true });
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
}

function fecharMenu() {
  mainNav.classList.remove("aberto");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    irParaSecao(link.getAttribute("data-secao"));
  });
});

menuToggle.addEventListener("click", () => {
  const aberto = mainNav.classList.toggle("aberto");
  menuToggle.setAttribute("aria-expanded", String(aberto));
  menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

document.querySelector(".logo").addEventListener("click", (e) => {
  e.preventDefault();
  irParaSecao("inicio");
});

document.querySelectorAll(".btn-contato-topo").forEach(botao => {
  botao.addEventListener("click", () => irParaSecao("orientacoes"));
});

/* =========================================
   WHATSAPP (troque só aqui: DDI + DDD + número, apenas dígitos)
   ========================================= */
const WHATSAPP_NUMERO = "5543991500980"; // Victor: botões "Fale Conosco" e Orientações
const WHATSAPP_MENSAGEM = "Olá, vim pelo site Folhas do Sagrado.";

document.querySelectorAll("[data-whats]").forEach(a => {
  a.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
});

/* =========================================
   DADOS DO TEMPLO (página "O Templo")
   Preencha entre as aspas. Campos vazios: endereço e horários mostram "A confirmar";
   Instagram, e-mail e mapa ficam escondidos até você colocar o link.
   ========================================= */
const TEMPLO = {
  telefone: "551831710667",  // Nganga: DDI + DDD + número, só dígitos (usado no WhatsApp e no botão Ligar)
  endereco: "",   // ex.: "Rua Exemplo, 123 — Bairro, Cidade/UF"
  horarios: "",   // ex.: "Giras às sextas, 20h. Atendimento com hora marcada."
  instagram: "",  // ex.: "https://instagram.com/seuperfil"
  email: "",      // ex.: "contato@seudominio.com"
  mapa: ""        // link de compartilhamento do Google Maps
};

const WHATSAPP_MENSAGEM_TEMPLO = "Olá, vim pelo site Folhas do Sagrado e gostaria de falar com a casa.";

function formatarTelefone(digitos) {
  const n = digitos.startsWith("55") ? digitos.slice(2) : digitos;
  const m = n.match(/^(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${digitos}`;
}

(function configurarTemplo() {
  const tel = (TEMPLO.telefone || "").replace(/\D/g, "");
  const botaoWhats = document.querySelector("[data-templo-whats]");
  const botaoLigar = document.querySelector("[data-templo-tel]");
  if (botaoWhats && botaoLigar) {
    if (tel) {
      botaoWhats.href = `https://wa.me/${tel}?text=${encodeURIComponent(WHATSAPP_MENSAGEM_TEMPLO)}`;
      botaoLigar.href = `tel:+${tel}`;
      botaoLigar.textContent = `Ligar ${formatarTelefone(tel)}`;
      botaoLigar.hidden = false;
    } else {
      botaoWhats.hidden = true;
    }
  }

  document.querySelectorAll("[data-templo]").forEach(el => {
    const valor = (TEMPLO[el.dataset.templo] || "").trim();
    el.textContent = valor || "A confirmar";
    el.classList.toggle("templo-pendente", !valor);
  });

  document.querySelectorAll("[data-templo-link]").forEach(el => {
    const campo = el.dataset.temploLink;
    const valor = (TEMPLO[campo] || "").trim();
    if (!valor) return;
    el.href = campo === "email" ? `mailto:${valor}` : valor;
    el.hidden = false;
  });
})();

/* =========================================
   LIVRO "O GRIMÓRIO VERDE DA QUIMBANDA"
   Cole entre as aspas o link de compartilhamento do PDF no Google Drive
   (Drive > botão direito no PDF > Compartilhar > "Qualquer pessoa com o link" > Copiar link).
   Vazio = o botão mostra "Download em breve".
   ========================================= */
const LIVRO_LINK_PDF = "";

function linksDoLivro(link) {
  const id = (link.match(/\/d\/([\w-]+)/) || link.match(/[?&]id=([\w-]+)/) || [])[1];
  if (id && link.includes("drive.google.com")) {
    return {
      baixar: `https://drive.google.com/uc?export=download&id=${id}`,
      ler: `https://drive.google.com/file/d/${id}/view`
    };
  }
  return { baixar: link, ler: link };
}

(function configurarLivro() {
  const botaoBaixar = document.querySelector("[data-livro-download]");
  const botaoLer = document.querySelector("[data-livro-leitura]");
  if (!botaoBaixar || !botaoLer) return;

  const link = LIVRO_LINK_PDF.trim();
  if (link) {
    const { baixar, ler } = linksDoLivro(link);
    botaoBaixar.href = baixar;
    botaoLer.href = ler;
  } else {
    botaoBaixar.removeAttribute("href");
    botaoBaixar.setAttribute("role", "link");
    botaoBaixar.setAttribute("aria-disabled", "true");
    botaoBaixar.classList.add("btn-desativado");
    botaoBaixar.textContent = "Download em breve";
    botaoLer.hidden = true;
  }
})();

/* =========================================
   LISTAGEM E FILTRO DOS POSTS
   ========================================= */
const listaPosts = document.getElementById("listaPosts");
const botoesFiltro = document.querySelectorAll(".filtro-btn");

function criarElemento(tag, props) {
  return Object.assign(document.createElement(tag), props);
}

function criarCardPost(post) {
  const botao = criarElemento("button", { type: "button", className: "card-link", innerHTML: "Ler texto completo &rarr;" });
  botao.setAttribute("aria-label", `Ler texto completo: ${post.titulo}`);
  botao.addEventListener("click", () => abrirModal(post.id, botao));

  const card = criarElemento("article", { className: "card-dark" });
  card.append(
    criarElemento("span", { className: "card-etiqueta", textContent: post.categoriaLabel }),
    criarElemento("h3", { textContent: post.titulo }),
    criarElemento("p", { className: "post-data", textContent: post.data }),
    criarElemento("p", { textContent: post.resumo }),
    botao
  );
  return card;
}

function renderizarPosts(filtro = "todos") {
  if (!listaPosts) return;
  const filtrados = filtro === "todos" ? posts : posts.filter(p => p.categoria === filtro);
  listaPosts.replaceChildren(...(filtrados.length
    ? filtrados.map(criarCardPost)
    : [criarElemento("p", { className: "vazio", textContent: "Ainda não há textos nesta categoria." })]));
}

botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => {
      b.classList.remove("ativo");
      b.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");
    renderizarPosts(botao.getAttribute("data-filtro"));
  });
});

/* =========================================
   JANELAS: leitura do diário e Área de Membros
   ========================================= */
const modalPost = document.getElementById("modalPost");
const modalMembros = document.getElementById("modalMembros");
let modalAtivo = null;
let gatilhoModal = null;

function abrirDialogo(modal, gatilho) {
  gatilhoModal = gatilho || document.activeElement;
  modalAtivo = modal;
  modal.classList.add("aberto");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-aberto");
  modal.querySelector(".modal-conteudo").scrollTop = 0;
  modal.querySelector(".modal-fechar").focus();
}

function fecharModal() {
  if (!modalAtivo) return;
  modalAtivo.classList.remove("aberto");
  modalAtivo.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-aberto");
  if (gatilhoModal && gatilhoModal.isConnected) gatilhoModal.focus();
  modalAtivo = null;
  gatilhoModal = null;
}

function abrirModal(idPost, gatilho) {
  const post = posts.find(p => p.id === idPost);
  if (!post) return;

  document.getElementById("modalCategoria").textContent = post.categoriaLabel;
  document.getElementById("modalTitulo").textContent = post.titulo;
  document.getElementById("modalData").textContent = post.data;
  document.getElementById("modalCorpo").replaceChildren(
    ...post.conteudo.map(t => criarElemento("p", { textContent: t }))
  );
  abrirDialogo(modalPost, gatilho);
}

document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest(".modal-fechar, [data-fechar-modal]")) fecharModal();
  });
});

document.querySelectorAll("[data-membros]").forEach(botao => {
  botao.addEventListener("click", () => {
    fecharMenu();
    abrirDialogo(modalMembros, botao);
  });
});

/* =========================================
   TECLADO E CLIQUE FORA
   ========================================= */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modalAtivo) fecharModal();
    if (mainNav.classList.contains("aberto")) {
      fecharMenu();
      menuToggle.focus();
    }
  }

  // Mantém o foco do teclado dentro da janela aberta
  if (e.key === "Tab" && modalAtivo) {
    const focaveis = [...modalAtivo.querySelectorAll("button, a[href]")];
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (!modalAtivo.contains(document.activeElement)) {
      e.preventDefault();
      primeiro.focus();
    } else if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  }
});

document.addEventListener("click", (e) => {
  if (mainNav.classList.contains("aberto") && !mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
    fecharMenu();
  }
});

window.addEventListener("popstate", () => {
  const id = window.location.hash.slice(1);
  irParaSecao(id && document.getElementById(id) ? id : "inicio");
});

/* INICIALIZAÇÃO */
document.getElementById("anoAtual").textContent = new Date().getFullYear();
renderizarPosts();

const secaoInicial = window.location.hash.slice(1);
if (secaoInicial && document.getElementById(secaoInicial)) {
  irParaSecao(secaoInicial, false);
}
