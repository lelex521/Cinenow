// script.js
const filmes = {
  genero1: [
    { nome: 'Zankyou no Terror', imagem: 'imagem1.jpg', classificacao: '14', ano: 0, duracao: '0', sinopse: 'Num dia de verão, um bombardeio terrorista atinge Tóquio. Dois garotos conhecidos como “Sphinx” iniciam um jogo que envolve todo o Japão.', trailer: '' },
    { nome: 'Kyōfu Densetsu: Kaiki! Frankenstein', imagem: 'imagem2.jpg', classificacao: 'Livre', ano: 0, duracao: '0', sinopse: 'Especial baseado em Mary Shelley e na HQ da Marvel. Dr. Frankenstein recria a vida, mas sua criatura se torna imprevisível e aterrorizante.', trailer: '' },
    { nome: 'O Conquistador de Shamballa', imagem: 'imagem3.jpg', classificacao: '12', ano: 0, duracao: '0', sinopse: 'Edward Elric vive em Munique em 1923 e procura voltar ao seu mundo.', trailer: '' },
    { nome: 'Divertida Mente', imagem: 'imagem4.jpg', classificacao: '10', ano: 0, duracao: '0', sinopse: 'Uma animação que explora as emoções de forma divertida e comovente.', trailer: '' },
    { nome: 'Ghost in the Shell', imagem: 'imagem5.jpg', classificacao: '16', ano: 0, duracao: '0', sinopse: 'Num futuro distópico, humanos e máquinas se interligam por tecnologia cibernética.', trailer: '' }
  ],
  
  genero2: [
    { nome: 'O Rei da Montanha', imagem: 'imagem6.jpg', classificacao: '16', ano: 0, duracao: '0', sinopse: 'Uma jornada em busca da montanha mais alta do mundo e da superação pessoal.', trailer: '' },
    { nome: 'Naruto 3: A Revolta dos Animais da Lua Crescente!', imagem: 'imagem7.jpg', classificacao: '10', ano: 0, duracao: '0', sinopse: 'Naruto e sua equipe protegem um príncipe e enfrentam ninjas perigosos enquanto salvam animais.', trailer: '' },
    { nome: 'Um Espião Animal', imagem: 'imagem8.jpg', classificacao: 'Livre', ano: 0, duracao: '0', sinopse: 'O espião Lance Sterling precisa trabalhar com o inventor Walter após um acidente inesperado.', trailer: '' },
    { nome: 'Fullmetal Alchemist: O Conquistador de Shamballa', imagem: 'imagem9.jpg', classificacao: '12', ano: 0, duracao: '0', sinopse: 'Edward tenta voltar ao seu mundo enquanto enfrenta problemas políticos na Alemanha.', trailer: '' },
    { nome: 'Enola Holmes', imagem: 'imagem10.jpg', classificacao: '14', ano: 0, duracao: '0', sinopse: 'Enola Holmes inicia uma aventura para encontrar sua mãe desaparecida.', trailer: '' }
  ],

  genero3: [
    { nome: 'Um Craque Animal', imagem: 'imagem11.jpg', classificacao: 'Livre', ano: 0, duracao: '0', sinopse: 'Um cachorro craque de futebol ajuda um time juvenil enquanto foge de um caçador.', trailer: '' },
    { nome: 'SK∞ OVA: Extra Part', imagem: 'imagem12.jpg', classificacao: '12', ano: 0, duracao: '0', sinopse: 'Quatro histórias mostrando o cotidiano e os segredos do elenco de SK8 The Infinity.', trailer: '' },
    { nome: 'Carruagens de Fogo', imagem: 'imagem13.jpg', classificacao: '10', ano: 0, duracao: '0', sinopse: 'Dois atletas britânicos competem nos Jogos Olímpicos de 1924 em Paris.', trailer: '' },
    { nome: 'Um Sonho Possível', imagem: 'imagem14.jpg', classificacao: '14', ano: 0, duracao: '0', sinopse: 'Um jovem talento do futebol americano é acolhido por uma família que o ajuda em sua jornada.', trailer: '' },
    { nome: 'One Night in Miami...', imagem: 'imagem15.jpg', classificacao: '16', ano: 0, duracao: '0', sinopse: 'Muhammad Ali, Malcolm X, Sam Cooke e Jim Brown discutem direitos civis e revolução cultural.', trailer: '' }
  ]
};


let idadeUsuario = 0;

function inserirNome() {
  let nomeUsuario = prompt("Qual o seu nome?");
  let elemento = document.querySelector("#nome-usuario");
  elemento.textContent = `Olá, ${nomeUsuario}! Espero te ajudar a escolher um filme!`;
}

function validarIdade() {
  const input = document.getElementById('idade');
  idadeUsuario = parseInt(input.value);
  if (!isNaN(idadeUsuario) && idadeUsuario >= 0) {
    document.getElementById('menu-generos').classList.remove('oculto');
  } else {
    alert('Por favor, digite uma idade válida.');
  }
}

function mostrarFilmes(genero) {
  const container = document.getElementById('conteudo-filmes');
  container.innerHTML = '';

  filmes[genero].forEach(filme => {
    if (verificarClassificacao(filme.classificacao)) {
      const div = document.createElement('div');
      div.classList.add('filme');

      div.innerHTML = `
        <h2>${filme.nome}</h2>
        <img src="${filme.imagem}" alt="${filme.nome}" />
        <p><strong>Classificação:</strong> ${filme.classificacao} anos</p>
        <p><strong>Ano:</strong> ${filme.ano}</p>
        <p><strong>Duração:</strong> ${filme.duracao}</p>
        <p><strong>Sinopse:</strong> ${filme.sinopse}</p>

        <iframe 
          src="https://www.youtube.com/embed/${filme.trailer}"
          allowfullscreen>
        </iframe>
      `;

      container.appendChild(div);
    }
  });
}

function verificarClassificacao(classificacao) {
  if (classificacao === 'Livre') return true;
  return idadeUsuario >= parseInt(classificacao);
}

inserirNome();


