// Seleciona os elementos HTML onde vamos inserir conteúdo
const lista = document.getElementById("lista-personagens");
const detalhes = document.getElementById("detalhes-personagem");

// Função que busca os personagens da API SWAPI
async function carregarPersonagens() {
  const resposta = await fetch("https://swapi.dev/api/people"); // Faz requisição à API
  const dados = await resposta.json(); // Converte resposta para JSON

  // Itera sobre os personagens e cria itens na lista
  dados.results.forEach(personagem => {
    const item = document.createElement("li"); // Cria um item de lista
    item.textContent = personagem.name; // Define o nome do personagem
    item.addEventListener("click", () => mostrarDetalhes(personagem)); // Adiciona evento de clique
    lista.appendChild(item); // Adiciona o item à lista
  });
}

// Função que exibe os detalhes do personagem clicado
function mostrarDetalhes(personagem) {
  detalhes.innerHTML = `
    <h2>${personagem.name}</h2>
    <p><strong>Altura:</strong> ${personagem.height} cm</p>
    <p><strong>Peso:</strong> ${personagem.mass} kg</p>
    <p><strong>Cor dos olhos:</strong> ${personagem.eye_color}</p>
    <p><strong>Gênero:</strong> ${personagem.gender}</p>
  `;
}

// Chama a função ao carregar a página
carregarPersonagens();