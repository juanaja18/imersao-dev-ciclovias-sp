let todasAsRotas = [];

async function carregarRotas() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        todasAsRotas = await response.json();
        // Não exibe as rotas inicialmente, apenas após a busca.
    } catch (error) {
        console.error("Não foi possível carregar os dados das rotas:", error);
    }
}

function mostrarRotas(rotas) {
    const container = document.querySelector('.card-container');
    container.innerHTML = ''; // Limpa os resultados anteriores

    if (rotas.length === 0) {
        container.innerHTML = '<p>Nenhuma rota encontrada.</p>';
        return;
    }

    rotas.forEach(rota => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <h2>${rota.nome}</h2>
            <p><strong>Distância:</strong> ${rota.extensao_km}</p>
            <p><strong>Nível:</strong> ${rota.dificuldade}</p>
            <p>${rota.descricao}</p>
            <a href="${rota.link}" target="_blank">Ver detalhes</a>
        `;
        container.appendChild(card);
    });
}

function iniciarBusca() {
    const termoBusca = document.querySelector('header input').value.toLowerCase();
    const dificuldadeSelecionada = document.querySelector('#filtro-dificuldade').value;

    let rotasFiltradas = todasAsRotas;

    // 1. Filtra por dificuldade (se não for "todas")
    if (dificuldadeSelecionada !== 'todas') {
        rotasFiltradas = rotasFiltradas.filter(rota => rota.dificuldade === dificuldadeSelecionada);
    }

    // 2. Filtra pelo termo de busca em cima do resultado anterior
    if (termoBusca) {
        rotasFiltradas = rotasFiltradas.filter(rota =>
            rota.nome.toLowerCase().includes(termoBusca) ||
            rota.descricao.toLowerCase().includes(termoBusca));
    }

    mostrarRotas(rotasFiltradas); // Mostra o resultado final
}

document.addEventListener('DOMContentLoaded', () => {
    carregarRotas();

    const inputBusca = document.querySelector('header input');
    inputBusca.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            iniciarBusca();
        }
    });
});