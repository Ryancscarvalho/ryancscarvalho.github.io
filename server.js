
// ==========================================
// ONZE STORE - SERVIDOR
// ==========================================

const express = require("express");
const { DatabaseSync } = require("node:sqlite");

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const PORTA = process.env.PORT || 3010;

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// ==========================================
// CONEXÃO COM SQLITE
// ==========================================

const db = new DatabaseSync("cafe.db");

// ==========================================
// CRIAÇÃO E ATUALIZAÇÃO DA TABELA
// ==========================================

const criarTabela = `
    CREATE TABLE carrinho (
        id INTEGER NOT NULL,
        nome TEXT NOT NULL,
        preco REAL NOT NULL,
        imagem TEXT,
        quantidade INTEGER NOT NULL,
        tamanho TEXT NOT NULL DEFAULT 'M',
        PRIMARY KEY (id, tamanho)
    )
`;

// Verificar se a tabela já existe.
const colunas = db.prepare("PRAGMA table_info(carrinho)").all();

if (colunas.length === 0) {

    // Criar tabela caso ainda não exista.
    db.exec(criarTabela);

} else {

    // Verificar se a tabela possui a estrutura necessária.
    const possuiTamanho = colunas.some(
        coluna => coluna.name === "tamanho"
    );

    const chaveId = colunas.find(
        coluna => coluna.name === "id"
    );

    const chaveTamanho = colunas.find(
        coluna => coluna.name === "tamanho"
    );

    const chaveComposta =
        chaveId?.pk === 1 &&
        chaveTamanho?.pk === 2;

    // Atualizar a estrutura antiga do banco.
    if (!possuiTamanho || !chaveComposta) {

        db.exec("BEGIN TRANSACTION");

        try {

            db.exec(`
                CREATE TABLE carrinho_novo (
                    id INTEGER NOT NULL,
                    nome TEXT NOT NULL,
                    preco REAL NOT NULL,
                    imagem TEXT,
                    quantidade INTEGER NOT NULL,
                    tamanho TEXT NOT NULL DEFAULT 'M',
                    PRIMARY KEY (id, tamanho)
                )
            `);

            const tamanhoExistente = possuiTamanho
                ? "COALESCE(tamanho, 'M')"
                : "'M'";

            db.exec(`
                INSERT OR REPLACE INTO carrinho_novo
                (id, nome, preco, imagem, quantidade, tamanho)

                SELECT
                    id,
                    nome,
                    preco,
                    imagem,
                    quantidade,
                    ${tamanhoExistente}

                FROM carrinho
            `);

            db.exec("DROP TABLE carrinho");

            db.exec(`
                ALTER TABLE carrinho_novo
                RENAME TO carrinho
            `);

            db.exec("COMMIT");

            console.log("Banco de dados atualizado com sucesso!");

        } catch (erro) {

            db.exec("ROLLBACK");

            console.error("Erro ao atualizar tabela:", erro);

            throw erro;
        }
    }
}

// ==========================================
// BUSCAR ITENS DO CARRINHO
// ==========================================

app.get("/api/carrinho", (req, res) => {

    try {

        const itens = db.prepare(`
            SELECT * FROM carrinho
            ORDER BY id
        `).all();

        res.json(itens);

    } catch (erro) {

        console.error("Erro ao buscar carrinho:", erro);

        res.status(500).json({
            erro: "Não foi possível carregar o carrinho."
        });
    }

});

// ==========================================
// SALVAR ITENS DO CARRINHO
// ==========================================

app.put("/api/carrinho", (req, res) => {

    const itens = req.body;

    // Verificar se os dados recebidos são válidos.
    if (!Array.isArray(itens)) {

        return res.status(400).json({
            erro: "Formato de carrinho inválido."
        });
    }

    // Validar os produtos antes de alterar o banco.
    const tamanhosValidos = ["P", "M", "G", "GG"];

    for (const item of itens) {

        if (
            !Number.isInteger(Number(item.id)) ||
            typeof item.nome !== "string" ||
            !Number.isFinite(Number(item.preco)) ||
            Number(item.preco) < 0 ||
            !Number.isInteger(Number(item.quantidade)) ||
            Number(item.quantidade) < 1 ||
            !tamanhosValidos.includes(item.tamanho || "M")
        ) {

            return res.status(400).json({
                erro: "Um ou mais produtos possuem dados inválidos."
            });
        }
    }

    try {

        // Iniciar transação.
        db.exec("BEGIN TRANSACTION");

        // Limpar carrinho anterior.
        db.exec("DELETE FROM carrinho");

        // Preparar inserção dos produtos.
        const inserir = db.prepare(`
            INSERT INTO carrinho
            (id, nome, preco, imagem, quantidade, tamanho)

            VALUES (?, ?, ?, ?, ?, ?)
        `);

        // Inserir todos os produtos.
        for (const item of itens) {

            inserir.run(
                Number(item.id),
                item.nome,
                Number(item.preco),
                item.imagem || "",
                Number(item.quantidade),
                item.tamanho || "M"
            );

        }

        // Confirmar alterações.
        db.exec("COMMIT");

        res.json({
            ok: true,
            mensagem: "Carrinho salvo com sucesso!"
        });

    } catch (erro) {

        db.exec("ROLLBACK");

        console.error("Erro ao salvar carrinho:", erro);

        res.status(500).json({
            erro: "Não foi possível salvar o carrinho."
        });
    }

});

// ==========================================
// INICIAR SERVIDOR
// ==========================================

app.listen(PORTA, (erro) => {

    if (erro) {

        console.error(
            `Não foi possível iniciar na porta ${PORTA}:`,
            erro.message
        );

        return;
    }

    console.log("-----------------------------------");
    console.log("       ONZE STORE INICIADA!");
    console.log("-----------------------------------");
    console.log(`Acesse: http://localhost:${PORTA}`);
    console.log("Banco de dados: SQLite");
    console.log("-----------------------------------");

});
