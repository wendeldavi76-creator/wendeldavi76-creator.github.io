const publicacoes = [
  {
    id: 1,
    tipo: "evento",
    destaque: true,
    titulo: "Confraternização AFYA SJDR",
    data: "11 de Dezembro de 2026 • 13h00",
    local: "ESPAÇO CALABOCA / Transmissão Online",
    resumo: "Comemora mais um ano que passou.",
    conteudo: "Participe da nossa programação especial com painéis técnicos, demonstrações práticas e networking com profissionais da área de TI.\n\nInscrições gratuitas com emissão de certificado.",
    imagem: "afya.png.jpg",
    video: "videoafya.mp4",
    link: "https://github.com"
  },
  {
    id: 4,
    tipo: "noticia",
    destaque: false,
    titulo: "TI DESENVOLVE PROJETOS PARA 2027",
    data: "10 de Dezembro de 2026",
    local: "AFYA SJDR",
    resumo: "SETOR DE TI CRIA SOLUÇÕES TECNOLÓGICAS PARA MELHORAR A UNIDADE EM 2027.",
    conteudo: "SETOR DE TI CRIA SOLUÇÕES TECNOLÓGICAS PARA MELHORAR A UNIDADE EM 2027",
    imagem: "afya.png.jpg",
    video: "videoafya.mp4",
    link: ""
  },
  {
    id: 2,
    tipo: "noticia",
    destaque: false,
    titulo: "NOVO SISTEMA SHOSP",
    data: "11 de Dezembro de 2026",
    local: "Setor de Tecnologia",
    resumo: "Plataforma reduz o tempo de espera e centraliza solicitações em tempo real.",
    conteudo: "FOI IMPLANTADO NO DIA 11 DE DEZEMBRO DE 2026 O SISTEMA DA SHOSP JUNTO COM A TELEMEDICINA.",
    imagem: "imagemafya.jpg",
    video: "https://nreeducacional-my.sharepoint.com/:v:/r/personal/wendel_paula_afya_com_br/Documents/%C3%81rea%20de%20Trabalho/Projeto%20de%20V%C3%ADdeo%202.mp4?d=w361853bdc3e54f29b98401c3c6e86e7d&csf=1&web=1&e=4aFUyV",
    link: ""
  },
  {
    id: 3,
    tipo: "evento",
    destaque: false,
    titulo: "CAMED",
    data: "13 de Novembro de 2026 • 15h30",
    local: "SANTÍSSIMO RESORT",
    resumo: "EVENTO DE CARDIOLOGIA.",
    conteudo: "Abertura dos portões às 14h00. Entrada franca para toda a comunidade.",
    imagem: "imagemafya.jpg",
    video: "",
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

function gerarPlayerVideo(url) {
  if (!url) return "";
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
    const videoId = match ? match[1] : "";
    return `<iframe width="100%" height="315" style="border-radius: 8px; margin: 1rem 0; border: none;" src="https://www.youtube.com/embed/${videoId}" allowfullscreen></iframe>`;
  }
  return `<video controls style="width: 100%; border-radius: 8px; margin: 1rem 0;"><source src="${url}" type="video/mp4"></video>`;
}

function abrirModal(id) {
  const item = publicacoes.find(p => p.id === id);
  document.getElementById("modal-tag").textContent = item.tipo;
  document.getElementById("modal-tag").className = `tag ${item.tipo}`;
  document.getElementById("modal-titulo").textContent = item.titulo;
  document.getElementById("modal-meta").textContent = `${item.data} • ${item.local}`;

  const imgEl = document.getElementById("modal-img");
  const videoEl = document.getElementById("modal-video");

  if (item.video) {
    imgEl.style.display = "none";
    videoEl.innerHTML = gerarPlayerVideo(item.video);
  } else {
    imgEl.style.display = "block";
    imgEl.src = item.imagem;
    videoEl.innerHTML = "";
  }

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

function fecharModal() {
  document.getElementById("modal-video").innerHTML = "";
  modal.close();
}

document.getElementById("fechar-modal").onclick = fecharModal;
modal.onclick = (e) => { if (e.target === modal) fecharModal(); };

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

renderizarDestaque();
renderizarGrid();
