// Função para gerar opções coerentes baseadas no texto da pergunta
function gerarOpcoesPorPergunta(texto) {
  texto = texto.toLowerCase();

  if (texto.includes("café da manhã")) return ["🍞", "🍳", "🍉"];
  if (texto.includes("recreio") || texto.includes("brincar")) return ["⚽", "🎨", "🎮"];
  if (texto.includes("sentindo")) return ["😀", "😐", "😡"];
  if (texto.includes("superpoder")) return ["🦸‍♂️", "🕵️‍♀️", "🚀"];
  if (texto.includes("lanche")) return ["🍎", "🍪", "🍩"];
  if (texto.includes("desempenho") || texto.includes("tarefas")) return ["🏆", "👍", "😕"];
  if (texto.includes("desenho") || texto.includes("animado")) return ["🐰", "🦊", "🐶"];
  if (texto.includes("dia")) return ["☀️", "⛅", "🌧️"];
  if (texto.includes("brincadeira")) return ["🏀", "🚴‍♂️", "🎲"];

  // fallback padrão
  return ["😀", "😐", "😡"];
}

// Função que gera perguntas da IA (OpenRouter) e monta perguntas com opções
export async function gerarPerguntasIA() {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer API"
      },
      body: JSON.stringify({
        model: "openrouter/sonoma-dusk-alpha",
        messages: [
          {
            role: "system",
            content: "Você é um gerador de perguntas divertidas estilo infantil para um quiz do Bom Dia & Cia."
          },
          {
            role: "user",
            content: "Por favor, crie 7 perguntas curtas e divertidas em português para crianças, onde as respostas serão sempre emojis que representam sentimentos: " + 
              "😀 (positivo), 😐 (neutro), 😡 (negativo). " + 
              "Retorne apenas um array JSON com as perguntas, sem alternativas, assim: " + 
              "[\"Pergunta 1\", \"Pergunta 2\", ...]"
          }
        ],
        temperature: 0.8
      })
    });

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    let textoIA = data.choices?.[0]?.message?.content;

    if (!textoIA) throw new Error("Resposta da IA inválida");

    textoIA = textoIA.trim();

    let perguntasTexto = JSON.parse(textoIA);

    // Monta perguntas com opções automáticas
    const perguntas = perguntasTexto.map((texto, i) => ({
      texto,
      opcoes: gerarOpcoesPorPergunta(texto),
      proxima: i === perguntasTexto.length - 1 ? "final" : i + 1
    }));

    return perguntas;

  } catch (error) {
    console.error("Erro ao gerar perguntas pela IA:", error);

    // Fallback: perguntas padrão com opções fixas
    const perguntasFixas = [
      "Qual foi a parte mais divertida do seu café da manhã?",
      "O que você prefere fazer na hora do recreio?",
      "Como você está se sentindo hoje?",
      "Qual superpoder você gostaria de ter?",
      "Qual seu lanche favorito?",
      "Como foi seu desempenho nas tarefas hoje?",
      "Qual seu desenho animado preferido?"
    ];

    return perguntasFixas.map((texto, i) => ({
      texto,
      opcoes: gerarOpcoesPorPergunta(texto),
      proxima: i === perguntasFixas.length - 1 ? "final" : i + 1
    }));
  }
}

// Lista de prêmios
export const premios = [
  {
    nome: "Nota de R$ 1000,00",
    imagem: "https://i.pinimg.com/736x/b9/56/ee/b956eebb8efa29cccf5aa0986a954dc6.jpg"
  },
  {
    nome: "Polystation 2",
    imagem: "https://m.media-amazon.com/images/I/41EGdDTWETL._UF1000,1000_QL80_.jpg"
  },
  {
    nome: "Par de patins cor de rosa",
    imagem: "https://m.media-amazon.com/images/I/61-LBkSFYLL.jpg"
  },
  {
    nome: "Kit de guloseimas",
    imagem: "https://img.elo7.com.br/product/zoom/4CF4E04/kit-guloseimas-personalizado-personalizados-lembrancinhas-balde-guloseimas-festa.jpg"
  },
  {
    nome: "Tabuleira de Guerra",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKqE9PT3Wyve9qLlptmPj1Y23ZFlRYCMFLgg&s"
  }
];

export function sortearPremio() {
  const indice = Math.floor(Math.random() * premios.length);
  return premios[indice];
}
