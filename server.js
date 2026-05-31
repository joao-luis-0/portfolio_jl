require('dotenv').config()

const fastify = require('fastify')({ logger: true })
const mysql   = require('mysql2/promise')

fastify.register(require('@fastify/cors'), {
  origin:  ['http://127.0.0.1:5500', 'http://localhost:5501'],
  methods: ['GET', 'POST', 'PUT', 'DELETE']
})

// Pool de conexões — cria ao registrar o plugin
fastify.register(async function (app) {

const db = mysql.createPool({
    host:     process.env.DB_HOST,
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  })


  // ── FORMAÇÕES ──────────────────────────────────────────────

  app.get('/formacoes', async () => {
    const [rows] = await db.query('SELECT * FROM formacoes')
    return rows
  })

  app.get('/formacoes/:id', async (req, reply) => {
    const [rows] = await db.query('SELECT * FROM formacoes WHERE id = ?', [req.params.id])
    if (!rows.length) return reply.code(404).send({ erro: 'Formação não encontrada' })
    return rows[0]
  })

  app.post('/formacoes', async (req, reply) => {
    const { titulo, instituicao } = req.body
    const [result] = await db.query(
      'INSERT INTO formacoes (titulo, instituicao) VALUES (?, ?)',
      [titulo, instituicao]
    )
    return reply.code(201).send({ mensagem: 'Formação adicionada!', id: result.insertId })
  })

  app.put('/formacoes/:id', async (req, reply) => {
    const { titulo, instituicao } = req.body
    const [result] = await db.query(
      'UPDATE formacoes SET titulo = ?, instituicao = ? WHERE id = ?',
      [titulo, instituicao, req.params.id]
    )
    if (!result.affectedRows) return reply.code(404).send({ erro: 'Formação não encontrada' })
    return { mensagem: 'Formação atualizada!' }
  })

  app.delete('/formacoes/:id', async (req, reply) => {
    const [result] = await db.query('DELETE FROM formacoes WHERE id = ?', [req.params.id])
    if (!result.affectedRows) return reply.code(404).send({ erro: 'Formação não encontrada' })
    return { mensagem: 'Formação removida!' }
  })

  // ── EXPERIÊNCIAS ───────────────────────────────────────────

  app.get('/experiencias', async () => {
    const [rows] = await db.query('SELECT * FROM experiencias')
    return rows
  })

  app.get('/experiencias/:id', async (req, reply) => {
    const [rows] = await db.query('SELECT * FROM experiencias WHERE id = ?', [req.params.id])
    if (!rows.length) return reply.code(404).send({ erro: 'Experiência não encontrada' })
    return rows[0]
  })

  app.post('/experiencias', async (req, reply) => {
    const { cargo, empresa, periodo, descricao } = req.body
    const [result] = await db.query(
      'INSERT INTO experiencias (cargo, empresa, periodo, descricao) VALUES (?, ?, ?, ?)',
      [cargo, empresa, periodo, descricao]
    )
    return reply.code(201).send({ mensagem: 'Experiência adicionada!', id: result.insertId })
  })

  app.put('/experiencias/:id', async (req, reply) => {
    const { cargo, empresa, periodo, descricao } = req.body
    const [result] = await db.query(
      'UPDATE experiencias SET cargo = ?, empresa = ?, periodo = ?, descricao = ? WHERE id = ?',
      [cargo, empresa, periodo, descricao, req.params.id]
    )
    if (!result.affectedRows) return reply.code(404).send({ erro: 'Experiência não encontrada' })
    return { mensagem: 'Experiência atualizada!' }
  })

  app.delete('/experiencias/:id', async (req, reply) => {
    const [result] = await db.query('DELETE FROM experiencias WHERE id = ?', [req.params.id])
    if (!result.affectedRows) return reply.code(404).send({ erro: 'Experiência não encontrada' })
    return { mensagem: 'Experiência removida!' }
  })

  // ── PROJETOS ───────────────────────────────────────────────

  app.get('/projetos', async () => {
    const [rows] = await db.query('SELECT * FROM projetos')
    return rows
  })

  app.get('/projetos/:id', async (req, reply) => {
    const [rows] = await db.query('SELECT * FROM projetos WHERE id = ?', [req.params.id])
    if (!rows.length) return reply.code(404).send({ erro: 'Projeto não encontrado' })
    return rows[0]
  })

  app.post('/projetos', async (req, reply) => {
    const { titulo, descricao, tecnologias, link, categoria } = req.body
    const [result] = await db.query(
      'INSERT INTO projetos (titulo, descricao, tecnologias, link, categoria) VALUES (?, ?, ?, ?, ?)',
      [titulo, descricao, tecnologias, link, categoria]
    )
    return reply.code(201).send({ mensagem: 'Projeto adicionado!', id: result.insertId })
  })

  app.put('/projetos/:id', async (req, reply) => {
    const { titulo, descricao, tecnologias, link, categoria } = req.body
    const [result] = await db.query(
      'UPDATE projetos SET titulo = ?, descricao = ?, tecnologias = ?, link = ?, categoria = ? WHERE id = ?',
      [titulo, descricao, tecnologias, link, categoria, req.params.id]
    )
    if (!result.affectedRows) return reply.code(404).send({ erro: 'Projeto não encontrado' })
    return { mensagem: 'Projeto atualizado!' }
  })

  app.delete('/projetos/:id', async (req, reply) => {
    const [result] = await db.query('DELETE FROM projetos WHERE id = ?', [req.params.id])
    if (!result.affectedRows) return reply.code(404).send({ erro: 'Projeto não encontrado' })
    return { mensagem: 'Projeto removido!' }
  })

})

// ── INICIAR ────────────────────────────────────────────────────
fastify.listen({ port: 3000 }, (err) => {
  if (err) { console.error(err); process.exit(1) }
  console.log('✅ Servidor rodando em http://localhost:3000')
})