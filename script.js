const publicacoes = [
  {
    id: 1,
    tipo: "evento",
    destaque: true,
    titulo: "Confraternizção AFYA SJDR",
    data: "11 de Dezembro de 2026 • 13h00",
    local: "ESPAÇO CALABOCA / Transmissão Online",
    resumo: "Comemora mais um ano que passou.",
    conteudo: "Participe da nossa programação especial com painéis técnicos, demonstrações práticas e networking com profissionais da área de TI.\n\nInscrições gratuitas com emissão de certificado.",
    imagem: "https://s2-g1.glbimg.com/tegdyvBs-_hIxTdyqAm1WyrEZHI=/0x0:1020x765/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/N/2/CIBD1BTJqQa1G5l8awDQ/foto-1.jpg",
    link: "https://github.com"
  },
  {
    id: 2,
    tipo: "noticia",
    destaque: false,
    titulo: "NOVO SISTEMA SHOSP",
    data: "11 de Dezembro de 2026",
    local: "Setor de Tecnologia",
    resumo: "Plataforma reduz o tempo de espera e centraliza solicitações em tempo real.",
    conteudo: "FOI IMPLANTADO NO DIA 11 DE DESZEMBRO DE 2026 O SISTEMA DA SHOSP JUNTO COM A TELEMEDICINA.",
    imagem: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    link: ""
  },
  {
    id: 3,
    tipo: "evento",
    destaque: false,
    titulo: "CAMED",
    data: "13 de NOVEMBRO de 2026 • 15h30",
    local: "SANTÍSSIMO RESORT",
    resumo: "EVENTO DE CARDIOLOGIA.",
    conteudo: "Abertura dos portões às 14h00. Entrada franca para toda a comunidade.",
    imagem: "https://www.hospitalpresidente.com.br/wp-content/uploads/2023/02/cardiologista-1536x1048-1.jpg: ""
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
