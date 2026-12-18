# AuthFlow

Aplicação Full Stack de autenticação e gestão de usuários fictícios, com React, TypeScript, Express, Prisma e MongoDB.

**Estado:** demonstração educacional publicada.

[**Aplicação na Vercel**](https://authflow-web-pink.vercel.app/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![Apresentação de AuthFlow em dispositivos](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-devices.webp)

## O projeto

Explora o fluxo entre conta de acesso, sessão e painel CRUD. A demonstração deve utilizar somente dados fictícios. As proteções implementadas são fundamentos educacionais, sem certificação de segurança ou prontidão para produção.

## Demonstração

1. Escolha **Acessar demonstração** para abrir uma sessão temporária sem cadastro.
2. Cadastre um usuário fictício e pesquise pelo nome.
3. Edite a idade e confira a mudança na média do painel. Exclua o registro para encerrar o teste.

## Funcionalidades

- **Acesso** — criação de conta, login por e-mail e senha, sessão de duas horas e logout.
- **Gestão de usuários** — cadastro, busca por nome, e-mail ou idade, edição e exclusão com confirmação.
- **Interface** — cena 3D interativa, suporte a movimento reduzido e estados de carregamento e lista vazia.

## Tecnologias e decisões

### Front-end

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Spline 3D
- Axios
- Lucide React
- Estrutura de componentes inspirada em shadcn/ui

### Back-end

- Node.js
- Express
- Prisma ORM
- MongoDB
- Zod
- JSON Web Token
- bcrypt

## Arquitetura

```mermaid
flowchart LR
    A[React + TypeScript] -->|Axios| B[API Express]
    B -->|Prisma ORM| C[(MongoDB)]
    B --> D[JWT]
    B --> E[bcrypt]
```

## Executar localmente

### Requisitos

Antes de começar, tenha instalado:

- Node.js 20 ou superior
- npm
- Uma conexão com MongoDB
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/CauaRodolpho/authflow-fullstack.git
cd authflow-fullstack
```

### 2. Instale as dependências

Na pasta principal:

```bash
npm install
npm run install:all
```

### 3. Configure o back-end

Copie o arquivo de exemplo:

#### Windows

```bash
copy Backend\.env.example Backend\.env
```

#### Linux ou macOS

```bash
cp Backend/.env.example Backend/.env
```

Abra `Backend/.env` e configure:

```env
DATABASE_URL="mongodb+srv://USUARIO:SENHA@CLUSTER.mongodb.net/authflow?retryWrites=true&w=majority"
PORT=3000
CORS_ORIGIN="http://localhost:5173"
JWT_SECRET="adicione-uma-chave-secreta-com-pelo-menos-32-caracteres"
```

O `JWT_SECRET` pode ser gerado com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> Nunca envie o arquivo `.env` ao GitHub.

### 4. Prepare o Prisma

```bash
npm run prisma:generate
npm run prisma:push
```

### 5. Inicie o projeto

```bash
npm run dev
```

Endereços locais:

- Front-end: `http://localhost:5173`
- API: `http://localhost:3000`
- Verificação da API: `http://localhost:3000/health`

## Comandos

| Comando                   | Função                          |
| ------------------------- | ------------------------------- |
| `npm run dev`             | Inicia front-end e back-end     |
| `npm run dev:frontend`    | Inicia somente o front-end      |
| `npm run dev:backend`     | Inicia somente o back-end       |
| `npm run build`           | Gera o build do front-end       |
| `npm run lint`            | Executa a análise do front-end  |
| `npm run prisma:generate` | Gera o Prisma Client            |
| `npm run prisma:push`     | Sincroniza o schema com o banco |
| `npm run prisma:studio`   | Abre o Prisma Studio            |

<details><summary>Estrutura do código, modelos e rotas da API</summary>

### Organização do código

```text
authflow-fullstack/
├── Backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── lib/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── Front-end/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/
│   │   ├── lib/
│   │   ├── service/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Modelos do banco

O projeto separa contas de acesso dos usuários administrados pelo CRUD.

### `Account`

Armazena as contas autorizadas a entrar no sistema:

- Nome
- E-mail
- Hash da senha
- Data de criação
- Data de atualização

### `User`

Armazena os usuários fictícios cadastrados no painel:

- Nome
- E-mail
- Idade
- Data de criação
- Data de atualização

O acesso demonstrativo gera uma sessão temporária exclusiva e não cria um registro em `Account`. O CRUD demonstrativo usa exemplos fictícios em `sessionStorage`; não consulta nem altera a coleção MongoDB. Uma nova entrada gera outra demonstração.

## Endpoints

### Autenticação

| Método | Rota             | Função                        |
| ------ | ---------------- | ----------------------------- |
| `POST` | `/auth/register` | Cria uma conta                |
| `POST` | `/auth/login`    | Autentica uma conta           |
| `POST` | `/auth/demo`     | Gera uma sessão demonstrativa |

### Usuários

As rotas abaixo exigem um token JWT de conta real e filtram os registros por `ownerId`. Tokens demonstrativos são rejeitados na API. Registros antigos sem proprietário ficam inacessíveis; não são apagados nem atribuídos automaticamente a alguém.

| Método   | Rota            | Função                     |
| -------- | --------------- | -------------------------- |
| `POST`   | `/usuarios`     | Cadastra um usuário        |
| `GET`    | `/usuarios`     | Lista ou pesquisa usuários |
| `GET`    | `/usuarios/:id` | Busca um usuário           |
| `PUT`    | `/usuarios/:id` | Atualiza um usuário        |
| `DELETE` | `/usuarios/:id` | Exclui um usuário          |

### Sistema

| Método | Rota      | Função                          |
| ------ | --------- | ------------------------------- |
| `GET`  | `/health` | Verifica o funcionamento da API |

</details>

## Validação e limites

`npm test` executa testes HTTP de autorização com Prisma simulado e testes do CRUD demonstrativo local. A suíte cobre acesso cruzado, token expirado, validação e isolamento entre demos. Não usa o MongoDB de produção e não substitui homologação com banco de teste. `npm run build` e `npm run lint` verificam o frontend.

### Segurança

- Senhas armazenadas somente como hash bcrypt
- Tokens JWT assinados no back-end
- Rotas do CRUD protegidas
- Validação de entrada com Zod
- Hashes de senha nunca são enviados ao navegador
- Respostas de autenticação utilizam `Cache-Control: no-store`
- CORS configurável por variável de ambiente
- Arquivos `.env` ignorados pelo Git
- Cabeçalho `x-powered-by` desabilitado

Este projeto apresenta fundamentos de segurança para fins educacionais. Antes de utilizá-lo em produção, seriam necessárias medidas adicionais, como rate limiting, cookies `httpOnly`, revogação de sessão no servidor, recuperação de senha e testes com banco de homologação. O logout remove o token do navegador; um token copiado continua válido até expirar (duas horas). O índice único de e-mail legado da coleção de registros ainda é global.

## Minha contribuição e aprendizados

O projeto pratica integração entre interface, autenticação e persistência, com rotas protegidas e gestão de registros. A origem das aulas de referência é indicada no portfólio; a documentação não atribui autoria exclusiva a bibliotecas ou bases de estudo. IA foi utilizada como apoio nas revisões do portfólio e desta documentação.

## Próximos passos

A próxima etapa é validar o cadastro, a edição e a exclusão em um MongoDB de teste isolado. O [plano de evolução](docs/ROADMAP.md) detalha as prioridades para sessões e proteção contra abuso.

## Licença

Este projeto utiliza a licença ISC.

## Galeria

### Notebook

![Notebook](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-notebook.webp)

### Celular

![Celular](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-phone.webp)

### Tablet

![Tablet](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-tablet.webp)

## Autor e contato

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
