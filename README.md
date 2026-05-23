# Mateus Barber

Sistema estático para agendamento de barbearia com área do cliente, painel admin e integração com Supabase.

## Arquivos

- `index.html`: tela do cliente.
- `admin.html`: painel administrativo.
- `styles.css`: visual escuro premium e responsivo.
- `app.js`: agendamento, horários e WhatsApp.
- `admin.js`: login, dashboard, horários e status dos atendimentos.
- `supabase-config.js`: configurações do Supabase, WhatsApp, senha e serviços.

## Configuração

1. Crie um projeto no Supabase.
2. Rode o arquivo `supabase-setup.sql` no SQL Editor do Supabase.
3. Copie a Project URL e a `anon public key` para `supabase-config.js`.
4. Troque `whatsappNumber` pelo número do barbeiro com DDI e DDD.

O arquivo `supabase-setup.sql` já cria as tabelas, os horários das 08:00 às 22:00, a função de horários ocupados e as policies seguras para produção.

## Modo demo

Enquanto `supabase-config.js` estiver sem URL e chave reais, o sistema usa `localStorage`. Isso permite testar cliente e admin imediatamente no navegador.

## Segurança para venda

Para vender o sistema, rode o arquivo `supabase-security.sql` no SQL Editor do Supabase caso o banco já tenha sido criado com uma versão antiga do SQL.

Ele faz estes ajustes:

- Remove leitura pública da tabela `appointments`.
- Cliente anônimo só pode criar agendamento com status `scheduled`.
- Cliente anônimo não consegue listar nome, endereço ou observação dos agendamentos.
- Cliente consulta apenas os horários ocupados pela função `get_booked_times`.
- Admin autenticado pelo Supabase Auth consegue ver e atualizar agendamentos.
- Só admin autenticado consegue adicionar/remover horários.

Crie o usuário do barbeiro em:

`Supabase > Authentication > Users > Add user`

Depois use esse e-mail e senha na tela `admin.html`.

## Erro ao agendar

Se aparecer erro ao salvar no Supabase, confira estes pontos:

1. A tabela usada pelo sistema é configurada em `supabase-config.js`:

```js
appointmentsTable: "appointments",
slotsTable: "available_slots",
```

2. No seu projeto atual, o Supabase indicou que existe uma tabela chamada `agendamento`, mas a tabela `appointments` não existe. O caminho mais simples é rodar o SQL completo acima para criar `appointments` e `available_slots`.

3. Se quiser usar a tabela `agendamento`, ela precisa ter as mesmas colunas esperadas pelo sistema ou você precisa adaptar o JavaScript.

O erro `new row violates row-level security policy` significa que a tabela existe, mas o Supabase bloqueou a gravação pública.
