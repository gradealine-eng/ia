
const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Assim que saiu da escola você se depara com uma nova tecnologia, um chat que consegue responder todas as dúvidas que uma pessoa pode ter, ele também gera imagens e áudios hiper-realistas. Qual o primeiro pensamento?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "No início ficou com medo do que essa tecnologia pode fazer."
            },
            {
                texto: "Isso é maravilhoso!",
                afirmacao: "Quis saber como usar IA no seu dia a dia."
            }
        ]
    },
    {
        enunciado: "Com a descoberta dessa tecnologia, você percebe que ela pode mudar o mundo. O que pensa sobre isso?",
        alternativas: [
            {
                texto: "A IA pode ajudar muito as pessoas.",
                afirmacao: "Você acredita que a inteligência artificial pode facilitar a vida das pessoas."
            },
            {
                texto: "A IA pode trazer problemas.",
                afirmacao: "Você percebe que essa tecnologia também apresenta riscos."
            }
        ]
    },
    {
        enunciado: "Na escola, você recebe uma atividade e pode utilizar inteligência artificial. O que decide fazer?",
        alternativas: [
            {
                texto: "Usar a IA para ajudar nos estudos.",
                afirmacao: "Você aprendeu que a IA pode ser uma ferramenta útil para estudar."
            },
            {
                texto: "Fazer a atividade sem IA.",
                afirmacao: "Você prefere desenvolver suas próprias habilidades."
            }
        ]
    },
    {
        enunciado: "Você descobre que algumas pessoas utilizam IA para espalhar notícias falsas. Qual sua atitude?",
        alternativas: [
            {
                texto: "Verificar as informações antes de compartilhar.",
                afirmacao: "Você entende a importância de verificar as informações na internet."
            },
            {
                texto: "Não me preocupar com isso.",
                afirmacao: "Você percebe que precisa prestar mais atenção ao conteúdo que encontra."
            }
        ]
    },
    {
        enunciado: "Como você imagina o futuro da inteligência artificial?",
        alternativas: [
            {
                texto: "Um futuro cheio de oportunidades!",
                afirmacao: "Você acredita que a IA pode trazer grandes avanços para a humanidade."
            },
            {
                texto: "Um futuro que exige cuidados!",
                afirmacao: "Você acredita que a IA precisa ser utilizada com responsabilidade e limites."
            }
        ]
    }
];

let perguntaAtual = 0;
let historiaFinal = "";

function mostraPergunta() {
    if (perguntaAtual >= perguntas.length) {
        mostraResultado();
        return;
    }

    const pergunta = perguntas[perguntaAtual];

    caixaPerguntas.textContent = pergunta.enunciado;
    caixaAlternativas.innerHTML = "";

    pergunta.alternativas.forEach((alternativa) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa.texto;

        botao.addEventListener("click", () => {
            historiaFinal += alternativa.afirmacao + " ";
            perguntaAtual++;
            mostraPergunta();
        });

        caixaAlternativas.appendChild(botao);
    });
}

function mostraResultado() {
    caixaPerguntas.textContent = "O futuro da IA também depende de você!";
    caixaAlternativas.innerHTML = "";

    caixaResultado.style.display = "block";
    textoResultado.textContent = historiaFinal;

    const botaoReiniciar = document.createElement("button");
    botaoReiniciar.textContent = "Jogar novamente";

    botaoReiniciar.addEventListener("click", reiniciarJogo);

    caixaAlternativas.appendChild(botaoReiniciar);
}

function reiniciarJogo() {
    perguntaAtual = 0;
    historiaFinal = "";

    caixaResultado.style.display = "none";

    mostraPergunta();
}

caixaResultado.style.display = "none";

mostraPergunta();
