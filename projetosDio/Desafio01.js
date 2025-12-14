let vitorias = 100;
let derrotas = 43;

// Calcule o saldo de vitórias e derrotas em uma função
function calcularSaldo(vitorias, derrotas, ) {
    let saldo = vitorias - derrotas;
    return saldo;
}
console.log(calcularSaldo(vitorias, derrotas));

// Calcule o level do herói com base no saldo
function calcularLevelHeroi(saldo) {
    if (saldo < 10) {
        return "Ferro";
    } else if (saldo >= 10 && saldo <= 20) {
        return "Bronze";
    } else if (saldo >= 21 && saldo <= 50) {
        return "Prata";
    } else if (saldo >= 51 && saldo <= 80) {
        return "Ouro";
    } else if (saldo >= 81 && saldo <= 90) {
        return "Diamante";
    } else if (saldo >= 91 && saldo <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}console.log("Com o saldo de " + calcularSaldo(vitorias, derrotas) + ", o herói está no level: " + calcularLevelHeroi(calcularSaldo(vitorias, derrotas)));


