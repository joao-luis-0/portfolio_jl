// URL base da API
const API = 'http://localhost:3000'


// ── SAUDAÇÃO ──────────────────────────────────────────────────

function mostrarSaudacao() {
    const agora = new Date()
    const hora = agora.getHours()
    let mensagem = ""

    if (hora >= 5 && hora < 12) {
        mensagem = "Bom dia ☀️"
    } else if (hora >= 12 && hora < 18) {
        mensagem = "Boa tarde 🌤️"
    } else {
        mensagem = "Boa noite 🌙"
    }

    const el = document.getElementById("saudacao")
    if (el) el.textContent = mensagem
}

window.onload = function () {
    mostrarSaudacao()
    renderProjetos()
}


// ── RENDERIZAR PROJETOS (busca da API) ────────────────────────

async function renderProjetos() {
    const lista = document.getElementById("listaProjetos")
    if (!lista) return

    // busca os projetos salvos no banco
    const res = await fetch(`${API}/projetos`)
    const projetos = await res.json()

    lista.innerHTML = ""

    projetos.forEach(p => {
        lista.innerHTML += `
        <div class="projeto-card" data-categoria="${p.categoria}">
            <h3>${p.titulo}</h3>
            <p>${p.descricao}</p>
            <p>Tecnologias: ${p.tecnologias}</p>
            <a href="${p.link}" target="_blank" class="btn-projeto">Ver no GitHub</a>
        </div>
        `
    })
}


// ── FILTRAR PROJETOS ──────────────────────────────────────────

function filtrarProjetos() {
    let filtro = document.getElementById("filtro").value
    let projetos = document.querySelectorAll(".projeto-card")

    projetos.forEach(function (projeto) {
        let categoria = projeto.getAttribute("data-categoria")

        if (filtro === "todos") {
            projeto.style.display = "block"
        } else if (filtro === categoria) {
            projeto.style.display = "block"
        } else {
            projeto.style.display = "none"
        }
    })
}


// ── ÁREA DO ADMINISTRADOR ─────────────────────────────────────

function acessarAdmin() {
    let senha = prompt("Digite a senha de administrador")

    if (senha === "1234") {
        document.getElementById("form-admin").style.display = "block"
    } else {
        alert("Acesso negado")
    }
}


// ── ADICIONAR PROJETO (salva na API) ──────────────────────────

async function adicionarProjeto() {
    const titulo      = document.getElementById("tituloProjeto").value
    const descricao   = document.getElementById("descricaoProjeto").value
    const tecnologias = document.getElementById("tecnologiasProjeto").value
    const link        = document.getElementById("linkProjeto").value
    const categoria   = document.getElementById("categoriaProjeto").value

    // envia para a API, que salva no MySQL
    await fetch(`${API}/projetos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, descricao, tecnologias, link, categoria })
    })

    alert("Projeto adicionado!")

    // atualiza a lista buscando do banco novamente
    renderProjetos()
}