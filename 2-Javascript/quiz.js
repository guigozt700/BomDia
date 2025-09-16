import { gerarPerguntasIA, sortearPremio } from "./perguntas.js";

const perguntaEl = document.getElementById("pergunta");
const opcoesDiv = document.getElementById("opcoes");
const quizContainer = document.getElementById("quizContainer");
const resultadoContainer = document.getElementById("resultadoContainer");
const slotImage = document.getElementById("slotImage");
const lever = document.getElementById("lever");
const diagnosticoContainer = document.getElementById("diagnosticoContainer");
const btnRestart = document.querySelector(".btn-restart");

let perguntas = [];
let respostas = [];
let premioSorteado = null;
let quizAtivo = true;

async function iniciarQuiz() {
  perguntas = await gerarPerguntasIA();
  respostas = [];
  premioSorteado = null;
  quizAtivo = true;

  diagnosticoContainer.textContent = "";
  diagnosticoContainer.classList.remove("show");
  btnRestart.style.display = "none";
  slotImage.src = "https://th.bing.com/th/id/R.96dc50ce0b1e9dc0df420fc247ce0063?rik=EXIScAiJVHWk9g&riu=http%3a%2f%2ff.i.uol.com.br%2ff5%2fgeral%2fimages%2f12060704.jpeg&ehk=rxHZ0KRUgtcyxQF0N3reiZMO%2f3htnVeGWDpmduztpJ4%3d&risl=&pid=ImgRaw&r=0"; // imagem padrão da roleta
  quizContainer.style.display = "block";
  resultadoContainer.style.display = "none";
  lever.style.pointerEvents = "auto";
  lever.style.backgroundColor = "#0077cc";

  mostrarPergunta(0);
}

function mostrarPergunta(index) {
  if (index === "final") {
    mostrarResultadoFinal();
    return;
  }
  const pergunta = perguntas[index];
  perguntaEl.textContent = pergunta.texto;
  opcoesDiv.innerHTML = "";

  pergunta.opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.textContent = opcao;
    btn.onclick = () => {
      if (!quizAtivo) return;
      respostas.push(opcao);
      mostrarPergunta(pergunta.proxima);
    };
    opcoesDiv.appendChild(btn);
  });
}

function mostrarResultadoFinal() {
  quizAtivo = false;
  quizContainer.style.display = "none";
  resultadoContainer.style.display = "flex";
  diagnosticoContainer.textContent = "";
  diagnosticoContainer.classList.remove("show");
  btnRestart.style.display = "none";

  slotImage.src = "https://th.bing.com/th/id/R.96dc50ce0b1e9dc0df420fc247ce0063?rik=EXIScAiJVHWk9g&riu=http%3a%2f%2ff.i.uol.com.br%2ff5%2fgeral%2fimages%2f12060704.jpeg&ehk=rxHZ0KRUgtcyxQF0N3reiZMO%2f3htnVeGWDpmduztpJ4%3d&risl=&pid=ImgRaw&r=0"; // imagem padrão roleta
  lever.style.pointerEvents = "auto";
  lever.style.backgroundColor = "#0077cc";

  let animando = false;

  lever.onclick = () => {
    if (animando) return;
    animando = true;
    lever.style.backgroundColor = "#005fa3";

    const imagensAnimacao = [
      "https://i.pinimg.com/736x/b9/56/ee/b956eebb8efa29cccf5aa0986a954dc6.jpg",
      "https://m.media-amazon.com/images/I/41EGdDTWETL._UF1000,1000_QL80_.jpg",
      "https://m.media-amazon.com/images/I/61-LBkSFYLL.jpg",
      "https://img.elo7.com.br/product/zoom/4CF4E04/kit-guloseimas-personalizado-personalizados-lembrancinhas-balde-guloseimas-festa.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKqE9PT3Wyve9qLlptmPj1Y23ZFlRYCMFLgg&s"
    ];

    let contador = 0;
    const intervalo = setInterval(() => {
      slotImage.src = imagensAnimacao[contador % imagensAnimacao.length];
      contador++;
    }, 150);

    setTimeout(() => {
      clearInterval(intervalo);
      premioSorteado = sortearPremio();
      slotImage.src = premioSorteado.imagem;
      diagnosticoContainer.innerHTML = `🎉 Parabéns! Você ganhou:<br><strong>${premioSorteado.nome}</strong> 🎁`;
      diagnosticoContainer.classList.add("show");
      lever.style.pointerEvents = "none";
      btnRestart.style.display = "inline-block";
      animando = false;
    }, 3500);
  };
}

btnRestart.onclick = () => {
  iniciarQuiz();
};

// Inicia o quiz assim que o script carregar
iniciarQuiz();
