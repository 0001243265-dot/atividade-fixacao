/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • ATIVIDADE DE FIXAÇÃO (15/12/2026)
   REVISÃO GERAL: AULAS 19 A 26 (OPERADORES ATÉ ES6+ E ASSINCRONISMO)
   ========================================================================== */

// Base de dados inicial fornecida para os exercícios:
const jogosIniciais = [
  {
    titulo: "Hollow Knight",
    genero: "Metroidvania",
    horas: 42,
    nota: 9.5,
    detalhes: { estudio: "Team Cherry", ano: 2017 }
  },
  {
    titulo: "Hades",
    genero: "Roguelike",
    horas: 35,
    nota: 9.2,
    detalhes: { estudio: "Supergiant Games", ano: 2020 }
  },
  {
    titulo: "Stardew Valley",
    genero: "Simulação",
    horas: 18,
    nota: 8.8
    // Nota: propositalmente sem o objeto "detalhes" para testar ?. e ??
  },
  {
    titulo: "Cyberbug Demo",
    genero: "Ação",
    horas: 5,
    nota: 5.4,
    detalhes: { estudio: null, ano: 2023 }
  }
];


/* ==========================================================================
   PARTE A • LÓGICA, FUNÇÕES, ARRAYS, ES6+ & ASSINCRONISMO (CONSOLE F12)
   ==========================================================================

   EXERCÍCIO 1 (Condicionais & Parâmetro Padrão):
   - Crie a função classificarNota(nota, corte = 7) que retorna:
     • "Obra-Prima" se nota >= 9
     • "Recomendado" se nota >= corte
     • "Abaixo da Média" caso contrário
   - Teste no console com as notas 9.5, 7.5 e 5.4.

   EXERCÍCIO 2 (Encadeamento: filter + map):
   - A partir de jogosIniciais, gere um novo array contendo apenas os TÍTULOS
     em letras maiúsculas dos jogos com mais de 20 horas jogadas.
   - Exiba o resultado no console.

   EXERCÍCIO 3 (Arrow Function + reduce):
   - Crie uma arrow function calcularTotalHoras(lista) que usa reduce() para
     somar o total de horas jogadas de qualquer lista de jogos passada.
   - Exiba no console o total de horas de jogosIniciais.

   EXERCÍCIO 4 (find + Optional Chaining ?. + Nullish Coalescing ??):
   - Crie uma função buscarEstudio(lista, tituloBuscado) que usa find() para
     localizar o jogo e retorna o nome do estúdio com acesso seguro (?. e ??),
     devolvendo "Estúdio não informado" caso o jogo, detalhes ou estudio não exista.
   - Teste no console com "Hollow Knight", "Stardew Valley", "Cyberbug Demo" e "GTA VI".

   EXERCÍCIO 5 (Desestruturação + Spread Imutável):
   - Crie a função registrarSessao(jogo, horasExtras) que extrai as horas com
     desestruturação e retorna uma NOVA CÓPIA do objeto jogo com as horas somadas
     (usando spread ...), sem modificar o objeto original.
   - Teste somando 3 horas em jogosIniciais[0] e comprove no console que o
     original continuou com 42h.

   EXERCÍCIO 6 (Operador Rest ...):
   - Crie a função calcularMediaNotas(...notas) que aceita qualquer quantidade
     de notas numéricas e retorna a média com 1 casa decimal.
   - Teste chamando calcularMediaNotas(9.5, 8.0, 7.5, 10).

   EXERCÍCIO 7 (Assincronismo & Event Loop):
   - Crie a função simularBackupNuvem(quantidade) que:
     1. Imprime "1. Iniciando backup na nuvem..."
     2. Agenda com setTimeout (2000ms) a mensagem:
        "2. Backup de [quantidade] jogos concluído com sucesso!"
     3. Imprime logo após (fora do setTimeout):
        "3. Interface liberada enquanto o backup roda em segundo plano."
   - Execute simularBackupNuvem(jogosIniciais.length) e observe a ordem no console.
   ========================================================================== */

// Escreva a resolução da Parte A abaixo:
//atividade 1
function classificarNotas(nota, corte =7){
  if(nota >= 9){
    return "Obra-Pima";
  } else if(nota >= corte) {
    return "Recomendado";
  } else {
    return "Abaixo de Media ";
  }
console.log(classificarNotas(9.5));
console.log(classificarNotas(7.5));
console.log(classificarNotas(5.4));

//atividade 2
const jogosFiltrados = jogosIniciais.filter(jogo => jogo.horas > 20).map(jogo => jogo.titulo);
console.log(jogosFiltrados);

//atividade 3
const calcularTotalHoras = (lista) => lista.reduce((total, jogo) => total + jogo.horas,0);
console.log(calcularTotalHoras(jogosiniciais));

//atividade 4
function buscarEstudio(lista,tituloBuscado){
  const jogo = lista.find(  jogo => jogo.titulo === tituloBuscado);
  return jogo?.detalhes?.estudio ?? "Estudio nao informado";
}
console.log(buscarEstudio(jogosIniciais, "Hollow Knight"));
console.log(buscarEstudio(jogosIniciais, "Stardew Valley"));
console.log(buscarEstudio(jogosIniciais, "Cyberbug Demo"));
console.log(buscarEstudio(jogosIniciais, "GTA VI"));
  }
 
//atividade 5
function registrarSessao(jogo, horasExtras){
  const {horas} = jogo;
  return {...jogo, horas: horas + horasExtras};
}
const jogoAtualizado = registrarSessao(jogosIniciais[0], 3);
console.log(jogoAtualizado);
console.log(jogosIniciais[0]);

//atividade 6 
function calcularMediaNotas(...notas){
  const soma = notas.reduce((total, nota) => total + nota, 0);
  return number((soma/notas.length).toFixed(1));
}
console.log(calcularMediaNotas(9.5, 8.0, 7.5, 10));

//aividade 7
function simularBackupNuvem(quantidade){
  console.log("1. Iniciando backup na nuvem...");
  setTimeout(() => {
    console.log(`2. Backup de ${quantidade} jogos concluído com sucesso!`);

/* ==========================================================================
   PARTE B • DOM, EVENTOS, FORMULÁRIOS & LOCALSTORAGE (INTERFACE GAMEVAULT)
   ==========================================================================

   EXERCÍCIO 8 (Carregamento com localStorage & Renderização no DOM):
   - Leia a chave "gamevault_jogos" do localStorage com JSON.parse(). Se ainda
     não houver nada salvo, inicie a biblioteca copiando [...jogosIniciais].
   - Crie uma função renderizarBiblioteca(lista) que:
     1. Limpa #lista-jogos e cria um <li class="jogo-item"> para cada jogo,
        exibindo título, gênero, horas jogadas e um <span class="nota"> com a
        nota formatada (adicione classe "alta" se nota >= 8.5, ou "baixa" se nota < 6).
     2. Atualiza os 3 cards de resumo (#total-jogos, #total-horas e #media-notas)
        com base na lista completa da biblioteca.
   - Chame renderizarBiblioteca(biblioteca) ao iniciar a página.

   EXERCÍCIO 9 (Formulário, Validação, preventDefault & Persistência):
   - Escute o evento "submit" de #form-jogo impedindo o recarregamento da página.
   - Leia os campos #input-titulo, #input-genero, #input-horas e #input-nota.
   - Valide: título e gênero não podem estar vazios, horas deve ser >= 0 e nota
     deve estar entre 0 e 10.
   - Se for inválido: exiba mensagem de erro em #mensagem-form (classe "erro")
     e interrompa com return.
   - Se for válido: adicione o novo objeto à biblioteca, salve no localStorage
     com JSON.stringify(), exiba mensagem de sucesso (classe "sucesso"), limpe
     o formulário com reset() e atualize a tela!

   EXERCÍCIO 10 (Busca em Tempo Real com evento input):
   - Escute o evento "input" no campo #input-busca.
   - Filtre a biblioteca buscando jogos cujo título contenha o texto digitado
     (ignorando maiúsculas/minúsculas) e chame renderizarBiblioteca() passando
     a lista filtrada.

   EXERCÍCIO 11 (Validação de Persistência):
   - Cadastre um jogo novo pelo formulário, recarregue a página (F5) e verifique
     se o jogo continuou salvo e se os totais no topo foram recalculados.
   ========================================================================== */

// Escreva a resolução da Parte B abaixo:
//atividade 8
let biblioteca = JSON.parse(localStorage.getItem("gamevault_jogos")) || [...jogosIniciais];
function renderizarBiblioteca(lista) {

    // Capturar a lista no HTML
    const listaJogos = document.querySelector("#lista-jogos");

    // Limpar a lista antes de renderizar
    listaJogos.innerHTML = "";

    // Percorrer cada jogo
    lista.forEach(jogo => {

        const li = document.createElement("li");
        li.classList.add("jogo-item");

        // Criar a nota
        const spanNota = document.createElement("span");
        spanNota.classList.add("nota");

        spanNota.textContent = jogo.nota.toFixed(1);

        // Adicionar classe conforme a nota
        if (jogo.nota >= 8.5) {
            spanNota.classList.add("alta");
        } else if (jogo.nota < 6) {
            spanNota.classList.add("baixa");
        }

        // Montar o conteúdo do jogo
        li.innerHTML = `
            <strong>${jogo.titulo}</strong>
            <p>Gênero: ${jogo.genero}</p>
            <p>Horas jogadas: ${jogo.horas} horas</p>
        `;

        li.appendChild(spanNota);

        // Adicionar jogo à lista HTML
        listaJogos.appendChild(li);
    });


  
    // ATUALIZAR OS CARDS DE RESUMO
   

    // Total de jogos
    document.querySelector("#total-jogos").textContent = lista.length;

    // Total de horas jogadas
    const totalHoras = lista.reduce((total, jogo) => total + jogo.horas, 0);

    document.querySelector("#total-horas").textContent = totalHoras;

    // Média das notas
    const mediaNotas = lista.length > 0
        ? lista.reduce((total, jogo) => total + jogo.nota, 0) / lista.length
        : 0;

    document.querySelector("#media-notas").textContent = mediaNotas.toFixed(1);
}
renderizarBiblioteca(biblioteca);


//atividade 9

// Capturar o formulário
const formulario = document.querySelector("#form-jogo");

// Escutar o evento submit
formulario.addEventListener("submit", function(event) {

    // Impedir o recarregamento da página
    event.preventDefault();

    // Capturar os campos
    const titulo = document.querySelector("#input-titulo").value.trim();
    const genero = document.querySelector("#input-genero").value.trim();
    const horas = Number(document.querySelector("#input-horas").value);
    const nota = Number(document.querySelector("#input-nota").value);

    // Capturar a mensagem
    const mensagem = document.querySelector("#mensagem-form");

    // Limpar mensagens e classes anteriores
    mensagem.textContent = "";
    mensagem.classList.remove("erro", "sucesso");

    // VALIDAÇÃO DOS CAMPOS


    if (
        titulo === "" ||
        genero === "" ||
        document.querySelector("#input-horas").value === "" ||
        document.querySelector("#input-nota").value === "" ||
        !Number.isFinite(horas) ||
        !Number.isFinite(nota) ||
        horas < 0 ||
        nota < 0 ||
        nota > 10
    ) {
        mensagem.textContent = "Erro! Preencha todos os campos corretamente. Horas devem ser >= 0 e nota entre 0 e 10.";

        mensagem.classList.add("erro");

        return;
    }

    // CRIAR NOVO JOGO
  

    const novoJogo = {
        titulo: titulo,
        genero: genero,
        horas: horas,
        nota: nota
    };

    // Adicionar jogo à biblioteca
    biblioteca.push(novoJogo);

    // SALVAR NO LOCAL STORAGE
  

    localStorage.setItem(
        "gamevault_jogos",
        JSON.stringify(biblioteca)
    );

   
    // MENSAGEM DE SUCESSO


    mensagem.textContent = "Jogo cadastrado com sucesso!";

    mensagem.classList.add("sucesso");

    // Limpar formulário
    formulario.reset();

    // Atualizar a tela
    renderizarBiblioteca(biblioteca);

});

//atividade 10



// Capturar o campo de busca
const inputBusca = document.querySelector("#input-busca");

// Escutar o evento input
inputBusca.addEventListener("input", function() {

    // Capturar o texto digitado
    const textoBusca = inputBusca.value.toLowerCase().trim();

    // Filtrar os jogos pelo título
    const jogosFiltrados = biblioteca.filter(jogo => {

        return jogo.titulo.toLowerCase().includes(textoBusca);

    });

    // Atualizar a tela com os jogos encontrados
    renderizarBiblioteca(jogosFiltrados);

});
