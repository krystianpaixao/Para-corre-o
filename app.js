let numero1 = prompt('escolha um numero');
let numero2 = prompt('escolha outro');
let numero3 = prompt('Ultimo numero');
function calcularMedia() {
  return (numero1 + numero2 + numero3) / 3;
}

let media = calcularMedia(numero1, numero2, numero3);
console.log(media);