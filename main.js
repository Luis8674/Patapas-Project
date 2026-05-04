// Definição dos tempos restantes iniciais (em segundos) baseados nos seus dados
const prazos = [
    { id: "timer-1", anos: 7, meses: 8, dias: 21, h: 13, min: 24, seg: 11 },
    { id: "timer-2", anos: 6, meses: 4, dias: 19, h: 11, min: 16, seg: 18 },
    { id: "timer-3", anos: 8, meses: 11, dias: 2, h: 9, min: 19, seg: 54 }
];

// Função para converter tudo em segundos totais (aproximado)
function calcularSegundosTotais(p) {
    return (p.anos * 31536000) + (p.meses * 2592000) + (p.dias * 86400) + (p.h * 3600) + (p.min * 60) + p.seg;
}

// Inicializa os contadores
let temposRestantes = prazos.map(p => ({
    id: p.id,
    totalSegundos: calcularSegundosTotais(p)
}));

function atualizarContadores() {
    temposRestantes.forEach(item => {
        if (item.totalSegundos > 0) {
            item.totalSegundos--;

            const anos = Math.floor(item.totalSegundos / 31536000);
            const meses = Math.floor((item.totalSegundos % 31536000) / 2592000);
            const dias = Math.floor((item.totalSegundos % 2592000) / 86400);
            const horas = Math.floor((item.totalSegundos % 86400) / 3600);
            const mins = Math.floor((item.totalSegundos % 3600) / 60);
            const segs = item.totalSegundos % 60;

            document.getElementById(item.id).innerHTML = 
                `${anos}a ${meses}m ${dias}d <br> ${horas}h ${mins}m ${segs}s`;
        } else {
            document.getElementById(item.id).innerHTML = "Objetivo Alcançado! 🎉";
        }
    });
}

// Atualiza a cada 1 segundo
setInterval(atualizarContadores, 1000);