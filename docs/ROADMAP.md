# Próximos passos do AuthFlow

O AuthFlow é um projeto educacional que explora autenticação, controle de acesso e gestão de registros com React, TypeScript, Express, Prisma e MongoDB.

Esta página apresenta a evolução planejada do projeto. **Os recursos listados abaixo ainda não estão implementados.**

## Base atual

- Cadastro e login com senha protegida por hash bcrypt e JWT com expiração.
- Registros isolados por proprietário, com autorização no back-end.
- Demonstração com dados locais, separada das contas reais.
- Verificação de prontidão do banco e tratamento de indisponibilidade.
- Testes de integração com MongoDB temporário, cobrindo cadastro, login, persistência e queda do banco.

## Evolução planejada

| Foco | Próxima entrega | Por que evoluir |
| --- | --- | --- |
| Sessões | Cookies HttpOnly, proteção CSRF e revogação no logout | Reduzir a exposição dos tokens e permitir encerrar acessos no servidor. |
| Proteção contra abuso | Limites de tentativas de login e cadastro entre instâncias | Tornar a autenticação mais resistente a tentativas automatizadas. |
| Ciclo de vida da conta | Confirmação de e-mail e recuperação de senha por links temporários | Validar a posse do endereço e oferecer recuperação de acesso. |
| Experiência | Perfil, gestão de sessões e revisão de acessibilidade | Dar mais controle ao usuário e melhorar os fluxos de uso. |
| Operação | Alertas de disponibilidade e logs sem dados sensíveis | Facilitar a identificação e a investigação de falhas. |

## Critério de evolução

A prioridade é fortalecer sessões e proteção contra abuso antes de ampliar as funcionalidades da conta. Cada entrega deverá incluir testes de autorização e cenários de falha, validação no navegador e atualização da documentação.

O projeto continua sendo uma demonstração educacional. Hoje, o logout remove o token do navegador, mas não revoga um JWT já emitido no servidor. Confirmação de e-mail e recuperação de senha permanecem como próximos passos, dependentes da configuração de envio.
