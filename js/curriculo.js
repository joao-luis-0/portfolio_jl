// ============================================================
//  curriculo.js — Integração com a API REST (Fastify + MySQL)
// ============================================================

// URL base da API
const API = 'http://localhost:3000'


// ── RENDERIZAR FORMAÇÕES ──────────────────────────────────────

async function renderFormacoes() {

    // pega o elemento HTML onde as formações serão exibidas
    const lista = document.getElementById("lista-formacao")

    // se a página não tiver esse elemento, a função para
    if (!lista) return

    // busca as formações na API
    const res = await fetch(`${API}/formacoes`)
    const formacoes = await res.json()

    // limpa o conteúdo atual da lista
    lista.innerHTML = ""

    // percorre cada formação e exibe na página
    formacoes.forEach(f => {
        lista.innerHTML += `
        <div class="formacao-item">
            <h3>${f.titulo}</h3>
            <p class="data">${f.instituicao}</p>
        </div>
        `
    })
}


// ── RENDERIZAR EXPERIÊNCIAS ───────────────────────────────────

async function renderExperiencias() {

    // pega o elemento HTML onde as experiências serão exibidas
    const lista = document.getElementById("lista-experiencia")

    // se o elemento não existir na página, interrompe a função
    if (!lista) return

    // busca as experiências na API
    const res = await fetch(`${API}/experiencias`)
    const experiencias = await res.json()

    // limpa a lista antes de renderizar novamente
    lista.innerHTML = ""

    // percorre todas as experiências e exibe na página
    experiencias.forEach(e => {
        lista.innerHTML += `
        <div class="experiencia-item">
            <h3>${e.cargo}</h3>
            <p class="data">${e.empresa} — ${e.periodo}</p>
            <p>${e.descricao}</p>
        </div>
        `
    })
}


// ── EXECUTA AO CARREGAR A PÁGINA ──────────────────────────────

renderFormacoes()
renderExperiencias()


// ── FORMULÁRIO: ADICIONAR EXPERIÊNCIA ─────────────────────────

const formExp = document.getElementById("form-experiencia")

if (formExp) {

    formExp.addEventListener("submit", async function (e) {

        // impede o comportamento padrão (recarregar a página)
        e.preventDefault()

        // envia os dados para a API via POST
        await fetch(`${API}/experiencias`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                cargo:    document.getElementById("cargo").value,
                empresa:  document.getElementById("empresa").value,
                periodo:  document.getElementById("periodo").value,
                descricao: document.getElementById("descricao").value
            })
        })

        // feedback ao usuário
        alert("Experiência adicionada!")

        // limpa o formulário
        formExp.reset()

        // atualiza a lista na tela
        renderExperiencias()
    })
}


// ── FORMULÁRIO: ADICIONAR FORMAÇÃO ────────────────────────────

const formFormacao = document.getElementById("form-formacao")

if (formFormacao) {

    formFormacao.addEventListener("submit", async function (e) {

        // impede recarregar a página
        e.preventDefault()

        // envia os dados para a API via POST
        await fetch(`${API}/formacoes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                titulo:      document.getElementById("titulo-formacao").value,
                instituicao: document.getElementById("instituicao-formacao").value
            })
        })

        // feedback ao usuário
        alert("Formação adicionada!")

        // limpa o formulário
        formFormacao.reset()

        // atualiza a lista na tela
        renderFormacoes()
    })
}