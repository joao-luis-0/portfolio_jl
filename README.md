# Portfólio — João Luís

Site de portfólio pessoal com integração entre front-end e back-end, utilizando banco de dados MySQL.

---

## Tecnologias utilizadas

- HTML, CSS e JavaScript
- Node.js + Fastify
- MySQL
- mysql2
- dotenv

---

## Como rodar o projeto

### 1. Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- [MySQL](https://dev.mysql.com/downloads/) instalado e rodando

### 2. Instalar as dependências

No terminal, dentro da pasta do projeto:

```bash
npm install
```

### 3. Criar o banco de dados

Abra o MySQL Workbench e execute o seguinte script SQL:

```sql
CREATE DATABASE portfolio;
USE portfolio;

CREATE TABLE formacoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  instituicao VARCHAR(255) NOT NULL
);

CREATE TABLE experiencias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cargo VARCHAR(255) NOT NULL,
  empresa VARCHAR(255) NOT NULL,
  periodo VARCHAR(100) NOT NULL,
  descricao TEXT
);

CREATE TABLE projetos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  tecnologias VARCHAR(255),
  link VARCHAR(255),
  categoria VARCHAR(50)
);
```

### 4. Popular o banco com os dados iniciais

Ainda no MySQL Workbench, execute os inserts abaixo:

```sql
INSERT INTO formacoes (titulo, instituicao) VALUES
('Desenvolvimento de Software Multiplataforma', 'Fatec São José dos Campos (2025 - 2028)'),
('Ensino Médio Técnico em Desenvolvimento de Sistemas', 'ETEC Ilza Nascimento Pintus (Concluído em 2024)');

INSERT INTO experiencias (cargo, empresa, periodo, descricao) VALUES
('Estágio em TI', 'Recovale Assessoria Educacional', 'fev/2026 - Atual',
 'Atuação no Laboratório de Informática, responsável por prestar suporte aos alunos em dúvidas pertinentes à área.'),
('Jovem Aprendiz em TI', 'Jacareí Transporte Urbano (JTU)', 'mar/2025 a jul/2025',
 'Atuação no setor de Tecnologia da Informação, responsável por prestar suporte técnico em demandas relacionadas à área de TI.');

INSERT INTO projetos (titulo, descricao, tecnologias, link, categoria) VALUES
('Projeto de Conclusão de Curso (Técnico)',
 'O ScanViewTCC foi um projeto de TCC, no qual foi desenvolvido um sistema (site, aplicativo e hardware) para monitorar e controlar o acesso a laboratórios escolares, visando segurança e gestão eficiente dos equipamentos.',
 'HTML/CSS, JavaScript, MySQL, React Native, Firebase, Arduino, C++',
 'https://github.com/ScanViewTCC', 'tecnico'),
('Projeto de API: Análise do Censo de 2022',
 'Projeto desenvolvido pela equipe KOITECH, trabalhando na análise de dados do censo de 2022 e transformando informações brutas em dados estratégicos, disponibilizando em um site para visualização.',
 'HTML/CSS, Google Colab, Python, Flask, Pandas, Matplotlib, Numpy',
 'https://github.com/koitech-API', 'graduacao');
```

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as suas credenciais do MySQL:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=suasenha
DB_NAME=portfolio
```

### 6. Iniciar o servidor

```bash
node server.js
```

O servidor vai rodar em: `http://localhost:3000`

### 7. Abrir o front-end

Abra o arquivo `index.html` pelo **Live Server** do VS Code.
