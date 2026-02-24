/* =========================================================
   LOVE SCENE - SCRIPT 
   - cursor custom
   - vitrola + albuns + notas
   - plantas + falas + folhas
   - carta + segredo bonecos
   - noite + lampada + calcifer
   - quadro album + livro album
   - bandeira 13 + prints + particulas + contador
   - minigame memoria + prints
   - relogio
   - gato ronrom (hover)
   - sudoku
   - CONQUISTAS + ⭐ colecionáveis (persistente) + reset botão
   - MINIGAMES: (4) cat timing + (3) vitrola music quiz
========================================================= */

//cursor personalizado 

(() => {
  const cursor = document.getElementById("cursor");
  const cursorSize = 32;

  let mouseDown = false;
  let hoveringInteractive = false;

  const CURSOR_NORMAL = "img/cursor.png";
  const CURSOR_HOVER = "img/cursor-hover.png";
  const CURSOR_CLICK = "img/cursor-click.png";

  let cursorScale = 1;

  function atualizarCursorImagem() {
    if (!cursor) return;
    if (mouseDown) cursor.style.backgroundImage = `url("${CURSOR_CLICK}")`;
    else if (hoveringInteractive) cursor.style.backgroundImage = `url("${CURSOR_HOVER}")`;
    else cursor.style.backgroundImage = `url("${CURSOR_NORMAL}")`;
  }

  function bindHoverCursor(elemento) {
    if (!elemento) return;
    elemento.addEventListener("mouseenter", () => {
      hoveringInteractive = true;
      atualizarCursorImagem();
    });
    elemento.addEventListener("mouseleave", () => {
      hoveringInteractive = false;
      atualizarCursorImagem();
    });
  }


  window.bindHoverCursor = bindHoverCursor;

  document.addEventListener("mousemove", (e) => {
    if (!cursor) return;
    cursor.style.transform = `translate(${e.clientX - cursorSize / 2}px, ${e.clientY - cursorSize / 2}px) scale(${cursorScale})`;
  });

  document.addEventListener("mousedown", () => {
    mouseDown = true;
    cursorScale = 0.85;
    atualizarCursorImagem();
  });

  document.addEventListener("mouseup", () => {
    mouseDown = false;
    cursorScale = 1;
    atualizarCursorImagem();
  });

  atualizarCursorImagem();
})();

// notas musicais 

(() => {
  const notasContainer = document.getElementById("notas");
  let intervaloNotas = null;

  function criarNota() {
    if (!notasContainer) return;
    const notasPossiveis = ["♪", "♫", "♬"];
    const nota = document.createElement("div");
    nota.classList.add("nota");
    nota.textContent = notasPossiveis[Math.floor(Math.random() * notasPossiveis.length)];

    const x = Math.random() * 180;
    const y = Math.random() * 60;
    nota.style.left = `${x}px`;
    nota.style.top = `${y}px`;

    notasContainer.appendChild(nota);
    setTimeout(() => nota.remove(), 3200);
  }

  function iniciarNotas() {
    if (intervaloNotas) return;
    intervaloNotas = setInterval(criarNota, 500);
  }

  function pararNotas() {
    clearInterval(intervaloNotas);
    intervaloNotas = null;
    if (notasContainer) notasContainer.innerHTML = "";
  }

  window.__scene = window.__scene || {};
  window.__scene.iniciarNotas = iniciarNotas;
  window.__scene.pararNotas = pararNotas;
})();

// vitrola + albuns + musica

(() => {
  const albuns = document.querySelectorAll(".album");
  const vitrola = document.getElementById("vitrola");
  const botaoVitrola = document.getElementById("botao-vitrola");

  const VITROLA_FECHADA = "img/vitrolas/vitrola-lisa.png";

  let albumSelecionado = null;
  let musicaAtual = null;

  function pararMusica() {
    try {
      if (musicaAtual) {
        musicaAtual.pause();
        musicaAtual.currentTime = 0;
      }
    } catch { }
  }

  function resetarVitrola() {
    pararMusica();
    try { window.__scene?.pararNotas?.(); } catch { }

    if (vitrola) vitrola.src = VITROLA_FECHADA;

    albuns.forEach(a => a.classList.remove("selecionado"));
    albumSelecionado = null;
    musicaAtual = null;
  }

  window.__scene = window.__scene || {};
  window.__scene.resetarVitrola = resetarVitrola;
  Object.defineProperty(window.__scene, "musicaAtual", { get: () => musicaAtual });

  albuns.forEach((a) => window.bindHoverCursor?.(a));
  window.bindHoverCursor?.(botaoVitrola);

  albuns.forEach((album) => {
    album.addEventListener("click", () => {
      const numero = album.dataset.album;
      if (!numero) return;

      albuns.forEach(a => a.classList.remove("selecionado"));
      album.classList.add("selecionado");

      if (vitrola) vitrola.src = `img/vitrolas/vitrola-${numero}.png`;

      pararMusica();
      try { window.__scene?.pararNotas?.(); } catch { }

      musicaAtual = new Audio(`music/music-${numero}.mp3`);
      musicaAtual.volume = 0.9;

      musicaAtual.addEventListener("ended", () => {
        resetarVitrola();
      });

      albumSelecionado = numero;
    });
  });


  if (botaoVitrola) {
    botaoVitrola.addEventListener("click", () => {
      if (!albumSelecionado || !musicaAtual) return;

      if (!musicaAtual.paused) {
        musicaAtual.pause();
        try { window.__scene?.pararNotas?.(); } catch { }
        return;
      }

      musicaAtual.play();
      try { window.__scene?.iniciarNotas?.(); } catch { }
    });
  }
})();

// plantas + falas + folhas

(() => {

  const planta = document.getElementById("planta-costela");
  const falaPlanta = document.getElementById("fala-planta");
  const frasesPlanta = [
    "quero plantinhas, discos e uma vida todinha com você",
  ];
  let timeoutPlanta = null;

  if (planta && falaPlanta) {
    window.bindHoverCursor?.(planta);

    planta.addEventListener("click", () => {
      planta.classList.remove("pop");
      void planta.offsetWidth;
      planta.classList.add("pop");

      const frase = frasesPlanta[Math.floor(Math.random() * frasesPlanta.length)];
      falaPlanta.textContent = frase;
      falaPlanta.classList.remove("escondido");

      clearTimeout(timeoutPlanta);
      timeoutPlanta = setTimeout(() => {
        falaPlanta.classList.add("escondido");
      }, 1600);
    });
  }


  const planta1 = document.getElementById("planta-pendente-1");
  const planta2 = document.getElementById("planta-pendente-2");
  const folhas = document.getElementById("folhas");
  const falaPrateleira = document.getElementById("fala-prateleira");


  let timeoutPrateleira = null;

  function mostrarFalaPrateleira(texto, x, y) {
    if (!falaPrateleira) return;
    falaPrateleira.textContent = texto;
    falaPrateleira.style.left = `${x}px`;
    falaPrateleira.style.top = `${y}px`;
    falaPrateleira.classList.remove("escondido");

    clearTimeout(timeoutPrateleira);
    timeoutPrateleira = setTimeout(() => {
      falaPrateleira.classList.add("escondido");
    }, 1600);
  }

  function soltarFolhas(x, y) {
    if (!folhas) return;
    const emojis = ["🍃", "🍂", "🌿"];
    for (let i = 0; i < 3; i++) {
      const folha = document.createElement("div");
      folha.classList.add("folha");
      folha.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      folha.style.left = `${x + Math.random() * 40}px`;
      folha.style.top = `${y + Math.random() * 10}px`;
      folhas.appendChild(folha);
      setTimeout(() => folha.remove(), 1600);
    }
  }

  function clicarPlantaPendente(p) {
    if (!p) return;
    const rect = p.getBoundingClientRect();
    const x = rect.left + rect.width * 0.45;
    const y = rect.top + rect.height * 0.35;

    soltarFolhas(x, y);

    //tirei isso rs
    const frase = frasesPrateleira[Math.floor(Math.random() * frasesPrateleira.length)];
    mostrarFalaPrateleira(frase, x - 140, y - 110);
  }

  if (planta1) {
    window.bindHoverCursor?.(planta1);
    planta1.addEventListener("click", () => clicarPlantaPendente(planta1));
  }
  if (planta2) {
    window.bindHoverCursor?.(planta2);
    planta2.addEventListener("click", () => clicarPlantaPendente(planta2));
  }
})();

// modal da carta

(() => {
  const overlayCarta = document.getElementById("overlay-carta");
  const fecharCartaBtn = document.getElementById("fechar-carta");
  const cartaTitulo = document.getElementById("carta-titulo");
  const cartaTexto = document.getElementById("carta-texto");

  function abrirCarta(titulo, html) {
    if (!overlayCarta || !cartaTitulo || !cartaTexto) return;
    cartaTitulo.textContent = titulo;
    cartaTexto.innerHTML = html;
    overlayCarta.classList.remove("escondido");
    overlayCarta.setAttribute("aria-hidden", "false");
  }

  function fecharCarta() {
    if (!overlayCarta) return;
    overlayCarta.classList.add("escondido");
    overlayCarta.setAttribute("aria-hidden", "true");
  }

  window.__scene = window.__scene || {};
  window.__scene.abrirCarta = abrirCarta;
  window.__scene.fecharCarta = fecharCarta;

  if (fecharCartaBtn) {
    window.bindHoverCursor?.(fecharCartaBtn);
    fecharCartaBtn.addEventListener("click", fecharCarta);
  }

  if (overlayCarta) {
    overlayCarta.addEventListener("click", (e) => {
      if (e.target === overlayCarta) fecharCarta();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlayCarta && !overlayCarta.classList.contains("escondido")) {
      fecharCarta();
    }
  });

  // envelope
  const envelope = document.getElementById("envelope");
  if (envelope) {
    envelope.style.pointerEvents = "auto";
    window.bindHoverCursor?.(envelope);
    envelope.addEventListener("click", () => {
      abrirCarta(
        "💌 uma cartinha",
        `oi meu amor!!
eu amo ficar vendo você jogar persona, sabia?
a <b>morgana</b> é muito fofa e você fica muito linda falando sozinha!

eu amo ficar dando beijinhos no seu pescoço, sua pele é tão macia e gostosa.
o <b>nedzinho</b> que você tem tatuado... tão fofaaaa fãzinha de twenty one pilots!

quero assistir o castelo animado com você porque eu sei que você gosta,
eu acho o <b>calcifer</b> tão bonitinho, ele fumando teco de madeira 🤏

ah, e eu ainda vou jogar <b>hollow knight</b>, tem no meu pc!!

eu te amo demais..`
      );
    });
  }
})();

// segredo dos bonequinhos 
(() => {
  const sequenciaSecreta = ["morgana", "ned", "calcifer", "hollow"];
  let progresso = [];

  function resetarSequencia() {
    progresso = [];
  }

  function checar(idClicado) {
    progresso.push(idClicado);

    for (let i = 0; i < progresso.length; i++) {
      if (progresso[i] !== sequenciaSecreta[i]) {
        resetarSequencia();
        return;
      }
    }

    if (progresso.length === sequenciaSecreta.length) {
      resetarSequencia();
      window.__scene?.abrirCarta?.(
        "você é a mulher mais inteligente do mundo mesmo!!",
        `e eu ainda não consigo acreditar na sorte que eu tenho.
ter você como minha namorada é, sem exagero, a coisa mais incrível que já me aconteceu.
obrigada por ser tão maravilhosa, por ser tão você, por me fazer sentir amada do jeito mais bonito e seguro que existe.
às vezes eu me sinto tão bobinha perto de você… mas ao mesmo tempo, é um bobinho tão bom 🤏 tão confortável e tão calmo.
eu amo existir no mesmo universo que você e ao mesmo tempo!! eu amo pensar que, em algum momento da vida, a gente se encontrou finalmente!!

eu te amo mais do que eu consigo explicar, mas eu prometo tentar. sempre.`
      );
    }
  }

  ["ned", "hollow", "morgana", "calcifer"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.pointerEvents = "auto";
    window.bindHoverCursor?.(el);
    el.addEventListener("click", () => {
      el.classList.remove("boneco-pop");
      void el.offsetWidth;
      el.classList.add("boneco-pop");
      checar(id);
    });
  });
})();

// luz apagada + calcifer brilhante

(() => {
  const interruptor = document.getElementById("interruptor");
  const lampadaChao = document.getElementById("lampada-chao");

  let noiteAtiva = false;
  let luzChaoLigada = false;

  function atualizarLuzes() {
    document.body.classList.toggle("noite", noiteAtiva);
    if (!noiteAtiva) luzChaoLigada = false;
    document.body.classList.toggle("abajur-on", luzChaoLigada);
  }


  window.__scene = window.__scene || {};
  window.__scene.setNoite = (v) => { noiteAtiva = !!v; atualizarLuzes(); };
  window.__scene.setAbajur = (v) => { luzChaoLigada = !!v; atualizarLuzes(); };
  window.__scene.getNoite = () => noiteAtiva;
  window.__scene.getAbajur = () => luzChaoLigada;
  window.__scene.atualizarLuzes = atualizarLuzes;

  if (interruptor) {
    window.bindHoverCursor?.(interruptor);
    interruptor.addEventListener("click", () => {
      noiteAtiva = !noiteAtiva;
      atualizarLuzes();
    });
  }

  if (lampadaChao) {
    window.bindHoverCursor?.(lampadaChao);
    lampadaChao.addEventListener("click", () => {
      if (!noiteAtiva) return;
      luzChaoLigada = !luzChaoLigada;
      atualizarLuzes();
    });
  }

  const calcifer = document.getElementById("calcifer");
  if (calcifer) {
    calcifer.style.pointerEvents = "auto";
    window.bindHoverCursor?.(calcifer);
    calcifer.addEventListener("click", () => {
      const escuroTotal =
        document.body.classList.contains("noite") &&
        !document.body.classList.contains("abajur-on");
      if (!escuroTotal) return;

      window.__scene?.abrirCarta?.("o calcifer não apaga...", `é tipo eu quando to pertinho de vc`);
    });
  }
})();

// quadro 
(() => {
  const quadroParede = document.getElementById("quadro-parede");
  const overlayAlbum = document.getElementById("overlay-album");
  const fecharAlbumBtn = document.getElementById("fechar-album");
  const fotoAlbum = document.getElementById("foto-album");
  const legendaAlbum = document.getElementById("legenda-album");
  const contadorAlbum = document.getElementById("contador-album");
  const prevFoto = document.getElementById("prev-foto");
  const nextFoto = document.getElementById("next-foto");

  const fotos = [
    { src: "img/gatos/gato-1.png", legenda: "o apolo com a mesma carinha que eu faço quando tô te olhando e ouvindo vc falar" },
    { src: "img/gatos/gato-2.png", legenda: "a amora ta com saudade de você apertando ela, ela me disse aqui" },
    { src: "img/gatos/gato-3.png", legenda: "this queen, gcd, eu amo tanto ela!!! não vejo a hora de estar no inverno grudadinha em vc pra ela ficar pertinho!!" },
    { src: "img/gatos/gato-4.png", legenda: "ninguém, ninguém na minha casa tinha uma foto do banana descente, você acredita? 😭 achei ele bem misterioso... kkk " },
    { src: "img/gatos/gato-5.png", legenda: "o kenai sendo o maior modelo atual da cena felina, em todo o mundo, precisa respeitar" },
    { src: "img/gatos/gato-6.png", legenda: "heterofobica!!" },
  ];

  let indexFoto = 0;

  function mostrarFoto() {
    if (!fotoAlbum || !legendaAlbum || !contadorAlbum) return;
    const total = fotos.length;
    const f = fotos[indexFoto];
    fotoAlbum.src = f.src;
    legendaAlbum.textContent = f.legenda;
    contadorAlbum.textContent = `${indexFoto + 1}/${total}`;
  }

  function abrirAlbum() {
    if (!overlayAlbum || fotos.length === 0) return;
    overlayAlbum.classList.remove("escondido");
    overlayAlbum.setAttribute("aria-hidden", "false");
    indexFoto = 0;
    mostrarFoto();
  }

  function fecharAlbum() {
    if (!overlayAlbum) return;
    overlayAlbum.classList.add("escondido");
    overlayAlbum.setAttribute("aria-hidden", "true");
  }

  function proximaFoto() {
    indexFoto = (indexFoto + 1) % fotos.length;
    mostrarFoto();
  }

  function fotoAnterior() {
    indexFoto = (indexFoto - 1 + fotos.length) % fotos.length;
    mostrarFoto();
  }

  if (quadroParede) {
    window.bindHoverCursor?.(quadroParede);
    quadroParede.addEventListener("click", abrirAlbum);
  }
  if (fecharAlbumBtn) fecharAlbumBtn.addEventListener("click", fecharAlbum);
  if (overlayAlbum) {
    overlayAlbum.addEventListener("click", (e) => {
      if (e.target === overlayAlbum) fecharAlbum();
    });
  }
  if (prevFoto) prevFoto.addEventListener("click", (e) => { e.stopPropagation(); fotoAnterior(); });
  if (nextFoto) nextFoto.addEventListener("click", (e) => { e.stopPropagation(); proximaFoto(); });

  document.addEventListener("keydown", (e) => {
    if (!overlayAlbum || overlayAlbum.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharAlbum();
    if (e.key === "ArrowRight") proximaFoto();
    if (e.key === "ArrowLeft") fotoAnterior();
  });
})();

// bandeira
(() => {
  const bandeira = document.getElementById("bandeira");
  const particulasBandeira = document.getElementById("particulas-bandeira");
  const contadorBandeira = document.getElementById("contador-bandeira");

  const overlayPrint = document.getElementById("overlay-print");
  const fecharPrint = document.getElementById("fechar-print");

  let cliquesBandeira = 0;
  let timeoutContador = null;

  function abrirPrint() {
    if (!overlayPrint) return;
    overlayPrint.classList.remove("escondido");
    overlayPrint.setAttribute("aria-hidden", "false");
  }

  function fecharPrintModal() {
    if (!overlayPrint) return;
    overlayPrint.classList.add("escondido");
    overlayPrint.setAttribute("aria-hidden", "true");
  }

  function soltarEstrelinhas(x, y) {
    if (!particulasBandeira) return;
    const quantidade = 6;

    for (let i = 0; i < quantidade; i++) {
      const el = document.createElement("div");
      el.className = "estrela";
      el.textContent = "⭐";

      const dx = `${(Math.random() * 120 - 60).toFixed(0)}px`;
      const dy = `${(-80 - Math.random() * 120).toFixed(0)}px`;
      el.style.setProperty("--dx", dx);
      el.style.setProperty("--dy", dy);

      el.style.left = `${x + (Math.random() * 18 - 9)}px`;
      el.style.top = `${y + (Math.random() * 12 - 6)}px`;

      particulasBandeira.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  function mostrarContador(x, y, n) {
    if (!contadorBandeira) return;

    contadorBandeira.classList.remove("escondido");
    contadorBandeira.classList.add("mostrar");
    contadorBandeira.textContent = `${n}x`;

    const escala = Math.min(1 + n * 0.07, 2.0);
    contadorBandeira.style.transform = `translate(${x}px, ${y}px) scale(${escala})`;

    clearTimeout(timeoutContador);
    timeoutContador = setTimeout(() => {
      contadorBandeira.classList.remove("mostrar");
      setTimeout(() => contadorBandeira.classList.add("escondido"), 140);
    }, 900);
  }

  if (fecharPrint) fecharPrint.addEventListener("click", fecharPrintModal);
  if (overlayPrint) overlayPrint.addEventListener("click", (e) => { if (e.target === overlayPrint) fecharPrintModal(); });
  document.addEventListener("keydown", (e) => {
    if (!overlayPrint || overlayPrint.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharPrintModal();
  });

  if (bandeira) {
    bandeira.style.pointerEvents = "auto";
    window.bindHoverCursor?.(bandeira);

    bandeira.addEventListener("click", () => {
      cliquesBandeira++;

      const r = bandeira.getBoundingClientRect();
      const sx = r.left + r.width * 0.65;
      const sy = r.top + r.height * 0.25;
      soltarEstrelinhas(sx, sy);

      const cx = r.left + r.width * 0.20;
      const cy = r.top + r.height * 0.55;
      mostrarContador(cx, cy, cliquesBandeira);

      if (cliquesBandeira >= 13) {
        cliquesBandeira = 0;
        abrirPrint();
      }
    });
  }


  window.__scene = window.__scene || {};
  window.__scene.resetBandeira = () => {
    cliquesBandeira = 0;
    if (contadorBandeira) contadorBandeira.classList.add("escondido");
  };
})();

// jogo da memoria
(() => {
  const notebook = document.getElementById("notebook");
  const overlayGame = document.getElementById("overlay-game");
  const fecharGame = document.getElementById("fechar-game");

  const gridMemoria = document.getElementById("grid-memoria");
  const gameStatus = document.getElementById("game-status");
  const gameFinal = document.getElementById("game-final");
  const btnVerPrintsGame = document.getElementById("btn-ver-prints-game");

  const PARES = [
    { id: "a", src: "img/minigame/a1.png" },
    { id: "b", src: "img/minigame/b1.png" },
    { id: "c", src: "img/minigame/c1.png" },
    { id: "d", src: "img/minigame/d1.png" },
    { id: "e", src: "img/minigame/e1.png" },
    { id: "f", src: "img/minigame/f1.png" },
  ];

  let cartas = [];
  let primeira = null;
  let segunda = null;
  let travando = false;
  let paresFeitos = 0;

  function embaralhar(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function atualizarStatus() {
    if (gameStatus) gameStatus.textContent = `${paresFeitos}/${PARES.length} pares`;
  }

  function resetarJogo() {
    primeira = null;
    segunda = null;
    travando = false;
    paresFeitos = 0;
    atualizarStatus();
    if (gameFinal) gameFinal.classList.add("escondido");

    cartas = embaralhar([
      ...PARES.map(p => ({ ...p, key: p.id + "_1" })),
      ...PARES.map(p => ({ ...p, key: p.id + "_2" })),
    ]);

    if (!gridMemoria) return;
    gridMemoria.innerHTML = "";

    cartas.forEach((cartaObj) => {
      const btn = document.createElement("button");
      btn.className = "carta-memoria";
      btn.type = "button";
      btn.setAttribute("data-par", cartaObj.id);
      btn.setAttribute("aria-label", "Carta");

      btn.innerHTML = `
        <div class="carta-inner">
          <div class="face face-frente">✦</div>
          <div class="face face-verso">
            <img src="${cartaObj.src}" alt="Imagem do par ${cartaObj.id}">
          </div>
        </div>
      `;

      btn.addEventListener("click", () => clicarCarta(btn));
      window.bindHoverCursor?.(btn);
      gridMemoria.appendChild(btn);
    });
  }

  function abrirJogo() {
    if (!overlayGame) return;
    overlayGame.classList.remove("escondido");
    overlayGame.setAttribute("aria-hidden", "false");
    resetarJogo();
  }

  function fecharJogo() {
    if (!overlayGame) return;
    overlayGame.classList.add("escondido");
    overlayGame.setAttribute("aria-hidden", "true");
  }

  function clicarCarta(btn) {
    if (travando) return;
    if (btn.classList.contains("virada")) return;
    if (btn.classList.contains("travada")) return;

    btn.classList.add("virada");

    if (!primeira) {
      primeira = btn;
      return;
    }

    segunda = btn;
    travando = true;

    const p1 = primeira.getAttribute("data-par");
    const p2 = segunda.getAttribute("data-par");

    if (p1 === p2) {
      setTimeout(() => {
        primeira.classList.add("travada");
        segunda.classList.add("travada");

        primeira = null;
        segunda = null;
        travando = false;

        paresFeitos++;
        atualizarStatus();

        if (paresFeitos >= PARES.length) {
          if (gameFinal) gameFinal.classList.remove("escondido");
        }
      }, 220);
    } else {
      setTimeout(() => {
        primeira.classList.remove("virada");
        segunda.classList.remove("virada");
        primeira = null;
        segunda = null;
        travando = false;
      }, 650);
    }
  }


  window.__scene = window.__scene || {};
  window.__scene.resetarJogo = resetarJogo;

  if (notebook) {
    notebook.addEventListener("click", abrirJogo);
    window.bindHoverCursor?.(notebook);
  }

  if (fecharGame) fecharGame.addEventListener("click", fecharJogo);
  if (overlayGame) overlayGame.addEventListener("click", (e) => { if (e.target === overlayGame) fecharJogo(); });
  document.addEventListener("keydown", (e) => {
    if (!overlayGame || overlayGame.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharJogo();
  });

  // carrossel dos prints 
  const overlayPrints = document.getElementById("overlay-prints");
  const fecharPrintsBtn = document.getElementById("fechar-prints");
  const imgPrints = document.getElementById("img-prints");
  const contadorPrints = document.getElementById("contador-prints");
  const prevPrint = document.getElementById("prev-print");
  const nextPrint = document.getElementById("next-print");

  const printsTwitter = [
    "img/minigame/print-1.png",
    "img/minigame/print-2.png",
    "img/minigame/print-3.png",
    "img/minigame/print-4.png",
  ];
  let indexPrint = 0;

  function mostrarPrint() {
    if (!imgPrints || printsTwitter.length === 0) return;
    imgPrints.src = printsTwitter[indexPrint];
    if (contadorPrints) contadorPrints.textContent = `${indexPrint + 1}/${printsTwitter.length}`;
  }

  function abrirPrints() {
    if (!overlayPrints) return;
    overlayPrints.classList.remove("escondido");
    overlayPrints.setAttribute("aria-hidden", "false");
    indexPrint = 0;
    mostrarPrint();
  }

  function fecharPrints() {
    if (!overlayPrints) return;
    overlayPrints.classList.add("escondido");
    overlayPrints.setAttribute("aria-hidden", "true");
  }

  function proximoPrint() {
    indexPrint = (indexPrint + 1) % printsTwitter.length;
    mostrarPrint();
  }

  function printAnterior() {
    indexPrint = (indexPrint - 1 + printsTwitter.length) % printsTwitter.length;
    mostrarPrint();
  }

  if (btnVerPrintsGame) btnVerPrintsGame.addEventListener("click", abrirPrints);
  if (fecharPrintsBtn) fecharPrintsBtn.addEventListener("click", fecharPrints);
  if (overlayPrints) overlayPrints.addEventListener("click", (e) => { if (e.target === overlayPrints) fecharPrints(); });
  if (prevPrint) prevPrint.addEventListener("click", (e) => { e.stopPropagation(); printAnterior(); });
  if (nextPrint) nextPrint.addEventListener("click", (e) => { e.stopPropagation(); proximoPrint(); });

  document.addEventListener("keydown", (e) => {
    if (!overlayPrints || overlayPrints.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharPrints();
    if (e.key === "ArrowRight") proximoPrint();
    if (e.key === "ArrowLeft") printAnterior();
  });
})();

// relogio que mostra a hora exata
(() => {
  const relogio = document.getElementById("relogio");
  const overlayRelogio = document.getElementById("overlay-relogio");
  const fecharRelogio = document.getElementById("fechar-relogio");
  const relogioHora = document.getElementById("relogio-hora");
  const relogioFrase = document.getElementById("relogio-frase");

  let intervaloRelogio = null;

  const frasesRelogio = [
    "hora de me dar um beijinho!",
    "hora de beber água!!",
    "hora de fazer carinho na sua namorada!",
    "hora de dizer que eu te amo",
    "hora de fazer carinho em algum gatinho"
  ];

  function formatarHoraAgora() {
    const agora = new Date();
    const hh = String(agora.getHours()).padStart(2, "0");
    const mm = String(agora.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function escolherFrase() {
    return frasesRelogio[Math.floor(Math.random() * frasesRelogio.length)];
  }

  function atualizarRelogioUI() {
    if (relogioHora) relogioHora.textContent = formatarHoraAgora();
  }

  function abrirModalRelogio() {
    if (!overlayRelogio) return;
    overlayRelogio.classList.remove("escondido");
    overlayRelogio.setAttribute("aria-hidden", "false");

    atualizarRelogioUI();
    if (relogioFrase) relogioFrase.textContent = escolherFrase();

    clearInterval(intervaloRelogio);
    intervaloRelogio = setInterval(atualizarRelogioUI, 1000);
  }

  function fecharModalRelogio() {
    if (!overlayRelogio) return;
    overlayRelogio.classList.add("escondido");
    overlayRelogio.setAttribute("aria-hidden", "true");
    clearInterval(intervaloRelogio);
    intervaloRelogio = null;
  }

  if (relogio) {
    relogio.addEventListener("click", abrirModalRelogio);
    window.bindHoverCursor?.(relogio);
  }
  if (fecharRelogio) fecharRelogio.addEventListener("click", fecharModalRelogio);
  if (overlayRelogio) overlayRelogio.addEventListener("click", (e) => { if (e.target === overlayRelogio) fecharModalRelogio(); });

  document.addEventListener("keydown", (e) => {
    if (!overlayRelogio || overlayRelogio.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharModalRelogio();
  });
})();

// apolo que ronrona

(() => {
  const gatoMesa = document.getElementById("gato-mesa");
  const audioRonrom = document.getElementById("audio-ronrom");

  if (gatoMesa) window.bindHoverCursor?.(gatoMesa);

  if (gatoMesa && audioRonrom) {
    gatoMesa.addEventListener("mouseenter", () => {
      try {
        audioRonrom.pause();
        audioRonrom.currentTime = 0;
        audioRonrom.volume = 0.8;
        audioRonrom.play();
      } catch { }
    });

    gatoMesa.addEventListener("mouseleave", () => {
      try {
        audioRonrom.pause();
        audioRonrom.currentTime = 0;
      } catch { }
    });
  }
})();

// album de fotos
(() => {
  const livroAlbum = document.getElementById("livro-album");
  const overlayLivro = document.getElementById("overlay-livro");
  const fecharLivroBtn = document.getElementById("fechar-livro");
  const prevLivro = document.getElementById("prev-livro");
  const nextLivro = document.getElementById("next-livro");
  const fotoLivro = document.getElementById("foto-livro");
  const legendaLivro = document.getElementById("legenda-livro");
  const contadorLivro = document.getElementById("contador-livro");

  const fotosLivro = [
    { src: "img/objetos/foto-1.png", legenda: "nós a primeira vez no pingão, e também a nossa primeira foto juntas.. tão lindinhas" },
    { src: "img/objetos/foto-2.png", legenda: "beijinhooo" },
    { src: "img/objetos/foto-3.png", legenda: "nos em uma oportunidade de tomar cerveja e ficar juntinhas" },
    { src: "img/objetos/foto-4.png", legenda: "eu amassando vc depois de quebrar o dente" },
    { src: "img/objetos/foto-5.png", legenda: "eu amo tanto essa foto, eu amo tanto vc, eu amo tanto estar com vc" },
    { src: "img/objetos/foto-6.png", legenda: "saudade desse dia onde a gente ficou inserida no lago o dia inteiro" },
  ];

  let indexLivro = 0;

  function mostrarFotoLivro() {
    if (!fotosLivro.length) return;
    const total = fotosLivro.length;
    const f = fotosLivro[indexLivro];
    if (fotoLivro) fotoLivro.src = f.src;
    if (legendaLivro) legendaLivro.textContent = f.legenda || "";
    if (contadorLivro) contadorLivro.textContent = `${indexLivro + 1}/${total}`;
  }

  function abrirLivroAlbum() {
    if (!overlayLivro || fotosLivro.length === 0) return;
    overlayLivro.classList.remove("escondido");
    overlayLivro.setAttribute("aria-hidden", "false");
    indexLivro = 0;
    mostrarFotoLivro();
  }

  function fecharLivroAlbum() {
    if (!overlayLivro) return;
    overlayLivro.classList.add("escondido");
    overlayLivro.setAttribute("aria-hidden", "true");
  }

  function proximaFotoLivro() {
    indexLivro = (indexLivro + 1) % fotosLivro.length;
    mostrarFotoLivro();
  }

  function fotoAnteriorLivro() {
    indexLivro = (indexLivro - 1 + fotosLivro.length) % fotosLivro.length;
    mostrarFotoLivro();
  }

  if (livroAlbum) {
    livroAlbum.addEventListener("click", abrirLivroAlbum);
    window.bindHoverCursor?.(livroAlbum);
  }
  if (fecharLivroBtn) fecharLivroBtn.addEventListener("click", fecharLivroAlbum);
  if (overlayLivro) overlayLivro.addEventListener("click", (e) => { if (e.target === overlayLivro) fecharLivroAlbum(); });
  if (prevLivro) prevLivro.addEventListener("click", (e) => { e.stopPropagation(); fotoAnteriorLivro(); });
  if (nextLivro) nextLivro.addEventListener("click", (e) => { e.stopPropagation(); proximaFotoLivro(); });

  document.addEventListener("keydown", (e) => {
    if (!overlayLivro || overlayLivro.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharLivroAlbum();
    if (e.key === "ArrowRight") proximaFotoLivro();
    if (e.key === "ArrowLeft") fotoAnteriorLivro();
  });
})();

//sudoku na poltrona
(() => {
  const overlaySudoku = document.getElementById("overlay-sudoku");
  const fecharSudoku = document.getElementById("fechar-sudoku");
  const sudokuGrid = document.getElementById("sudoku-grid");
  const sudokuMsg = document.getElementById("sudoku-msg");
  const btnSudokuLimpar = document.getElementById("sudoku-limpar");
  const btnSudokuVerificar = document.getElementById("sudoku-verificar");

  const SUDOKU_PUZZLE = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
  ];

  const SUDOKU_SOL = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
  ];

  let sudokuInputs = [];

  function montarSudoku() {
    if (!sudokuGrid) return;
    sudokuGrid.innerHTML = "";
    sudokuInputs = [];

    for (let r = 0; r < 9; r++) {
      const rowInputs = [];
      for (let c = 0; c < 9; c++) {
        const cell = document.createElement("div");
        cell.className = "sudoku-cell";

        const input = document.createElement("input");
        input.className = "sudoku-input";
        input.inputMode = "numeric";
        input.maxLength = 1;

        const given = SUDOKU_PUZZLE[r][c];
        if (given !== 0) {
          cell.classList.add("sudoku-given");
          input.value = String(given);
        } else {
          input.value = "";
        }

        input.addEventListener("input", () => {
          input.value = input.value.replace(/[^1-9]/g, "");
          cell.classList.remove("sudoku-error");
        });

        cell.appendChild(input);
        sudokuGrid.appendChild(cell);

        rowInputs.push({ input, cell, r, c, given });
      }
      sudokuInputs.push(rowInputs);
    }
  }

  function abrirSudoku() {
    if (!overlaySudoku) return;
    overlaySudoku.classList.remove("escondido");
    overlaySudoku.setAttribute("aria-hidden", "false");
    montarSudoku();
    if (sudokuMsg) sudokuMsg.textContent = "preenche com 1–9 ✨";
  }

  function fecharSudokuModal() {
    if (!overlaySudoku) return;
    overlaySudoku.classList.add("escondido");
    overlaySudoku.setAttribute("aria-hidden", "true");
  }

  function limparSudoku() {
    sudokuInputs.flat().forEach(({ input, cell, given }) => {
      cell.classList.remove("sudoku-error");
      if (given === 0) input.value = "";
    });
    if (sudokuMsg) sudokuMsg.textContent = "limpinho ✨";
  }

  function verificarSudoku() {
    let erros = 0;
    let completos = 0;

    sudokuInputs.flat().forEach(({ input, cell, r, c }) => {
      cell.classList.remove("sudoku-error");
      const val = input.value ? Number(input.value) : 0;
      if (val === 0) return;
      completos++;
      if (val !== SUDOKU_SOL[r][c]) {
        erros++;
        cell.classList.add("sudoku-error");
      }
    });

    if (completos < 81) {
      if (sudokuMsg) sudokuMsg.textContent = erros ? `tem ${erros} errinho(s) 😭` : "tá indo bem… continua 💚";
      return;
    }

    if (sudokuMsg) sudokuMsg.textContent = erros === 0 ? "✨ vc é perfeita! ✨" : `quase! ainda tem ${erros} errinho(s)`;
  }

  // expõe pro reset + conquistas
  window.__scene = window.__scene || {};
  window.__scene.montarSudoku = montarSudoku;
  window.__scene.getSudokuState = () => sudokuInputs;
  window.__scene.SUDOKU_SOL = SUDOKU_SOL;

  const poltronaGato = document.getElementById("poltrona-gato");
  if (poltronaGato) {
    poltronaGato.addEventListener("click", abrirSudoku);
    window.bindHoverCursor?.(poltronaGato);
  }

  if (fecharSudoku) fecharSudoku.addEventListener("click", fecharSudokuModal);
  if (overlaySudoku) overlaySudoku.addEventListener("click", (e) => { if (e.target === overlaySudoku) fecharSudokuModal(); });
  document.addEventListener("keydown", (e) => {
    if (!overlaySudoku || overlaySudoku.classList.contains("escondido")) return;
    if (e.key === "Escape") fecharSudokuModal();
  });

  if (btnSudokuLimpar) btnSudokuLimpar.addEventListener("click", limparSudoku);
  if (btnSudokuVerificar) btnSudokuVerificar.addEventListener("click", verificarSudoku);
})();

// conquistas + reset
(() => {
  const ACH_KEY = "platina_ach_v3";
  const STAR_KEY = "platina_stars_v3";
  const STAR_COLLECT_KEY = "platina_star_collected_v3";


  const hudEstrelas = document.getElementById("hud-moedas");
  const hudTrofeus = document.getElementById("hud-trofeus");
  const hudTotal = document.getElementById("hud-total");

  const btnConquistas = document.getElementById("btn-conquistas");
  const overlayConq = document.getElementById("overlay-conquistas");
  const fecharConq = document.getElementById("fechar-conquistas");
  const conqLista = document.getElementById("conq-lista");
  const conqEstrelas = document.getElementById("conq-moedas");
  const conqProgresso = document.getElementById("conq-progresso");

  const toasts = document.getElementById("toasts");
  const estrelasLayer = document.getElementById("coins-layer");

  const conqCard = overlayConq ? overlayConq.querySelector(".conq-card") : null;

  if (!btnConquistas || !overlayConq || !estrelasLayer) return;


  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { }
  }

  function toast(msg) {
    if (!toasts) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    toasts.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  // state
  let achState = loadJSON(ACH_KEY, {});
  let estrelas = Number(localStorage.getItem(STAR_KEY) || "0");
  let starCollected = loadJSON(STAR_COLLECT_KEY, {});

  const conquistas = [
    { id: "primeiro_passo", nome: "Primeiro passo", desc: "interagiu com qualquer coisa do cenário", icone: "✨" },
    { id: "ronrom", nome: "Ronrom desbloqueado", desc: "passou o cursor no gatinho da mesa", icone: "🐾" },
    { id: "carta", nome: "Correio fofo", desc: "abriu a cartinha do envelope", icone: "💌" },
    { id: "noite", nome: "Modo noturno", desc: "ligou a noite no interruptor", icone: "🌙" },
    { id: "musiquinha", nome: "DJ do amor", desc: "deu play na vitrola", icone: "🎶" },
    { id: "album_quadro", nome: "Galeria", desc: "abriu o álbum do quadro", icone: "🖼️" },
    { id: "album_livro", nome: "Livro de memórias", desc: "abriu o álbum do livrinho", icone: "📖" },
    { id: "memoria_win", nome: "Estáticos clássicos", desc: "zerou o joguinho da memória", icone: "🧠" },
    { id: "sudoku_win", nome: "Sudoku do gatinho", desc: "resolveu o sudoku perfeito (0 erros)", icone: "🔢" },
    { id: "bandeira_13", nome: "Segredinho 13/13", desc: "ativou o segredo da bandeira", icone: "🕵️" },
    { id: "stars_all", nome: "Colecionadora de estrelas", desc: "coletou todas as ⭐ escondidas", icone: "⭐" },


    { id: "cat_1", nome: "Carinho perfeito", desc: "acertou 1 carinho no timing", icone: "🐾" },
    { id: "cat_3", nome: "Trinca de carinho", desc: "3 perfeitos seguidos no gatinho", icone: "⭐" },
    { id: "cat_hard_3", nome: "Hardcore do ronrom", desc: "3 perfeitos seguidos no modo hard", icone: "💀" },

    { id: "mq_win", nome: "Ouvido bom", desc: "passou no quiz da vitrola (5 rounds)", icone: "🎶" },
    { id: "mq_perfeito", nome: "Ouvido perfeito", desc: "zerou o quiz sem errar", icone: "🏅" },
    { id: "mq_rapido", nome: "Speed listener", desc: "zerou o quiz em tempo rápido", icone: "⚡" },

    { id: "platina", nome: "PLATINA!", desc: "desbloqueou todas as conquistas", icone: "🏆" },
  ];

  const idsBasePlatina = conquistas.filter(c => c.id !== "platina").map(c => c.id);

  function persist() {
    saveJSON(ACH_KEY, achState);
    localStorage.setItem(STAR_KEY, String(estrelas));
    saveJSON(STAR_COLLECT_KEY, starCollected);
  }

  function totalUnlocked() {
    return conquistas.filter(c => !!achState[c.id]).length;
  }

  function renderHUD() {
    const total = conquistas.length;
    if (hudTotal) hudTotal.textContent = String(total);
    if (hudTrofeus) hudTrofeus.textContent = String(totalUnlocked());
    if (hudEstrelas) hudEstrelas.textContent = String(estrelas);

    if (conqEstrelas) conqEstrelas.textContent = String(estrelas);
    if (conqProgresso) conqProgresso.textContent = `${totalUnlocked()}/${total}`;
  }

  function renderConquistas() {
    if (!conqLista) return;
    conqLista.innerHTML = "";

    conquistas.forEach((c) => {
      const item = document.createElement("div");
      item.className = "conq-item" + (achState[c.id] ? "" : " locked");

      const ic = document.createElement("div");
      ic.className = "conq-icone";
      ic.textContent = c.icone;

      const textos = document.createElement("div");
      textos.className = "conq-textos";

      const nome = document.createElement("div");
      nome.className = "conq-nome";
      nome.textContent = c.nome;

      const desc = document.createElement("div");
      desc.className = "conq-desc";
      desc.textContent = c.desc;

      textos.appendChild(nome);
      textos.appendChild(desc);
      item.appendChild(ic);
      item.appendChild(textos);

      conqLista.appendChild(item);
    });
  }

  function openConquistas() {
    overlayConq.classList.remove("escondido");
    overlayConq.setAttribute("aria-hidden", "false");
    renderHUD();
    renderConquistas();
  }

  function closeConquistas() {
    overlayConq.classList.add("escondido");
    overlayConq.setAttribute("aria-hidden", "true");
  }

  function unlock(id) {
    if (achState[id]) return;

    achState[id] = true;
    if (!achState.primeiro_passo) achState.primeiro_passo = true;

    const baseOk = idsBasePlatina.every(x => !!achState[x]);
    if (baseOk) achState.platina = true;

    persist();

    const c = conquistas.find(x => x.id === id);
    if (c) toast(`🏆 ${c.nome} desbloqueada!`);
    if (id !== "primeiro_passo" && achState.primeiro_passo) toast("✨ Primeiro passo desbloqueado!");
    if (achState.platina) toast("🏆 PLATINOU!!! ⭐⭐🏆");

    renderHUD();
    renderConquistas();
  }

  function addStar(n) {
    estrelas += n;
    persist();
    renderHUD();
  }

  // expõe API pro resto (minigames)
  window.__platina = window.__platina || {};
  window.__platina.unlock = unlock;
  window.__platina.toast = toast;

  // ⭐ estrelas escondidas
  const STARS = [
    { id: "star_planta", x: 6, y: 78 },
    { id: "star_vitrola", x: 16, y: 70 },
    { id: "star_poltrona", x: 45, y: 76 },
    { id: "star_mesa", x: 74, y: 78 },
    { id: "star_bandeira", x: 90, y: 20 },

    { id: "star_prateleira", x: 33, y: 28 },
    { id: "star_quadro", x: 83, y: 38 },
    { id: "star_tv", x: 86, y: 72 },
    { id: "star_lampada", x: 63, y: 18 },
    { id: "star_album", x: 22, y: 42 },
    { id: "star_tapete", x: 52, y: 88 },
    { id: "star_cantinho", x: 96, y: 92 },
  ];

  function spawnStars() {
    estrelasLayer.innerHTML = "";

    STARS.forEach((s) => {
      if (starCollected[s.id]) return;

      const el = document.createElement("button");
      el.type = "button";
      el.className = "coin";
      el.textContent = "⭐";
      el.style.left = `${s.x}%`;
      el.style.top = `${s.y}%`;
      el.setAttribute("aria-label", "Estrelinha");

      window.bindHoverCursor?.(el);

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        starCollected[s.id] = true;
        persist();

        el.remove();
        addStar(1);
        toast("⭐ +1 estrelinha!");

        const faltando = STARS.some(x => !starCollected[x.id]);
        if (!faltando) {
          toast("⭐ coletou TODAS as estrelinhas!");
          unlock("stars_all");
        }
      });

      estrelasLayer.appendChild(el);
    });
  }

  // modal binds
  btnConquistas.addEventListener("click", (e) => { e.stopPropagation(); openConquistas(); });
  window.bindHoverCursor?.(btnConquistas);

  if (fecharConq) {
    window.bindHoverCursor?.(fecharConq);
    fecharConq.addEventListener("click", closeConquistas);
  }

  overlayConq.addEventListener("click", (e) => { if (e.target === overlayConq) closeConquistas(); });
  document.addEventListener("keydown", (e) => {
    if (!overlayConq || overlayConq.classList.contains("escondido")) return;
    if (e.key === "Escape") closeConquistas();
  });

  // hooks
  const gatoMesaEl = document.getElementById("gato-mesa");
  if (gatoMesaEl) gatoMesaEl.addEventListener("mouseenter", () => unlock("ronrom"));

  const envelopeEl = document.getElementById("envelope");
  if (envelopeEl) envelopeEl.addEventListener("click", () => unlock("carta"));

  const interruptorEl = document.getElementById("interruptor");
  if (interruptorEl) {
    interruptorEl.addEventListener("click", () => {
      setTimeout(() => {
        if (document.body.classList.contains("noite")) unlock("noite");
      }, 0);
    });
  }

  const botaoVitrolaEl = document.getElementById("botao-vitrola");
  if (botaoVitrolaEl) {
    botaoVitrolaEl.addEventListener("click", () => {
      setTimeout(() => {
        try {
          const m = window.__scene?.musicaAtual;
          if (m && !m.paused) unlock("musiquinha");
        } catch { }
      }, 0);
    });
  }

  const quadroEl = document.getElementById("quadro-parede");
  if (quadroEl) quadroEl.addEventListener("click", () => unlock("album_quadro"));

  const livroEl = document.getElementById("livro-album");
  if (livroEl) livroEl.addEventListener("click", () => unlock("album_livro"));

  const gameFinalEl = document.getElementById("game-final");
  if (gameFinalEl) {
    const obs = new MutationObserver(() => {
      if (!gameFinalEl.classList.contains("escondido")) unlock("memoria_win");
    });
    obs.observe(gameFinalEl, { attributes: true, attributeFilter: ["class"] });
  }

  const overlayPrintEl = document.getElementById("overlay-print");
  if (overlayPrintEl) {
    const obsP = new MutationObserver(() => {
      if (!overlayPrintEl.classList.contains("escondido")) unlock("bandeira_13");
    });
    obsP.observe(overlayPrintEl, { attributes: true, attributeFilter: ["class"] });
  }

  const sudokuVerifyBtn = document.getElementById("sudoku-verificar");
  if (sudokuVerifyBtn) {
    sudokuVerifyBtn.addEventListener("click", () => {
      setTimeout(() => {
        try {
          const inputs = window.__scene?.getSudokuState?.();
          const SOL = window.__scene?.SUDOKU_SOL;
          if (!inputs || !SOL) return;

          for (const row of inputs) {
            for (const cell of row) {
              const val = cell.input.value ? Number(cell.input.value) : 0;
              if (val !== SOL[cell.r][cell.c]) return;
            }
          }
          unlock("sudoku_win");
        } catch { }
      }, 0);
    });
  }

  // reset com botao + confirmação 

  function ensureResetOverlay() {
    let o = document.getElementById("overlay-reset");
    if (o) return o;

    o = document.createElement("div");
    o.id = "overlay-reset";
    o.className = "overlay escondido";
    o.setAttribute("aria-hidden", "true");

    o.innerHTML = `
      <div class="modal-confirm">
        <h3 class="confirm-title">Resetar tudo?</h3>
        <p class="confirm-desc">Isso vai zerar conquistas e recolocar todas as ⭐ no cenário.</p>
        <div class="confirm-actions">
          <button id="cancelar-reset" class="btn-secondary" type="button">Cancelar</button>
          <button id="confirmar-reset" class="btn-danger" type="button">Resetar</button>
        </div>
      </div>
    `;

    document.body.appendChild(o);

    const cancelar = o.querySelector("#cancelar-reset");
    const confirmar = o.querySelector("#confirmar-reset");

    cancelar?.addEventListener("click", closeResetConfirm);
    confirmar?.addEventListener("click", () => {
      closeResetConfirm();
      resetarTudoDoJogo();
    });

    o.addEventListener("click", (e) => {
      if (e.target === o) closeResetConfirm();
    });

    document.addEventListener("keydown", (e) => {
      const oo = document.getElementById("overlay-reset");
      if (!oo || oo.classList.contains("escondido")) return;
      if (e.key === "Escape") closeResetConfirm();
    });

    return o;
  }

  function openResetConfirm() {
    const o = ensureResetOverlay();
    o.classList.remove("escondido");
    o.setAttribute("aria-hidden", "false");
  }

  function closeResetConfirm() {
    const o = document.getElementById("overlay-reset");
    if (!o) return;
    o.classList.add("escondido");
    o.setAttribute("aria-hidden", "true");
  }

  function resetarTudoDoJogo() {

    achState = {};
    estrelas = 0;
    starCollected = {};

    localStorage.removeItem(ACH_KEY);
    localStorage.removeItem(STAR_KEY);
    localStorage.removeItem(STAR_COLLECT_KEY);


    try { window.__scene?.resetarVitrola?.(); } catch { }
    try { window.__scene?.pararNotas?.(); } catch { }
    try { window.__scene?.resetBandeira?.(); } catch { }
    try { window.__scene?.setNoite?.(false); } catch { }
    try { window.__scene?.setAbajur?.(false); } catch { }
    try { window.__scene?.resetarJogo?.(); } catch { }
    try { window.__scene?.montarSudoku?.(); } catch { }

    // fecha modal conquistas e respawna as estrelas
    closeConquistas();
    spawnStars();

    renderHUD();
    renderConquistas();
    toast("🧼 resetou TUDO! bora platinar de novo ⭐");
  }


  let btnReset = document.getElementById("btn-resetar-tudo");
  if (!btnReset) {
    btnReset = document.createElement("button");
    btnReset.id = "btn-resetar-tudo";
    btnReset.type = "button";
    btnReset.className = "btn-reset";
    btnReset.textContent = "Resetar";
    (conqCard || overlayConq).appendChild(btnReset);
  }

  window.bindHoverCursor?.(btnReset);
  btnReset.addEventListener("click", (e) => {
    e.stopPropagation();
    openResetConfirm();
  });

  // boot
  renderHUD();
  renderConquistas();
  spawnStars();
})();

//   MINIGAME (4) GATO TIMING + (3) QUIZ VITROLA

(() => {
  const api = window.__platina || {};
  const unlock = (id) => { try { api.unlock && api.unlock(id); } catch { } };
  const toast = (msg) => { try { api.toast && api.toast(msg); } catch { } };

  function ensureCatHud() {
    let hud = document.getElementById("cat-timer");
    if (hud) return hud;

    hud = document.createElement("div");
    hud.id = "cat-timer";
    hud.className = "cat-timer escondido";
    hud.setAttribute("aria-hidden", "true");
    hud.innerHTML = `
      <div class="ct-title">🐾 carinho perfeito</div>
      <div class="ct-bar">
        <div id="ct-sweet" class="ct-sweet"></div>
        <div id="ct-cursor" class="ct-cursor"></div>
      </div>
      <div class="ct-sub">
        <span id="ct-streak">sequência: 0</span>
        <span id="ct-mode">modo: normal</span>
      </div>
      <div id="ct-tip" class="ct-tip">tira o mouse do gatinho na faixa ⭐</div>
    `;
    document.body.appendChild(hud);
    return hud;
  }

  // tempo do apolo
  const gato = document.getElementById("gato-mesa");
  const hud = ensureCatHud();
  const ctCursor = document.getElementById("ct-cursor");
  const ctSweet = document.getElementById("ct-sweet");
  const ctStreak = document.getElementById("ct-streak");
  const ctMode = document.getElementById("ct-mode");
  const ctTip = document.getElementById("ct-tip");

  let catRAF = null;
  let catStart = 0;
  let catSpeed = 1.35;
  let streak = 0;
  let hardUnlocked = false;
  let hardMode = false;

  function showCatHud() {
    if (!hud) return;
    hud.classList.remove("escondido");
    hud.setAttribute("aria-hidden", "false");
  }
  function hideCatHud() {
    if (!hud) return;
    hud.classList.add("escondido");
    hud.setAttribute("aria-hidden", "true");
    hud.classList.remove("ct-ok", "ct-bad");
  }

  function setSweetZone() {
    if (!ctSweet) return;
    const left = hardMode ? 68 : 60;
    const width = hardMode ? 10 : 18;
    ctSweet.style.left = `${left}%`;
    ctSweet.style.width = `${width}%`;
    if (ctMode) ctMode.textContent = `modo: ${hardMode ? "hard" : "normal"}`;
  }

  function updateStreakUI() {
    if (ctStreak) ctStreak.textContent = `sequência: ${streak}`;
  }

  function inSweet(pct) {
    const sweetLeft = parseFloat(ctSweet?.style.left || "60");
    const sweetWidth = parseFloat(ctSweet?.style.width || "18");
    return pct >= sweetLeft && pct <= (sweetLeft + sweetWidth);
  }

  function loopCat(t) {
    if (!catStart) catStart = t;
    const elapsed = (t - catStart) / 1000;
    const raw = (elapsed * catSpeed) % 2;
    const pct = raw <= 1 ? raw * 100 : (2 - raw) * 100;

    if (ctCursor) ctCursor.style.left = `calc(${pct}% - 5px)`;
    catRAF = requestAnimationFrame(loopCat);
  }

  function startCat() {
    if (!gato || !hud) return;
    showCatHud();
    setSweetZone();
    updateStreakUI();
    if (ctTip) ctTip.textContent = "tira o mouse do gatinho na faixa ⭐";

    catStart = 0;
    cancelAnimationFrame(catRAF);
    catRAF = requestAnimationFrame(loopCat);
  }

  function stopCatAndJudge() {
    if (!hud || !ctCursor || !ctSweet) return;

    cancelAnimationFrame(catRAF);
    catRAF = null;

    const match = (ctCursor.style.left || "").match(/calc\(([\d.]+)%/);
    const pct = match ? Number(match[1]) : 0;

    const ok = inSweet(pct);

    hud.classList.remove("ct-ok", "ct-bad");
    hud.classList.add(ok ? "ct-ok" : "ct-bad");

    if (ok) {
      streak++;
      updateStreakUI();
      unlock("cat_1");
      toast("🐾 carinho perfeito!");

      if (!hardUnlocked && streak >= 3 && !hardMode) {
        hardUnlocked = true;
        toast("💀 modo HARD liberado no gatinho!");
      }

      if (streak >= 3) {
        if (hardMode) unlock("cat_hard_3");
        else unlock("cat_3");

        toast(hardMode ? "💀 HARD: 3 perfeitos!" : "⭐ 3 perfeitos seguidos!");
        streak = 0;
        updateStreakUI();

        if (hardUnlocked) hardMode = true;
      }
    } else {
      streak = 0;
      updateStreakUI();
      toast("😭 quase! tenta de novo");
    }

    setTimeout(() => hideCatHud(), 650);
  }

  if (gato) {
    gato.addEventListener("mouseenter", startCat);
    gato.addEventListener("mouseleave", stopCatAndJudge);
  }


  function ensureQuizOverlay() {
    let overlay = document.getElementById("overlay-musicquiz");
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.id = "overlay-musicquiz";
    overlay.className = "overlay escondido";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
      <div class="mq-card" role="dialog" aria-modal="true" aria-label="Quiz da Vitrola">
        <button id="mq-fechar" class="fechar-mini" aria-label="Fechar">×</button>

        <div class="mq-topo">
          <div class="mq-titulo">🎶 quiz da vitrola</div>
          <div class="mq-sub">
            <span id="mq-round">round 1/5</span> •
            <span id="mq-erros">erros 0/1</span> •
            <span id="mq-tempo">0.0s</span>
          </div>
        </div>

        <div class="mq-centro">
          <button id="mq-tocar" class="mq-btn" type="button">▶ ouvir trecho</button>
          <div id="mq-msg" class="mq-msg">ouve e escolhe o álbum certo ✨</div>
        </div>

        <div id="mq-opcoes" class="mq-opcoes"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  // quizz da vitrola
  const overlay = ensureQuizOverlay();
  const fechar = document.getElementById("mq-fechar");
  const btnTocar = document.getElementById("mq-tocar");
  const msg = document.getElementById("mq-msg");
  const boxOpcoes = document.getElementById("mq-opcoes");
  const uiRound = document.getElementById("mq-round");
  const uiErros = document.getElementById("mq-erros");
  const uiTempo = document.getElementById("mq-tempo");

  const vitrolaBtn = document.getElementById("botao-vitrola");

  function getAlbumsDisponiveis() {
    const nodes = Array.from(document.querySelectorAll(".album"));
    const list = nodes
      .map((el) => {
        const n = el.dataset.album;
        const img = el.querySelector("img");
        return n ? { n: String(n), cover: img ? img.src : null } : null;
      })
      .filter(Boolean);

    return list.length ? list : [
      { n: "1", cover: null },
      { n: "2", cover: null },
      { n: "3", cover: null },
    ];
  }

  let albums = getAlbumsDisponiveis();
  let currentCorrect = null;
  let options = [];
  let round = 1;
  let erros = 0;
  const maxErros = 1;
  const totalRounds = 5;
  let audio = null;
  let startTime = 0;
  let timerInt = null;
  let playedThisRound = false;

  function fmt(s) { return `${s.toFixed(1)}s`; }

  function openQuiz() {
    albums = getAlbumsDisponiveis();

    overlay.classList.remove("escondido");
    overlay.setAttribute("aria-hidden", "false");

    round = 1;
    erros = 0;
    playedThisRound = false;
    startTime = performance.now();

    if (msg) msg.textContent = "ouve e escolhe o álbum certo ✨";

    updateUI();
    nextRound();

    clearInterval(timerInt);
    timerInt = setInterval(() => {
      if (!uiTempo) return;
      uiTempo.textContent = fmt((performance.now() - startTime) / 1000);
    }, 100);

    window.bindHoverCursor?.(btnTocar);
  }

  function closeQuiz() {
    overlay.classList.add("escondido");
    overlay.setAttribute("aria-hidden", "true");
    clearInterval(timerInt);
    timerInt = null;
    stopAudio();
  }

  function stopAudio() {
    try {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    } catch { }
    audio = null;
  }

  function updateUI() {
    if (uiRound) uiRound.textContent = `round ${round}/${totalRounds}`;
    if (uiErros) uiErros.textContent = `erros ${erros}/${maxErros}`;
    if (uiTempo && startTime) uiTempo.textContent = fmt((performance.now() - startTime) / 1000);
  }

  function pickDifferent(arr, count, excludeN) {
    const pool = arr.filter(x => x.n !== excludeN);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count);
  }

  function nextRound() {
    playedThisRound = false;
    stopAudio();

    currentCorrect = albums[Math.floor(Math.random() * albums.length)];

    const wrongs = pickDifferent(albums, 3, currentCorrect.n);
    options = [currentCorrect, ...wrongs];

    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    renderOptions();
    updateUI();
  }

  function renderOptions() {
    if (!boxOpcoes) return;
    boxOpcoes.innerHTML = "";

    options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mq-opcao";

      const cover = document.createElement(opt.cover ? "img" : "div");
      cover.className = "mq-cover";
      if (opt.cover) cover.src = opt.cover;
      else cover.textContent = "📀";

      const texts = document.createElement("div");
      const t1 = document.createElement("div");
      t1.className = "mq-label";
      t1.textContent = `álbum ${opt.n}`;

      const t2 = document.createElement("div");
      t2.className = "mq-small";
      t2.textContent = "clique pra escolher";

      texts.appendChild(t1);
      texts.appendChild(t2);

      b.appendChild(cover);
      b.appendChild(texts);

      window.bindHoverCursor?.(b);
      b.addEventListener("click", () => choose(opt.n, b));

      boxOpcoes.appendChild(b);
    });
  }

  async function playSnippet() {
    if (!currentCorrect) return;

    stopAudio();

    const src = `music/music-${currentCorrect.n}.mp3`;
    audio = new Audio(src);
    audio.volume = 0.85;

    let start = 6 + Math.random() * 22;
    try { audio.currentTime = start; } catch { start = 0; }

    playedThisRound = true;

    try {
      await audio.play();
    } catch {
      if (msg) msg.textContent = "seu navegador travou o áudio 😭 tenta clicar de novo";
      return;
    }

    setTimeout(() => {
      try { audio.pause(); } catch { }
    }, 1600);
  }

  function choose(n, btnEl) {
    if (!currentCorrect) return;

    if (!playedThisRound) {
      if (msg) msg.textContent = "clica em “ouvir trecho” primeiro, linda";
      return;
    }

    const ok = String(n) === String(currentCorrect.n);

    const all = boxOpcoes ? boxOpcoes.querySelectorAll(".mq-opcao") : [];
    all.forEach(el => el.disabled = true);

    btnEl.classList.add(ok ? "ok" : "bad");

    if (!ok) {
      erros++;
      updateUI();
      if (msg) msg.textContent = `errou 😭 era o álbum ${currentCorrect.n}`;
    } else {
      if (msg) msg.textContent = `acertou! heheh álbum ${currentCorrect.n}`;
    }

    setTimeout(() => {
      if (erros > maxErros) {
        stopAudio();
        toast("💔 quiz falhou… tenta de novo!");
        if (msg) msg.textContent = "você perdeu 😭 abre de novo pra tentar";
        return;
      }

      if (round >= totalRounds) {
        stopAudio();
        const totalTime = (performance.now() - startTime) / 1000;

        unlock("mq_win");
        if (erros === 0) unlock("mq_perfeito");
        if (totalTime <= 25.0) unlock("mq_rapido");

        toast("🎶 quiz completo!");
        if (msg) msg.textContent = `WIN! tempo ${totalTime.toFixed(1)}s • erros ${erros}/${maxErros}`;

        setTimeout(() => closeQuiz(), 1500);
        return;
      }

      round++;
      nextRound();
    }, 650);
  }

  if (btnTocar) btnTocar.addEventListener("click", playSnippet);
  if (fechar) fechar.addEventListener("click", closeQuiz);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeQuiz();
  });

  document.addEventListener("keydown", (e) => {
    if (!overlay || overlay.classList.contains("escondido")) return;
    if (e.key === "Escape") closeQuiz();
  });

  // abrir quiz: duplo clique 
  if (vitrolaBtn) {
    vitrolaBtn.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      openQuiz();
    });
  }

  // atalho Q
  document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() !== "q") return;
    if (!overlay.classList.contains("escondido")) return;
    openQuiz();
  });
})();


