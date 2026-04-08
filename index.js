


// ============================================
// 1. PEGANDO OS ELEMENTOS DO HTML
// ============================================

const input = document.getElementById('nova-tarefa')      // o campo de texto
const botaoAdicionar = document.getElementById('btn-adicionar') // o botão
const lista = document.getElementById('lista-tarefas')    // a lista <ul>

// ============================================
// Array que guarda todas as tarefas
// ============================================
let tarefas = []


// ============================================
// 2. FUNÇÃO: ADICIONAR TAREFA
// ============================================

function adicionarTarefa() {
  const texto = input.value.trim() // .trim() remove espaços em branco


    // ============================================
    // Não adiciona se o campo estiver vazio
    // ============================================

  if (texto === '') {
    alert('Digite uma tarefa primeiro!')
    return
  }


    // ============================================
    // Cria o objeto da tarefa
    // ============================================

  const novaTarefa = {
    id: Date.now(),      // ID único baseado no tempo
    texto: texto,
    concluida: false
  }
    // ============================================
    // Adiciona no array
    // ============================================

  tarefas.push(novaTarefa)


    // ============================================
    // Limpa o input
    // ============================================

  input.value = ''


    // ============================================
    // Atualiza a tela
    // ============================================

  renderizarLista()
}
    // ============================================
    // 3. FUNÇÃO: DESENHAR A LISTA NA TELA
    // ============================================

function renderizarLista() {
  // Limpa tudo que está na lista antes de redesenhar
  lista.innerHTML = ''


    // ============================================
    // Percorre cada tarefa do array
    // ============================================

  tarefas.forEach(function(tarefa) {
    // Cria o elemento <li>
    const item = document.createElement('li')
    item.classList.add('tarefa-item')


    // ============================================
    // Se estiver concluída, adiciona a classe CSS
    // ============================================

    if (tarefa.concluida) {
      item.classList.add('concluida')
    }
    // ============================================
     // Define o HTML interno do item
     // ============================================

    item.innerHTML = `
      <input 
        type="checkbox" 
        ${tarefa.concluida ? 'checked' : ''}
        onchange="alternarConcluida(${tarefa.id})"
      />
      <span>${tarefa.texto}</span>
      <button class="btn-deletar" onclick="deletarTarefa(${tarefa.id})">✕</button>
    `
    
    // ============================================
    // Adiciona o item na lista do HTML
    // ============================================

    lista.appendChild(item)
  })
}


// ============================================
// 4. FUNÇÃO: MARCAR COMO CONCLUÍDA
// ============================================

function alternarConcluida(id) {
  // Procura a tarefa no array pelo id
  const tarefa = tarefas.find(function(t) {
    return t.id === id
  })

  // Inverte o valor: false vira true, true vira false
  tarefa.concluida = !tarefa.concluida

  // Redesenha a lista
  renderizarLista()
}


// ============================================
// 5. FUNÇÃO: DELETAR TAREFA
// ============================================

function deletarTarefa(id) {
  // Filtra o array removendo a tarefa com esse id
  tarefas = tarefas.filter(function(t) {
    return t.id !== id
  })

  renderizarLista()
}


// ============================================
// 6. EVENTOS: quando o usuário interage
// ============================================

// Clique no botão "Adicionar"
botaoAdicionar.addEventListener('click', adicionarTarefa)

// Pressionar Enter no input também adiciona
input.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter') {
    adicionarTarefa()
  }
})


