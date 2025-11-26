// Recupera likes do localStorage
function getLikes(id) {
  const data = JSON.parse(localStorage.getItem("likes")) || {};
  return data[id] || { gostei: 0, naoGostei: 0 };
}

// Salva likes no localStorage
function setLikes(id, gostei, naoGostei) {
  const data = JSON.parse(localStorage.getItem("likes")) || {};
  data[id] = { gostei, naoGostei };
  localStorage.setItem("likes", JSON.stringify(data));
}

// Carrega notícias da API
async function carregarNoticias() {
  const container = document.getElementById("noticias-container");
  container.innerHTML = "<p>Carregando notícias...</p>";

  try {
    const response = await fetch("https://sports-news-api-ibo8.onrender.com/noticias");
    if (!response.ok) throw new Error("Erro ao buscar notícias");

    const data = await response.json();
    container.innerHTML = "";

    const noticias = Array.isArray(data) ? data : Object.values(data);

    if (noticias.length === 0) {
      container.innerHTML = "<p>Nenhuma notícia encontrada.</p>";
      return;
    }

    noticias.forEach((noticia, index) => {
      const div = document.createElement("div");
      div.classList.add("noticia");
      div.style.animationDelay = `${index * 0.1}s`;

      const titulo = document.createElement("h2");
      titulo.textContent = noticia.titulo;

      const comentario = document.createElement("p");
      comentario.textContent = noticia.comentario;

      const link = document.createElement("a");
      link.href = noticia.link;
      link.target = "_blank";
      link.textContent = "Ler mais";

      const avaliacao = document.createElement("div");
      avaliacao.classList.add("avaliacao");

      const { gostei, naoGostei } = getLikes(noticia.titulo);

      const btnGostei = document.createElement("button");
      const btnNaoGostei = document.createElement("button");
      const contadorGostei = document.createElement("span");
      const contadorNaoGostei = document.createElement("span");

      btnGostei.textContent = "👍 Gostei";
      btnNaoGostei.textContent = "👎 Não gostei";

      contadorGostei.classList.add("contador");
      contadorNaoGostei.classList.add("contador");

      contadorGostei.textContent = gostei;
      contadorNaoGostei.textContent = naoGostei;

      // Eventos de clique
      btnGostei.onclick = () => {
        const novo = getLikes(noticia.titulo);
        novo.gostei++;
        setLikes(noticia.titulo, novo.gostei, novo.naoGostei);
        contadorGostei.textContent = novo.gostei;
      };

      btnNaoGostei.onclick = () => {
        const novo = getLikes(noticia.titulo);
        novo.naoGostei++;
        setLikes(noticia.titulo, novo.gostei, novo.naoGostei);
        contadorNaoGostei.textContent = novo.naoGostei;
      };

      avaliacao.appendChild(btnGostei);
      avaliacao.appendChild(contadorGostei);
      avaliacao.appendChild(btnNaoGostei);
      avaliacao.appendChild(contadorNaoGostei);

      div.appendChild(titulo);
      div.appendChild(comentario);
      div.appendChild(link);
      div.appendChild(avaliacao);
      container.appendChild(div);
    });

  } catch (error) {
    console.error("Erro ao carregar notícias:", error);
    container.innerHTML = "<p>Erro ao carregar notícias 😢</p>";
  }
}

carregarNoticias();
setInterval(carregarNoticias, 20000); // Atualiza a cada 20 segundos
