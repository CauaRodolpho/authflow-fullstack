# AuthFlow

Aplicação Full Stack de autenticação e gestão de usuários fictícios, com React, TypeScript, Express, Prisma e MongoDB.

**Estado:** demonstração educacional publicada.

[**Aplicação na Vercel**](https://authflow-web-pink.vercel.app/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![Apresentação de AuthFlow em dispositivos](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-devices.webp)

## O projeto

Explora o fluxo entre conta de acesso, sessão e painel CRUD. A demonstração deve utilizar somente dados fictícios. As proteções implementadas são fundamentos educacionais, sem certificação de segurança ou prontidão para produção.

## Demonstração

[Acessar o AuthFlow na Vercel](https://authflow-web-pink.vercel.app/)

A aplicação oferece duas formas de acesso:

- **Criar conta:** registra uma conta com senha protegida.
- **Acessar demonstração:** abre uma sessão temporária sem necessidade de cadastro.

Depois do acesso, o usuário encontra um painel para cadastrar, pesquisar, editar e excluir registros fictícios.

## Funcionalidades

### Autenticação

- Criação de conta
- Login com e-mail e senha
- Acesso demonstrativo sem cadastro
- Senhas protegidas com `bcrypt`
- Autenticação utilizando JWT
- Sessão com duração de 2 horas
- Encerramento automático de sessão expirada
- Logout seguro
- Mensagens de erro e sucesso

### Gerenciamento de usuários

- Cadastro de usuários
- Listagem dos registros
- Pesquisa por nome, e-mail ou idade
- Edição de informações
- Exclusão com confirmação personalizada
- Validação dos dados no front-end e no back-end
- Indicadores com total de usuários e média de idade
- Estados de carregamento e lista vazia

### Interface

- Design cyber inspirado em ambientes virtuais
- Cena 3D interativa com Spline
- Grade de fundo com interação suave pelo mouse
- Animações com Framer Motion
- Layout responsivo
- Interface adaptada para dispositivos móveis
- Suporte a `prefers-reduced-motion`
- Ícones com Lucide React

## Melhorias planejadas

Os [próximos passos do projeto](docs/ROADMAP.md) priorizam segurança das sessões, proteção contra abuso e evolução da experiência. O documento distingue a base atual dos recursos planejados.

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

O navegador nunca acessa o banco diretamente:

```text
Front-end → API Express → Prisma → MongoDB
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

## Organização do código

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

## Validação e limites

`npm test` executa testes HTTP de autorização com Prisma simulado e testes do CRUD demonstrativo local. A suíte cobre acesso cruzado, token expirado, validação e isolamento entre demos. Não usa o MongoDB de produção e não substitui homologação com banco de teste. `npm run build` e `npm run lint` verificam o frontend.

## Segurança e limitações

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

Homologar o CRUD com MongoDB separado e ampliar as proteções de operação antes de uso real.

## Licença

Este projeto utiliza a licença ISC.

## Capturas complementares

### Notebook

![Notebook](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-notebook.webp)

### Celular

![Celular](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-phone.webp)

### Tablet

![Tablet](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/4k/authflow-tablet.webp)

## Autor e uso

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
