
// ==========================================
// ONZE STORE - LISTA DE PRODUTOS
// ==========================================

const produtos = [
    {
        id: 1,
        nome: "Camisa Corinthians 2026",
        descricao: "Camisa do Timão para demonstrar sua paixão pelo futebol.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/c5459d4b-9919-4aa4-96e1-9d3f024b881d/8d5ab529-c8b6-46ec-99fb-3945bf0df438.jpg"
    },
    {
        id: 2,
        nome: "Camisa Real Madrid 2026",
        descricao: "Vista as cores de um dos maiores clubes do futebol mundial.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/defa7fb4-252a-444c-afcf-27b6f078d839/c39386d1-ec2b-45fa-bfc5-19229e46b188.webp"
    },
    {
        id: 3,
        nome: "Camisa Barcelona 2026",
        descricao: "Tradição e identidade blaugrana em uma só camisa.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/c675bfc8-190b-476b-bffa-f9589d1b5c08/2e126eb8-bac6-4801-9ab4-93e8ec07d078.jpg"
    },
    {
        id: 4,
        nome: "Camisa Flamengo 2026",
        descricao: "As tradicionais cores rubro-negras para a torcida.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/8fe8f58f-6646-4d1a-8b0b-2e19f718cc5d/f88015e8-75c3-4d26-b2ff-af8d86aa0e5c.webp"
    },
    {
        id: 5,
        nome: "Camisa II Brasil 2026",
        descricao: "Represente a Seleção Brasileira dentro e fora de campo.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/0cbd3fde-753e-442e-9513-0881ff7f1dfd/a39052ab-59f4-4a00-a39c-82c515f59ccf_900.webp"
    },
    {
        id: 6,
        nome: "Camisa Manchester City 2026",
        descricao: "A camisa azul dos Citizens para os apaixonados por futebol.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/4a033802-e637-4db7-8e32-d4e5d06f5a99/1d76dab1-8508-4df7-b55b-c43f594cd015.webp"
    },
    {
        id: 7,
        nome: "Camisa Liverpool 2026",
        descricao: "Carregue a tradição dos Reds com você.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/4659a778-7978-4873-8c51-41fa946de060/10f78ef3-77c7-42c4-95ef-0a6033bc5e28_900.webp"
    },
    {
        id: 8,
        nome: "Camisa Paris Saint-Germain 2026",
        descricao: "Estilo e futebol com as cores do PSG.",
        preco: 1.99,
        imagem: "https://wotcfdpfsvnmbgvsiewq.supabase.co/storage/v1/object/public/products/1dce5e9c-b38d-4452-bd76-efd2e561ad75/77033347-0c4a-4566-a24c-0b4efe930cf7.webp"
    }
];

// ==========================================
// VARIÁVEIS DO SISTEMA
// ==========================================

let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;
let tamanhoSelecionado = "M";

// Número do WhatsApp da loja.
// Substitua pelo número real, com código do país e DDD.
const WHATSAPP_LOJA = "5583998950376";

// ==========================================
// ELEMENTOS DO HTML
// ==========================================

const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.getElementById("itens-carrinho");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-image");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover = document.getElementById("btn-remover");

const modalElemento = document.getElementById("modalProduto");

const modal = new bootstrap.Modal(modalElemento);

// ==========================================
// SELEÇÃO DE TAMANHO
// ==========================================

// Criar o seletor de tamanho dentro do modal.
const seletorTamanho = document.createElement("div");

seletorTamanho.className = "mb-3 mt-3";

seletorTamanho.innerHTML = `
    <label for="tamanho-camisa" class="form-label fw-bold">
        Escolha o tamanho:
    </label>

    <select id="tamanho-camisa" class="form-select">
        <option value="P">P</option>
        <option value="M" selected>M</option>
        <option value="G">G</option>
        <option value="GG">GG</option>
    </select>
`;

modalDescricao.parentNode.insertBefore(
    seletorTamanho,
    modalDescricao.nextSibling
);

const selectTamanho = document.getElementById("tamanho-camisa");

selectTamanho.addEventListener("change", () => {
    tamanhoSelecionado = selectTamanho.value;
});

// ==========================================
// FORMATAR PREÇOS
// ==========================================

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ==========================================
// MOSTRAR PRODUTOS NA TELA
// ==========================================

function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card-produto">

                    <img
                        src="${produto.imagem}"
                        alt="${produto.nome}"
                    >

                    <div class="card-body">

                        <h5>${produto.nome}</h5>

                        <p>${produto.descricao}</p>

                        <div class="d-flex justify-content-between align-items-center">

                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button
                                class="btn-ver"
                                onclick="abrirModal(${produto.id})"
                            >
                                Ver camisa
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        `;
    });
}

// ==========================================
// ABRIR MODAL DO PRODUTO
// ==========================================

function abrirModal(id) {
    produtoSelecionado = produtos.find(
        (produto) => produto.id === id
    );

    if (!produtoSelecionado) return;

    quantidade = 1;
    tamanhoSelecionado = "M";

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;

    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    selectTamanho.value = "M";

    atualizarModal();

    modal.show();
}

// ==========================================
// ATUALIZAR INFORMAÇÕES DO MODAL
// ==========================================

function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent =
        `Adicionar ${formatarPreco(subtotal)}`;
}

// ==========================================
// AUMENTAR QUANTIDADE NO MODAL
// ==========================================

document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;

    atualizarModal();
});

// ==========================================
// DIMINUIR QUANTIDADE NO MODAL
// ==========================================

document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;

        atualizarModal();
    }
});

// ==========================================
// ADICIONAR PRODUTO AO CARRINHO
// ==========================================

btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(
        produtoSelecionado,
        quantidade,
        tamanhoSelecionado
    );

    modal.hide();
});

// ==========================================
// REMOVER PRODUTO DO CARRINHO PELO MODAL
// ==========================================

btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// ==========================================
// ADICIONAR PRODUTO
// ==========================================

function adicionarAoCarrinho(produto, qtd, tamanho) {
    const item = carrinho.find(
        (item) =>
            item.id === produto.id &&
            item.tamanho === tamanho
    );

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            tamanho: tamanho,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ==========================================
// ALTERAR QUANTIDADE NO CARRINHO
// ==========================================

function alterarQuantidade(id, tamanho, valor) {
    const item = carrinho.find(
        (item) =>
            item.id === id &&
            item.tamanho === tamanho
    );

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id, tamanho);
    } else {
        atualizarCarrinho();
    }
}

// ==========================================
// REMOVER PRODUTO DO CARRINHO
// ==========================================

function removerDoCarrinho(id, tamanho = null) {
    carrinho = carrinho.filter((item) => {
        if (item.id !== id) return true;

        if (tamanho !== null && item.tamanho !== tamanho) {
            return true;
        }

        return false;
    });

    atualizarCarrinho();
}

// ==========================================
// MOSTRAR ITENS DO CARRINHO
// ==========================================

function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                <i class="bi bi-bag-x fs-1"></i>
                <p>Seu carrinho está vazio.</p>
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">

                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        Tamanho: ${item.tamanho}
                    </div>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>

                </div>

                <div class="quantidade">

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, '${item.tamanho}', -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, '${item.tamanho}', 1)"
                    >+</button>

                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id}, '${item.tamanho}')"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // Calcular valor total.
    const valorTotal = carrinho.reduce(
        (soma, item) =>
            soma + item.preco * item.quantidade,
        0
    );

    // Calcular quantidade de produtos.
    const totalItens = carrinho.reduce(
        (soma, item) =>
            soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// SALVAR CARRINHO NO SQLITE
async function salvarCarrinho() {
    try {
        const resposta = await fetch("/api/carrinho", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(carrinho)
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível salvar o carrinho.");
        }

        avisoStorage.textContent = "Carrinho salvo no SQLite.";
    } catch (erro) {
        avisoStorage.textContent = "Não foi possível salvar no banco de dados.";
        console.error("Erro ao salvar carrinho:", erro);
    }
}

// CARREGAR CARRINHO DO SQLITE

async function carregarCarrinho() {
    try {
        const resposta = await fetch("/api/carrinho");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar carrinho.");
        }

        const dados = await resposta.json();

        carrinho = dados.map((item) => ({
            ...item,
            tamanho: item.tamanho || "M"
        }));

        avisoStorage.textContent = "Carrinho carregado do SQLite.";
    } catch (erro) {
        console.error("Erro ao carregar carrinho:", erro);

        carrinho = [];

        avisoStorage.textContent = "Não foi possível carregar o carrinho.";
    }
}

// LIMPAR CARRINHO

document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];

    atualizarCarrinho();
});

// ENVIAR PEDIDO PARA O WHATSAPP
function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Adicione alguma camisa ao carrinho antes de finalizar!");
        return;
    }

    const valorTotal = carrinho.reduce(
        (soma, item) =>
            soma + item.preco * item.quantidade,
        0
    );

    let mensagem = "Olá! Gostaria de realizar o seguinte pedido na Onze Store:\n\n";

    carrinho.forEach((item) => {
        const subtotal = item.preco * item.quantidade;

        mensagem +=
            `${item.nome}\n` +
            `Tamanho: ${item.tamanho}\n` +
            `Quantidade: ${item.quantidade}\n` +
            `Valor: ${formatarPreco(subtotal)}\n\n`;
    });

    mensagem +=
        `*TOTAL: ${formatarPreco(valorTotal)}*\n\n` +
        "Aguardo a confirmação do pedido!";

    const mensagemCodificada = encodeURIComponent(mensagem);

    const linkWhatsApp =
        `https://wa.me/${WHATSAPP_LOJA}?text=${mensagemCodificada}`;

    window.open(linkWhatsApp, "_blank");
}

document.getElementById("btn-finalizar").addEventListener("click", finalizarPedido);

// INICIALIZAR SISTEMA

async function iniciarSistema() {
    await carregarCarrinho();

    renderizarProdutos();
    renderizarCarrinho();
}

iniciarSistema();
