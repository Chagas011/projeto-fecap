# Projeto FECAP

Sistema de gerenciamento de alunos desenvolvido como desafio técnico utilizando React, Node.js, TypeScript, Express, Prisma ORM e PostgreSQL.

---

# 1. Parte Teórica

## 📄 1. Explique a diferença entre tipos explícitos e inferência de tipos no TypeScript. Dê um exemplo de cada.

**R:** Tipos explícitos são definidos manualmente pelo desenvolvedor, informando ao TypeScript qual é o tipo da variável. Já a inferência de tipos ocorre quando o TypeScript consegue deduzir o tipo automaticamente a partir do valor atribuído.

**Exemplos:**

```ts
// Tipo explícito
let nome: string = "Washington";

// Inferência de tipo
let idade = 25;
```

---

## 📄 2. O que é async/await e como ele facilita o trabalho com código assíncrono?

**R:** Async/await é uma forma mais legível de trabalhar com Promises. O `await` aguarda a conclusão de uma operação assíncrona antes de continuar a execução.

---

## 📄 3. Explique o fluxo de uma requisição HTTP do frontend ao backend e de volta ao frontend.

**R:** O frontend envia uma requisição HTTP para uma rota da API. O backend recebe a requisição, executa validações e regras de negócio, consulta ou altera dados no banco de dados e retorna uma resposta. O frontend recebe essa resposta e atualiza a interface apresentada ao usuário.

---

## 📄 4. Qual a diferença entre os métodos HTTP GET e POST? Em qual situação você usaria cada um?

**R:** O método GET é utilizado para consultar ou buscar dados sem alterar o estado da aplicação. Já o método POST é utilizado para criar novos recursos ou enviar dados para processamento no servidor.

**Exemplos:**

```http
GET /alunos
```

Lista todos os alunos.

```http
POST /alunos
```

Cria um novo aluno.

---

## 📄 5. Dado o cenário: o frontend faz uma requisição ao backend e a resposta demora mais de 10 segundos. Como você trataria isso no código para informar o usuário?

**R:** Eu exibiria um indicador de carregamento (loading/spinner) enquanto a requisição estivesse em andamento. Caso a demora ultrapassasse um tempo aceitável, exibiria uma mensagem informando que a operação está demorando mais que o esperado e permitiria ao usuário tentar novamente.

---

# 2. Parte Prática

## URLs da Aplicação

Frontend:
http://localhost:5173

Backend:
http://localhost:3001

---

## Tecnologias Utilizadas

### Backend

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Docker
- Docker Compose
- Clean Architecture

### Frontend

- React
- TypeScript
- Vite
- Axios
- TanStack Query
- React Hook Form
- Zod
- Shadcn/UI
- Tailwind CSS

---

# Decisões Arquiteturais

## Clean Architecture

O backend foi organizado seguindo os princípios da Clean Architecture.

### Controllers

Responsáveis por receber as requisições HTTP, validar os dados recebidos e acionar os casos de uso.

### Use Cases

Responsáveis por concentrar as regras de negócio da aplicação.

### Repositories

Responsáveis por abstrair o acesso ao banco de dados.

### Entities

Representam os objetos do domínio da aplicação.

Essa separação reduz o acoplamento entre regras de negócio e infraestrutura, facilitando manutenção e testes.

---

## Validação de Dados

O backend utiliza Zod para validar os dados recebidos nas requisições.

A validação ocorre antes da execução dos casos de uso, garantindo que apenas dados válidos cheguem à camada de negócio.

---

## Persistência

A persistência dos dados é realizada através do Prisma ORM, fornecendo:

- Tipagem forte
- Segurança nas consultas
- Melhor experiência de desenvolvimento
- Integração com PostgreSQL

---

# Estrutura do Backend

```txt
src
├── application
│   ├── controllers
│   ├── entities
│   └── useCases
│
├── infra
│   ├── database
│   │   ├── prisma
│   │   └── repositories
│
├── routes
├── app.ts
└── index.ts
```

---

# Instruções de Execução do Backend

## 1. Acesse a pasta do backend

```bash
cd backend
```

---

## 2. Crie o arquivo .env

Na raiz do projeto crie um arquivo `.env`:

```env
PORT=3001
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/fecap_db"
```

---

## 3. Suba os containers

```bash
docker compose up -d --build
```

Verifique se os containers estão rodando:

```bash
docker ps
```

Você deverá visualizar:

```txt
backend
postgres_db
```

---

## 4. Entrar no container da API

Como o Prisma será executado dentro do ambiente Docker, é necessário acessar o terminal do container da aplicação:

```bash
docker exec -it backend sh
```

---

## 5. Executar as migrations

Dentro do container execute:

```bash
npx prisma migrate dev
```

Após a conclusão:

```bash
exit
```

O backend estará pronto para uso.

---

# Alterações no Schema do Prisma

Sempre que houver alterações no arquivo `schema.prisma`, execute dentro do container:

```bash
npx prisma generate
```

```bash
npx prisma migrate dev
```

---

# Comandos Úteis

## Subir containers

```bash
docker compose up -d
```

## Parar containers

```bash
docker compose down
```

## Parar containers e remover volumes

```bash
docker compose down -v
```

## Visualizar logs da API

```bash
docker logs -f backend
```

---

# Instruções de Execução do Frontend

## 1. Acesse a pasta do frontend

```bash
cd frontend
```

---

## 2. Instale as dependências

```bash
npm install
```

---

## 3. Execute a aplicação

```bash
npm run dev
```

---

# Organização do Frontend

O frontend foi organizado em camadas para separar responsabilidades e facilitar a manutenção do código.

## services

Responsável pela comunicação com a API.

Centraliza as chamadas HTTP utilizando Axios.

---

## hooks

Concentra a lógica de acesso aos dados utilizando TanStack Query.

Responsável por:

- Busca de dados
- Cache
- Revalidação automática
- Loading
- Tratamento de erros

---

## components

Agrupa componentes reutilizáveis da aplicação, como:

- Tabelas
- Formulários
- Cards
- Dialogs

Além dos componentes fornecidos pelo Shadcn/UI.

---

## types

Contém as definições de tipos TypeScript utilizadas na aplicação, como a interface `Aluno`, garantindo tipagem forte e maior segurança durante o desenvolvimento.

---

## Formulários

Os formulários foram implementados utilizando:

- React Hook Form
- Zod

O Zod é responsável pela validação dos dados e pela inferência automática dos tipos TypeScript através do `z.infer`.

Dessa forma, as regras de validação e a tipagem ficam centralizadas em um único local, evitando duplicação de código.

Exemplo:

```ts
export const createAlunoSchema = z.object({
  nome: z.string().min(3),
  idade: z.number().positive(),
  curso: z.string().min(3),
});

export type CreateAlunoFormData = z.infer<typeof createAlunoSchema>;
```

---

# Funcionalidades

✅ Cadastro de alunos

✅ Listagem de alunos

✅ Busca por nome ou curso

✅ Atualização de alunos

✅ Exclusão de alunos

✅ Cálculo da média de idade

✅ Validação de formulários

✅ Feedback visual de carregamento

✅ Feedback de sucesso e erro

---

# Autor

Washington Chagas
