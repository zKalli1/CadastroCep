// Seleção dos campos
const campos = {
    nome: document.getElementById('nome'),
    cep: document.getElementById('cep'),
    rua: document.getElementById('rua'),
    bairro: document.getElementById('bairro'),
    cidade: document.getElementById('cidade'),
    estado: document.getElementById('estado')
};

// ===============================
// Buscar endereço pelo CEP
// ===============================
campos.cep.addEventListener('blur', () => {
    const cep = campos.cep.value.trim();

    if (cep.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) return;

            campos.rua.value = data.logradouro;
            campos.bairro.value = data.bairro;
            campos.cidade.value = data.localidade;
            campos.estado.value = data.uf;

            salvarDados();
        })
        .catch(error => console.error('Erro ao buscar CEP:', error));
});

// ===============================
// Salvar dados no localStorage
// ===============================
function salvarDados() {
    const dados = {};

    for (let campo in campos) {
        dados[campo] = campos[campo].value;
    }

    localStorage.setItem('dadosCadastro', JSON.stringify(dados));
}

// ===============================
// Restaurar dados ao carregar página
// ===============================
function restaurarDados() {
    const dadosSalvos = localStorage.getItem('dadosCadastro');

    if (!dadosSalvos) return;

    const dados = JSON.parse(dadosSalvos);

    for (let campo in campos) {
        campos[campo].value = dados[campo] || '';
    }
}

// ===============================
// Salvar ao digitar
// ===============================
for (let campo in campos) {
    campos[campo].addEventListener('input', salvarDados);
}

// Inicialização
restaurarDados();
