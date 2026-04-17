# Sistema de Ordens de Serviço

Este projeto foi desenvolvido como parte de um desafio técnico para criação de um sistema de registro e acompanhamento de ocorrências de manutenção.

A aplicação permite cadastrar, listar e remover ordens de serviço, com persistência real em banco de dados e integração completa entre frontend e backend via GraphQL.

---

## Tecnologias utilizadas

- Next.js (App Router)
- React
- TypeScript
- Apollo Client e Apollo Server
- GraphQL
- Prisma ORM
- MongoDB Atlas

---

## Funcionalidades implementadas

- Criação de ordens de serviço via formulário
- Validação de campos obrigatórios no frontend
- Listagem das últimas ocorrências (ordenadas por data)
- Filtro por tipo de ocorrência, status e busca textual
- Remoção de ordens
- Integração com API GraphQL
- Persistência de dados no MongoDB
- Atualização automática da lista após criação ou exclusão (refetch)
- Mostrar lista dos últimos 5 incidentes abaixo do formulário
---

## Arquitetura

A aplicação foi estruturada de forma simples, porém seguindo um fluxo de dados:

- O frontend consome a API GraphQL através do Apollo Client
- O backend é implementado com Apollo Server dentro do próprio Next.js
- O Prisma é utilizado como ORM para comunicação com o banco
- O MongoDB Atlas é responsável pela persistência dos dados

Fluxo resumido:

1. O usuário interage com o frontend
2. Uma mutation ou query é enviada para `/api/graphql`
3. O resolver executa a operação via Prisma
4. O banco de dados é atualizado ou consultado
5. A resposta retorna ao frontend
6. A interface é atualizada com os dados mais recentes

---

## Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/AugustoDevK/ordens-servico.git
cd ordens-servico
```
### 2. Instalar as dependências

npm install

### 3. Configurar variáveis de ambiente

`Criar o arquivo .env e adicionar a string de conexão do MongoDB`


### 4. Rodar o projeto

npm run dev
