# RanTech Agenda API

## Sobre o projeto

A RanTech Agenda API é uma API REST simples, desenvolvida como atividade prática do curso da empresa, com o objetivo de aplicar os conhecimentos de Git, GitHub, versionamento de software e desenvolvimento colaborativo.

O projeto simula o gerenciamento de agendamentos de uma barbearia, permitindo consultar informações de clientes, profissionais e horários.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- Git e GitHub

## Funcionalidades

**Implementadas:**

- Verificar se a API está funcionando.
- Listar os agendamentos cadastrados.
- Consultar um agendamento pelo ID.
- Criar novos agendamentos com validação dos campos obrigatórios.
- Cancelar agendamentos.
- Retornar erro 404 quando um agendamento não for encontrado.
- Filtrar agendamentos por data.
- Executar testes automatizados para validar os endpoints.

**Melhorias futuras:**

- Implementar persistência dos dados em banco de dados.
- Ampliar as validações de conflitos de horários.
- Adicionar novos cenários aos testes automatizados.

## Como executar

É necessário ter Node.js e npm instalados.

Após clonar o repositório, acesse a branch `develop`, entre na pasta do projeto e execute:

```bash
npm ci
node index.js
```

A API poderá ser acessada em `http://localhost:3000`.

## Endpoints de consulta

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verifica o funcionamento da API |
| GET | `/agendamentos` | Lista os agendamentos |
| GET | `/agendamentos?data=AAAA-MM-DD` | Lista os agendamentos de uma data |
| GET | `/agendamentos/:id` | Consulta um agendamento específico |

Os dados são armazenados temporariamente em memória, sem banco de dados persistente nesta etapa.

## Organização do Git Flow

- `master`: versão estável do projeto.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de novas funcionalidades.
- `hotfix/*`: correções urgentes.

## Trabalho colaborativo

Um colega contribuiu com a implementação de filtro por data, testes e atualização do README. A contribuição foi revisada, aprovada e integrada à develop por Pull Request. O Pull Request final foi revisado e mesclado na master.

### Funcionalidade destinada ao colaborador

Implementar um filtro de agendamentos por data, utilizando um parâmetro na rota de listagem.

A funcionalidade deve manter o comportamento atual da listagem quando nenhuma data for informada.

## Objetivo acadêmico

Demonstrar a utilização prática de Git, GitHub, Git Flow, commits, branches, Pull Requests, revisão de código e colaboração entre desenvolvedores.

## Limitações atuais

Os agendamentos são armazenados temporariamente em memória.

Ao reiniciar o servidor, os novos agendamentos são perdidos e os dados iniciais são restaurados.

Como melhoria futura, recomenda-se implementar um banco de dados para garantir a persistência das informações.