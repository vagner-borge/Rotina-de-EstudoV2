
const prompt = require("prompt-sync")()

let materia = prompt("Qual matéria você estudou? ")
let conteudo = prompt("Qual conteúdo você estudou? ")
let tempoEstudo = Number(prompt("Quantos minutos você estudou? "))

let estudou = prompt("Você estudou hoje? (sim/não) ").toLowerCase()
estudou = estudou === "sim"

let exercicios = []

for (let i = 1; i <= 5; i++) {
    exercicios.push(Number(prompt(`Quantos exercícios realizou no dia ${i}? `)))
}

let estado

if (estudou == true) {
    estado = "CONCLUÍDO"
} else {
    estado = "PENDENTE"
}

let contador = 1
let revisoes = 0

while (contador <= 3) {
    revisoes++
    contador++
}

let revisao = 1

do {
    revisao++
} while (revisao <= 2)

let totalExercicios = 0
let diasEstudados = 0
let melhorDia = 0

for (let i = 0; i < exercicios.length; i++) {
    totalExercicios += exercicios[i]

    if (exercicios[i] > 0) {
        diasEstudados++
    }

    if (exercicios[i] > melhorDia) {
        melhorDia = exercicios[i]
    }
}

let materias = [
    "Matemática",
    "Português",
    "História",
    "Geografia"
]

const calcularMedia = (total, quantidade) => {
    return total / quantidade
}

const verificarTempo = (tempo) => {
    if (tempo >= 30) {
        return "Bom tempo de estudo!"
    } else {
        return "Você precisa estudar mais."
    }
}

let media = calcularMedia(totalExercicios, exercicios.length)

let resumo = (`

Matéria: ${materia}
Conteúdo: ${conteudo}
Tempo de estudo: ${tempoEstudo} minutos
Estado: ${estado}

Revisões realizadas: ${revisoes}
Dias estudados: ${diasEstudados}
Total de exercícios: ${totalExercicios}
Melhor dia: ${melhorDia} exercícios
Média de exercícios: ${media.toFixed(1)}

Matérias cadastradas: ${materias.join(", ")}

${verificarTempo(tempoEstudo)}
`)

console.log(resumo)

