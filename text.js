// Arquivo criado em projeto no www.stackblitz.com denominado declvar.js
// primeiras obscervaçoes ,percebo que na descrição de valores e objetos  so é utilizado var para variavel e const para palavras nomes etc..
var x = 8;
var palavra = 'praga',
  num = 5;
console.log('digite um valor');
console.log(x);
console.log(x, num);
if (num % 2 == 0) console.log('par');
else console.log('impar');
const y = 'a'; // definição de variável const
// y = "b";
console.log(palavra);

// VARIÁVEIS GLOBAIS E LOCAIS
{
  let z = 4;
  console.log(x);
  console.log(y);
  console.log(z);
}

// console.log(z);  <-- Essa linha, se descomentada, gera erro pois z é local ao bloco acima
