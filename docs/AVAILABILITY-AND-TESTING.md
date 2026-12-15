# Disponibilidade e validação de acesso

## Sinais de saúde

- `GET /health`: verifica somente se a API está respondendo. Não comprova conexão com MongoDB.
- `GET /ready`: executa `ping` pelo Prisma. Retorna 200 quando o banco responde e 503 quando falha ou excede três segundos. Não expõe endereço nem credenciais. O limite da resposta não cancela operações já iniciadas pelo driver.
- Falhas conhecidas de conexão no cadastro, login e CRUD retornam 503, código `DATABASE_UNAVAILABLE` e `Retry-After: 30`. Falhas inesperadas continuam como 500 para não esconder bugs.

Quando o Atlas estiver pausado, retome o cluster no painel e aguarde `/ready` voltar a 200. Se continuar indisponível, confira conexão, DNS, credenciais e acesso de rede. Não recrie coleções nem altere senhas para contornar um cluster pausado. A demonstração usa armazenamento local e não comprova funcionamento do cadastro real.

## Testes

`npm test` executa testes de contrato e políticas de sessão; as coleções desses testes usam doubles, não um banco real.

`npm run test:integration` baixa um binário MongoDB e inicia um replica set temporário na interface local, usando `mongodb-memory-server`. A URI é gerada pelo teste, validada como local e atribuída antes de importar o Prisma. Não lê a conexão de produção nem carrega `.env`. O schema só é aplicado ao banco temporário. As instâncias são encerradas ao terminar.

O teste real cobre cadastro, duplicidade, hash de senha, login correto e incorreto, persistência após novo login, leitura autenticada, token expirado, acesso sem token, prontidão e indisponibilidade após parar o MongoDB. Não envia e-mails nem valida interação visual no navegador.

Logout atualmente remove o token do navegador. Um JWT já emitido continua válido até expirar; o teste de acesso sem token não é evidência de revogação no servidor. Confirmação de e-mail e recuperação de senha não fazem parte desta entrega.

O workflow `validation.yml` executa as suítes, lint e build em pushes e pull requests. Downloads do MongoDB e execução do binário precisam estar disponíveis no ambiente de CI.
