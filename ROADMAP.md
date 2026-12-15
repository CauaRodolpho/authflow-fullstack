# Roadmap — AuthFlow

**Base:** revisão exploratória de 14/12/2026 e leitura do código atual. **Estado:** parcialmente implementado; aceite integral ainda depende de homologação.

[Aplicação na Vercel](https://authflow-web-pink.vercel.app/) · [README](README.md) · [Padrão de documentação](docs/README_GUIDE.md) · [Revisão de origem](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md)

Fazer a demonstração mostrar o CRUD imediatamente e comprovar o fluxo real sem misturar dados de visitantes.

## Prioridades e aceite

### U01 · P1 — Demo isolada com exemplos

- [ ] Implementação e validação pendentes.
- **Como implementar:** Definir ciclo de vida da sessão demo na API e disponibilizar usuários fictícios isolados por visitante; evitar uma coleção pública compartilhada.
- **Aceite:** Novo visitante vê exemplos editáveis; alterações de A não aparecem para B; dados reais nunca entram na demo.
- **Dependências:** Confirmar banco/ambiente de homologação e política de limpeza.

### U02 · P2 — CRUD com feedback completo

- [ ] Implementação e validação pendentes.
- **Como implementar:** Revisar `Front-end/src/components/dashboard.tsx` e rotas de usuários: estados de envio, sucesso, erro, vazio, edição e confirmação de remoção.
- **Aceite:** Criar/editar/buscar funciona no banco de teste; email duplicado ou idade inválida produz erro útil sem quebrar a lista.
- **Dependências:** Conta e dados sintéticos de teste.

### U03 · P1 — Sessões e autorização comprovadas

- [ ] Implementação e validação pendentes.
- **Como implementar:** Escrever cenários para cadastro, login, logout, expiração e acesso cruzado nas rotas de autenticação/usuários.
- **Aceite:** Uma conta não lê nem altera registros de outra; logout/expiração seguem a política documentada.
- **Dependências:** Não usar o health 200 como evidência de segurança ou acesso ao MongoDB.

### U04 · P2 — Português e contexto da demo

- [ ] Implementação e validação pendentes.
- **Como implementar:** Revisar acentuação e trocar termos vagos por rótulos claros; informar quais dados persistem e por quanto tempo.
- **Aceite:** Login e painel têm português consistente e instrução curta de como experimentar o CRUD.
- **Dependências:** Nenhuma dependência externa.

### U05 · P2 — Erros de API e configuração

- [ ] Implementação e validação pendentes.
- **Como implementar:** Documentar ambientes separados, exemplos sem segredos e comportamento quando API/banco falham.
- **Aceite:** API indisponível não deixa botão travado; interface permite tentar novamente; outra pessoa reproduz o setup.
- **Dependências:** Conexão MongoDB de teste fornecida pelo responsável, fora do Git.

### U06 · P2 — Teste de interface e publicação

- [ ] Implementação e validação pendentes.
- **Como implementar:** Adicionar smoke do demo, CRUD de homologação, teclado e tamanhos de tela; atualizar a evidência do README.
- **Aceite:** Fluxos e limitações registrados; regressões cobertas antes do deploy.
- **Dependências:** Validar também em aparelho físico.

## Como vamos implementar

1. Reproduzir o problema na versão publicada e registrar entrada, resultado atual e resultado esperado.
2. Abrir uma branch curta por grupo de mudanças, por exemplo `fix/ID-descricao`, a partir da main atual. Evitar misturar várias aplicações em uma correção.
3. Alterar a fonte da regra antes de ajustar só o texto visual; incluir teste de regressão quando houver cálculo, permissão, contrato ou persistência.
4. Executar os comandos existentes do projeto e o cenário manual da tarefa; usar dados sintéticos e ambiente separado para operações persistentes.
5. Revisar o diff, publicar preview quando disponível e validar o fluxo. Após integração, aguardar deploy e executar smoke no endereço publicado.
6. Atualizar este roadmap e o README com evidência: commit/PR, comandos/resultados, ambiente e data. Manter pendente o que depende de operação externa ou teste real.

### Critério comum de conclusão

Uma tarefa só fica concluída com comportamento aceito, verificação correspondente e documentação atualizada. Build verde sozinho não comprova integração, entrega de e-mail, segurança ou acessibilidade.

Matriz de interface planejada: 320, 390, 768, 1024 e 1440 pixels; teclado, foco, zoom, temas existentes e movimento reduzido. Testar também teclado virtual/toque em dispositivo físico. Não registrar essa matriz como aprovada antes de executá-la.

## Sequência

- **Etapa 1:** regras e consistência — tarefas P1 e dependências que impedem resultado correto.
- **Etapa 2:** experiência e resiliência — tarefas P2 de fluxo, conteúdo e falhas externas.
- **Etapa 3:** homologação — testes completos, acessibilidade, mobile físico e evidências.

Não há prazo fechado nem tarefas de aplicativo concluídas por esta atualização documental. A estimativa deve ser feita após reproduzir o cenário e conferir dependências.

## Comandos de validação

`npm run lint` e `npm run build`. A raiz não tem script de teste automatizado; introduzir testes da API e do CRUD com banco de teste na fase de validação.

Os comandos foram conferidos nos manifests. Esta rodada documental não executou novamente builds e suítes de todas as aplicações.

## Execução de 14/12/2026

Demo fictícia por sessão em sessionStorage, bloqueada nas rotas de banco; CRUD real filtrado por ownerId; português e foco/Escape no modal.

8 testes com Prisma simulado, lint, TypeScript e build. Browser local: cadastrar/editar/buscar e cancelar exclusão com retorno do foco.

MongoDB real de homologação pendente. Registros legados sem ownerId não são apagados nem atribuídos; ficam ocultos até revisão administrativa. Índice global de e-mail permanece. Logout local não revoga token copiado.

Os itens sem aceite integral permanecem abertos. Evidências em `docs/IMPLEMENTATION-2026-12-14.md`.
