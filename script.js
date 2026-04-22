// Lista de compras — lógica da aplicação

const form = document.getElementById("form");
const input = document.getElementById('input-item');
const list = document.getElementById('shopping-list');
const toast = document.getElementById('toast');
const toastClose = toast.querySelector('.toast-close');

// Fecha o toast ao clicar no botão X
toastClose.addEventListener('click', function () {
    toast.hidden = true;
});


// Capta o evento de submit do formulário
form.addEventListener('submit', function (event) {
    event.preventDefault(); // Evita o comportamento padrão de recarregar a página
    addItem(input, list);
});

// Adiciona um item à lista
function addItem(input, list) {
    const item = input.value.trim();
    if (item !== "") {
        const listItem = document.createElement('li');
        listItem.className = 'list-item';
        listItem.innerHTML = `
                <label class="item-label">
                    <input type="checkbox" class="item-checkbox">
                    <span class="item-text">${item}</span>
                </label>
                <button class="item-delete" aria-label="Remover item">
                    <img src="assets/icons/trash.png" alt="">
                </button>
            `;
        list.appendChild(listItem);
        input.value = '';
    }
}

// Event delegation: um único listener na lista captura cliques de todos os itens filhos
list.addEventListener('click', function (event) {

    // --- MARCAÇÃO DE ITEM (CHECKBOX) ---
    // Verifica se o elemento clicado é um checkbox
    if (event.target.classList.contains('item-checkbox')) {
        // Obtém o <span> irmão seguinte ao checkbox, que contém o texto do item
        const itemText = event.target.nextElementSibling;

        // Usa o estado atual do checkbox (checked = marcado, unchecked = desmarcado)
        // para adicionar ou remover a classe 'checked' de forma sincronizada com o input.
        // classList.toggle(classe, condicao): adiciona a classe se a condição for true,
        // remove se for false — evita inconsistências caso o estado fique fora de sincronia.
        // ATENÇÃO: o nome da classe deve ser exatamente 'checked', conforme definido no CSS (.item-text.checked)
        itemText.classList.toggle('checked', event.target.checked);
    }

    // --- REMOÇÃO DE ITEM (BOTÃO LIXEIRA) ---
    // O botão de deletar contém uma <img> dentro dele.
    // Quando o usuário clica na imagem, event.target aponta para o <img>, não para o <button>.
    // closest('.item-delete') sobe na árvore DOM a partir do elemento clicado
    // e retorna o primeiro ancestral (ou o próprio elemento) que corresponde ao seletor,
    // garantindo que o clique na imagem também seja reconhecido como clique no botão.
    const deleteButton = event.target.closest('.item-delete');
    if (deleteButton) {
        // Sobe mais um nível para encontrar o <li> que representa o item completo
        const listItem = deleteButton.closest('.list-item');

        // Remove o elemento diretamente do DOM.
        // Para adicionar uma animação de saída futuramente, basta:
        //   1. Definir um @keyframes no CSS para a classe 'item-removing'
        //   2. Substituir listItem.remove() por listItem.classList.add('item-removing')
        //      e ouvir o evento 'animationend' para chamar listItem.remove() ao final.
        listItem.remove();

        // Exibe o toast de confirmação de remoção.
        // O atributo 'hidden' controla a visibilidade — removê-lo mostra o elemento.
        toast.hidden = false;
    }
});
