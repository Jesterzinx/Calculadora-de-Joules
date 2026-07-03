// ==========================================
// E = mc² | Script Principal
// ==========================================

// Velocidade da luz (m/s)
const VELOCIDADE_DA_LUZ = 299792458;

// ==========================================
// Calculadora
// ==========================================

function calcularEnergia() {

    const massaInput = document.getElementById("massa");
    const resultado = document.getElementById("resultado");

    const massa = parseFloat(massaInput.value);

    if (isNaN(massa) || massa < 0) {
        resultado.innerHTML =
            "⚠️ Digite uma massa válida maior ou igual a zero.";
        resultado.style.color = "#ff5555";
        return;
    }

    const energia = massa * Math.pow(VELOCIDADE_DA_LUZ, 2);

    resultado.innerHTML =
        `⚡ Energia = <strong>${energia.toExponential(5)} Joules</strong>`;

    resultado.style.color = "#00ff88";
}

// ==========================================
// Enter para calcular
// ==========================================

const campoMassa = document.getElementById("massa");

if (campoMassa) {

    campoMassa.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            calcularEnergia();

        }

    });

}

// ==========================================
// Fade ao rolar
// ==========================================

const elementos = document.querySelectorAll(
    ".card, .glass, .diagram, .section h2"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            entry.target.style.transition = "all .8s ease";

        }

    });

},
{
    threshold: 0.15
});

elementos.forEach((el) => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";

    observer.observe(el);

});

// ==========================================
// Botão "Explorar"
// ==========================================

const botao = document.querySelector(".btn");

if (botao) {

    botao.addEventListener("click", function () {

        console.log("Explorando a ciência!");

    });

}

// ==========================================
// Efeito de brilho nos cards
// ==========================================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
        radial-gradient(
        circle at ${x}px ${y}px,
        rgba(0,255,136,.20),
        rgba(255,255,255,.08) 70%)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "rgba(255,255,255,.08)";

    });

});

// ==========================================
// Mensagem no Console
// ==========================================

console.log("%cBem-vindo ao mundo da Ciência!",
"color:#00ff88;font-size:18px;font-weight:bold;");

console.log("E = mc²");
console.log("Inspirado no espírito científico de Dr. Stone.");