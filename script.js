// Jogos cadastrados
const jogos = [
  { nome: "Conservadora 1", numeros: [3,11,18,27,42,55]},
  { nome: "Conservadora 2", numeros: [6,14,21,33,47,58]},
  { nome: "Conservadora 3", numeros: [2,9,24,36,44,59]},
  { nome: "Conservadora 4", numeros: [5,16,23,31,48,60]},
  { nome: "Conservadora 5", numeros: [7,12,29,34,41,53]},
  { nome: "Agressiva 1", numeros: [1,8,37,39,49,54]},
  { nome: "Agressiva 2", numeros: [4,15,37,39,44,58]},
  { nome: "Agressiva 3", numeros: [1,24,37,42,49,54]},
  { nome: "Agressiva 4", numeros: [8,30,39,45,50,60]},
  { nome: "Agressiva 5", numeros: [4,5,21,37,39,54]},
  { nome: "Especial 7 números", numeros: [1,8,24,37,39,49,54]},
  { nome: "Aleatório 1", numeros: [1,10,12,13,24,25]},
  { nome: "Aleatório 2", numeros: [5,7,28,29,43,60]},  
  { nome: "Paulinha 1", numeros: [05,12,24,36,50,60]},
  { nome: "Paulinha 2", numeros: [7,13,25,37,51,59]},
  { nome: "Paulinha 3", numeros: [4,5,11,12,23,26]},
  { nome: "Last Dance 1", numeros: [3,6,10,21,26,27]},
  { nome: "Last Dance 2", numeros: [1,6,7,12,25,27]},
  { nome: "Last Dance 3", numeros: [9,14,16,20,28,39]}
];

// Formata número para dois dígitos
function doisDigitos(n) {
  return String(n).padStart(2, '0');
}

function processar() {
  const resultadoInput = document.getElementById('resultado').value;

  const resultado = resultadoInput
    .replace(/[^0-9 ]/g, ' ')
    .split(/\s+/)
    .map(Number)
    .filter(n => !isNaN(n));

  const tbody = document.querySelector('#tabela tbody');
  tbody.innerHTML = '';

  jogos.forEach(jogo => {
    const acertos = jogo.numeros.filter(n => resultado.includes(n)).length;

    let premio = 'Sem prêmio';
    let classe = '';

    if (acertos === 4) {
      premio = 'Quadra';
      classe = 'quadra';
    } else if (acertos === 5) {
      premio = 'Quina';
      classe = 'quina';
    } else if (acertos >= 6) {
      premio = 'Sena';
      classe = 'sena';
    }

    const tr = document.createElement('tr');
    tr.className = classe;

    tr.innerHTML = `
      <td>${jogo.nome}</td>
      <td>${jogo.numeros.map(doisDigitos).join(' ')}</td>
      <td>${acertos}</td>
      <td>${premio}</td>
    `;

    tbody.appendChild(tr);
  });
}
