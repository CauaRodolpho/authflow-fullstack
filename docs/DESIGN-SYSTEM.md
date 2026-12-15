# Design system e limpeza

## Arquitetura

A paleta está em `Front-end/src/styles/palette.css`. Os tokens semânticos existentes de tema foram preservados. As cores primitivas `tone-*` mantêm os valores anteriores; os componentes reutilizam roles e utilities nomeadas, sem definir `bg-[#...]` em cada tela.

Cores numéricas em gráficos, identidade de provedores e dados de domínio não são automaticamente cores do tema. Valores dinâmicos de gráficos e branding não foram trocados por variáveis que quebrariam SVGs ou dados externos.

Não altere a paleta dentro de um componente. Use os tokens de fundo, texto, borda, ação e foco existentes; para estilos próprios, referencie `var(--ds-...)`. Os seletores de claro/escuro e a ordem da cascata foram mantidos.

## Conteúdo

A demonstração continua isolada em sessionStorage; o CRUD real continua protegido por proprietário na API.

## Limpeza confirmada

- `Front-end/src/assets/lata-de-lixo.svg`

Entradas de servidor, rotas automáticas, declarações de tipos, migrações, testes e assets públicos referenciados não foram apagados por inferência.

## Verificação

`npm run test:design` verifica ausência de cores arbitrárias em utilities, paleta única para CSS e referências válidas. Builds e suítes do produto continuam necessários. Revisão estática não comprova aparência, contraste ou funcionamento em aparelho físico.
