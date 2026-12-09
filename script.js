const publicacoes = [
  {
    id: 1,
    tipo: "evento",
    destaque: true,
    titulo: "Semana de Tecnologia e Inovação 2026",
    data: "15 de Dezembro de 2026 • 19h00",
    local: "Auditório Principal / Transmissão Online",
    resumo: "Palestras sobre cibersegurança, infraestrutura de redes e desenvolvimento de sistemas.",
    conteudo: "Participe da nossa programação especial com painéis técnicos, demonstrações práticas e networking com profissionais da área de TI.\n\nInscrições gratuitas com emissão de certificado.",
    imagem: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    link: "https://github.com"
  },
  {
    id: 2,
    tipo: "noticia",
    destaque: false,
    titulo: "Novo Sistema de Atendimento Digital entra em operação",
    data: "08 de Dezembro de 2026",
    local: "Setor de Tecnologia",
    resumo: "Plataforma reduz o tempo de espera e centraliza solicitações em tempo real.",
    conteudo: "A nova ferramenta já está disponível para todos os usuários, oferecendo acompanhamento de protocolos e painéis informativos integrados.",
    imagem: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    link: ""
  },
  {
    id: 3,
    tipo: "evento",
    destaque: false,
    titulo: "Torneio Regional — Final do Campeonato",
    data: "20 de Dezembro de 2026 • 15h30",
    local: "Estádio Municipal",
    resumo: "Grande decisão reúne as duas melhores equipes da temporada em partida única.",
    conteudo: "Abertura dos portões às 14h00. Entrada franca para toda a comunidade.",
    imagem: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    link: ""
  }
];

const destaqueEl = document.getElementById("destaque");
const gridEl = document.getElementById("grid-conteudo");
const buscaEl = document.getElementById("busca");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("modal-leitura");

let filtroAtual = "todos";

function renderizarDestaque() {
  const item = publicacoes.find(p => p.destaque) || publicacoes[0];
  destaqueEl.innerHTML = `
    <img src="${item.imagem}" alt="${item.titulo}">
    <div class="hero-info">
      <span class="tag ${item.tipo}">${item.tipo === "evento" ? "Próximo Evento" : "Destaque"}</span>
      <h1>${item.titulo}</h1>
      <p class="meta">${item.data} — ${item.local}</p>
      <p style="margin-bottom: 1.5rem; color: var(--muted);">${item.resumo}</p>
      <button class="btn-ler" style="width: fit-content; padding: 0.6rem 1.2rem;" onclick="abrirModal(${item.id})">Ler Detalhes</button>
    </div>
  `;
}

function renderizarGrid() {
  const termo = buscaEl.value.toLowerCase();
  const filtrados = publicacoes.filter(item => {
    const bateTipo = filtroAtual === "todos" || item.tipo === filtroAtual;
    const bateBusca = item.titulo.toLowerCase().includes(termo) || item.local.toLowerCase().includes(termo);
    return bateTipo && bateBusca;
  });

  gridEl.innerHTML = filtrados.map(item => `
    <article class="card">
      <img src="${item.imagem}" alt="${item.titulo}">
      <div class="card-body">
        <span class="tag ${item.tipo}">${item.tipo}</span>
        <h3>${item.titulo}</h3>
        <p class="meta">${item.data} • ${item.local}</p>
        <p>${item.resumo}</p>
        <button class="btn-ler" onclick="abrirModal(${item.id})">Ver Mais</button>
      </div>
    </article>
  `).join("");
}

function abrirModal(id) {
  const item = publicacoes.find(p => p.id === id);
  document.getElementById("modal-tag").textContent = item.tipo;
  document.getElementById("modal-tag").className = `tag ${item.tipo}`;
  document.getElementById("modal-titulo").textContent = item.titulo;
  document.getElementById("modal-meta").textContent = `${item.data} • ${item.local}`;
  document.getElementById("modal-img").src = item.imagem;
  document.getElementById("modal-texto").textContent = item.conteudo;

  const linkBtn = document.getElementById("modal-link");
  if (item.link) {
    linkBtn.style.display = "inline-block";
    linkBtn.href = item.link;
  } else {
    linkBtn.style.display = "none";
  }

  modal.showModal();
}

document.getElementById("fechar-modal").onclick = () => modal.close();
modal.onclick = (e) => { if (e.target === modal) modal.close(); };

filterBtns.forEach(btn => {
  btn.onclick = () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtroAtual = btn.dataset.filter;
    renderizarGrid();
  };
});

buscaEl.oninput = renderizarGrid;

renderizarDestaque();
renderizarGrid();
