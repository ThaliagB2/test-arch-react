# Documento de Arquitetura — Sales Order Frontend

> **Projeto:** `sales-order-frontend`
> **Versão:** 1.0.0
> **Stack:** React 19 · TypeScript · Vite · MUI 7 · SAP BTP MTA
> **Data:** Abril 2026

---

## 1. Visão Geral da Arquitetura

O `sales-order-frontend` é uma **Single Page Application (SPA)** React que gerencia pedidos de venda. O projeto é empacotado e implantado como uma **Multi-Target Application (MTA)** no SAP Business Technology Platform (BTP), com autenticação via XSUAA e roteamento via SAP Approuter.

Do ponto de vista de design de código, a aplicação segue os princípios da **Clean Architecture** de Robert C. Martin, organizando o código em camadas concêntricas com uma regra de dependência clara: **as camadas internas nunca conhecem as externas**.

```
╔══════════════════════════════════════════════════════════════════╗
║                          PRESENTATION                           ║
║   pages · components · layouts · hooks · controllers            ║
║  ┌────────────────────────────────────────────────────────┐     ║
║  │                      MAIN (DI)                         │     ║
║  │   factories · app · routes                             │     ║
║  │  ┌──────────────────────────────────────────────┐      │     ║
║  │  │                   DATA                       │      │     ║
║  │  │   *UseCase (implementações dos contratos)    │      │     ║
║  │  │  ┌──────────────────────────────────────┐   │      │     ║
║  │  │  │           DOMAIN  (núcleo)           │   │      │     ║
║  │  │  │  models · interfaces · errors        │   │      │     ║
║  │  │  └──────────────────────────────────────┘   │      │     ║
║  │  └──────────────────────────────────────────────┘      │     ║
║  └────────────────────────────────────────────────────────┘     ║
╚══════════════════════════════════════════════════════════════════╝
         ▲ depende de                 ▼ implementa
╔══════════════════════════════════════════════════════════════════╗
║                         INFRA                                   ║
║  FetchHttpClient · *RepositoryImpl · theme · i18n               ║
╚══════════════════════════════════════════════════════════════════╝

Regra de ouro: DOMAIN não importa nada externo.
               INFRA implementa interfaces do DOMAIN.
               MAIN é o único ponto de montagem (wiring).
```

**Estrutura de implantação no SAP BTP:**

```
MTA: sales-order-frontend
├── sales-order-app      → Módulo HTML5 (React SPA)
├── html5deployer        → Publicação no HTML5 App Repository
├── app-router           → Roteamento + autenticação (XSUAA)
└── Serviços BTP
    ├── xsuaa            → Autenticação OAuth2
    ├── html5-apps-repo  → Host + Runtime da SPA
    └── srv-api          → Destino para o backend CAP
```

---

## 2. Estrutura de Pastas

```
sales-order-frontend/
│
├── mta.yaml                        # Descritor MTA (build + deploy BTP)
├── xs-security.json                # Escopos e roles XSUAA
├── package.json                    # Scripts raiz (yarn workspaces)
│
├── app-router/                     # SAP Approuter (autenticação + proxy)
│   ├── package.json
│   └── xs-app.json                 # Rotas do approuter
│
├── html5deployer/                  # Publica o bundle no HTML5 App Repo
│   └── package.json
│
└── sales-order-app/                # ── Aplicação React ──────────────────
    ├── index.html
    ├── vite.config.ts              # Build + proxy de desenvolvimento
    ├── tsconfig.json               # TypeScript strict mode + alias @/
    ├── eslint.config.mjs           # Flat config ESLint + Prettier
    ├── .prettierrc
    │
    └── src/
        │
        ├── domain/                 # CAMADA 1 — Núcleo (zero deps externas)
        │   ├── models/             # Entidades de domínio com mapeamento
        │   │   ├── customer.ts
        │   │   ├── product.ts
        │   │   ├── sales-order-header.ts
        │   │   └── sales-order-item.ts
        │   ├── repositories/       # Interfaces de repositório (contratos)
        │   │   ├── customer-repository.ts
        │   │   └── sales-order-repository.ts
        │   ├── use-cases/          # Interfaces de casos de uso (contratos)
        │   │   ├── customers/
        │   │   └── sales-orders/
        │   ├── protocols/          # Interfaces de infraestrutura
        │   │   └── http-client.ts
        │   └── errors/             # Hierarquia de erros de domínio
        │       ├── abstract-error.ts
        │       ├── bad-request-error.ts
        │       ├── forbidden-error.ts
        │       ├── not-found-error.ts
        │       ├── server-error.ts
        │       └── unauthorized-error.ts
        │
        ├── data/                   # CAMADA 2 — Casos de uso (implementações)
        │   └── use-cases/
        │       ├── customers/
        │       │   └── load-customers-use-case.ts
        │       └── sales-orders/
        │           ├── clone-sales-order-use-case.ts
        │           ├── load-sales-order-by-id-use-case.ts
        │           └── load-sales-orders-use-case.ts
        │
        ├── infra/                  # CAMADA 3 — Detalhes externos
        │   ├── http/
        │   │   └── fetch-http-client.ts    # Implementação HTTP (Fetch API)
        │   ├── repositories/               # Implementações de repositório
        │   │   ├── customer-repository-impl.ts
        │   │   └── sales-order-repository-impl.ts
        │   ├── i18n/                       # Internacionalização (pt-BR / en)
        │   │   ├── index.ts
        │   │   ├── pt-br.json
        │   │   └── en.json
        │   ├── stores/                     # Estado global (Zustand)
        │   │   └── theme-store.ts
        │   └── theme/                      # Configuração do tema MUI
        │       ├── theme-config.ts
        │       ├── theme-defaults.ts
        │       ├── theme-provider.tsx
        │       └── theme-utils.ts
        │
        ├── presentation/           # CAMADA 4 — Interface com o usuário
        │   ├── controllers/        # Mediadores entre use-cases e hooks
        │   │   ├── base/           # Protocolo e implementação base
        │   │   └── sales-orders/
        │   │       └── sales-orders-controller.ts
        │   ├── hooks/              # Estado reativo por domínio
        │   │   └── sales-orders/
        │   │       ├── use-sales-orders.ts
        │   │       └── use-sales-order-detail.ts
        │   ├── pages/              # Páginas roteáveis
        │   │   └── sales-orders/
        │   │       ├── sales-orders-page.tsx
        │   │       ├── sales-orders-detail-page.tsx
        │   │       └── components/ # Componentes exclusivos desta página
        │   │           ├── tables/
        │   │           └── dialogs/
        │   ├── components/         # Componentes globais reutilizáveis
        │   │   ├── error-message/
        │   │   ├── loader/
        │   │   ├── status-badge/
        │   │   ├── tables/
        │   │   └── index.ts        # Barrel export
        │   └── layouts/            # Estrutura visual da aplicação
        │       └── app-shell/
        │           └── app-shell.tsx
        │
        ├── main/                   # CAMADA 5 — Composição (wiring / DI)
        │   ├── index.tsx           # Entry point
        │   ├── app.tsx             # Raiz React (BrowserRouter + Providers)
        │   ├── routes.tsx          # Declaração de rotas
        │   └── factories/          # Injeção de dependência manual
        │       ├── use-cases/      # Monta use-cases com repositórios
        │       ├── controllers/    # Monta controllers com use-cases
        │       └── pages/          # Conecta factories às páginas (React)
        │
        └── shared/                 # Transversal a todas as camadas
            ├── utils/              # Formatações puras (data, moeda, status)
            └── constants/          # Rotas e constantes globais
```

---

## 3. Camadas e Responsabilidades

### 3.1 Domain — O Núcleo

**O que é:** O coração da aplicação. Não depende de nenhuma biblioteca externa (sem React, sem fetch, sem MUI). Contém apenas TypeScript puro.

**Responsabilidades:**
- Definir as **entidades** do sistema (`SalesOrderHeaderModel`, `CustomerModel`, `ProductModel`, `SalesOrderItemModel`)
- Declarar os **contratos** de repositório e casos de uso via interfaces
- Definir o protocolo de comunicação HTTP (`HttpClient`)
- Centralizar a hierarquia de **erros de domínio**

**Regra fundamental:** nenhum arquivo nesta camada pode importar de `@/data`, `@/infra`, `@/presentation` ou `@/main`.

---

### 3.2 Data — Implementações de Casos de Uso

**O que é:** Implementa os contratos definidos no `domain/use-cases/`. É a única camada que constrói o tipo `Either<AbstractError, T>`.

**Responsabilidades:**
- Implementar cada caso de uso, fazendo `try/catch` em torno da chamada ao repositório
- Traduzir exceções lançadas pela infraestrutura em `left(error)`
- Retornar `right(data)` em caso de sucesso

**Regra fundamental:** importa apenas de `@/domain`. Não importa React, não acessa HTTP diretamente.

---

### 3.3 Infra — Detalhes de Infraestrutura

**O que é:** Implementa as interfaces de infraestrutura definidas no `domain`. Conhece as APIs externas, o protocolo HTTP real, o formato de dados da API.

**Responsabilidades:**
- `FetchHttpClient`: executa chamadas HTTP, mapeia status HTTP para erros de domínio (`AbstractError`)
- `*RepositoryImpl`: implementa os repositórios, faz o mapeamento de dados brutos da API para os models de domínio usando os métodos estáticos (`from`, `fromList`)
- `ThemeProvider` e `theme-store`: configuração visual (MUI + Zustand)
- `i18n`: configuração de internacionalização (pt-BR e inglês)

**Regra fundamental:** lança `AbstractError` ao invés de retornar `Either`. Retorna dados de domínio puros, sem Either.

---

### 3.4 Presentation — Interface com o Usuário

**O que é:** Tudo que o usuário vê e interage. Organizado em quatro sub-responsabilidades:

| Sub-camada | Responsabilidade |
|---|---|
| `controllers/` | Mediadores entre use-cases e hooks — orquestram chamadas e expõem `handleResult()` |
| `hooks/` | Estado reativo por domínio — gerenciam loading, error e data via `useState`/`useEffect` |
| `pages/` | Composição visual de uma rota — recebem o controller via props, consomem hooks |
| `components/` | Blocos de UI reutilizáveis — puramente prop-driven, sem estado de domínio próprio |

**Regra fundamental:** não faz chamadas HTTP diretamente. Toda comunicação com o backend passa pelo controller → use-case → repositório.

---

### 3.5 Main — Composição e Injeção de Dependência

**O que é:** O único ponto da aplicação onde as camadas são conectadas. Aqui, as dependências são montadas manualmente (sem framework de DI).

**Responsabilidades:**
- `factories/use-cases/`: instancia `HttpClient` + `RepositoryImpl` + `UseCase`
- `factories/controllers/`: instancia `Controller` com os use-cases necessários
- `factories/pages/`: componentes React que instanciam o controller via `useMemo` e injetam na página
- `routes.tsx`: mapeamento URL → Factory de página
- `app.tsx`: raiz da árvore React (providers, router)

---

## 4. Padrões Aplicados

### 4.1 Clean Architecture

O fluxo de dependências sempre aponta para o centro:

```
Presentation → Domain ← Data ← Infra
     ↑                              ↑
     └──────── Main (DI) ───────────┘
```

A `main/` é o único módulo que conhece todas as camadas — ela é responsável por montar o grafo de dependências.

**Exemplo real (fábrica de use-case):**

```typescript
// src/main/factories/use-cases/load-sales-orders.ts
export const makeLoadSalesOrders = (httpClient: FetchHttpClient) => {
    const repository = new SalesOrderRepositoryImpl(httpClient)  // infra
    return new LoadSalesOrdersUseCase(repository)                 // data
}
```

---

### 4.2 SOLID

#### S — Single Responsibility Principle

Cada classe tem exatamente uma razão para mudar:

- `FetchHttpClient` → apenas executa requisições HTTP e mapeia status para erros
- `SalesOrderRepositoryImpl` → apenas traduz dados brutos da API para models
- `LoadSalesOrdersUseCase` → apenas orquestra a busca de pedidos e encapsula erros em `Either`
- `SalesOrdersController` → apenas expõe as operações do domínio para a camada de UI

#### O — Open/Closed Principle

A hierarquia de erros é aberta para extensão, fechada para modificação:

```typescript
// Novo erro: basta estender AbstractError
export abstract class AbstractError extends Error {
    abstract readonly code: number
}

export class ForbiddenError extends AbstractError {
    readonly code = 403
}
```

O `FetchHttpClient` mapeia status HTTP para erros sem precisar ser modificado quando um novo tipo de erro é adicionado — basta criar a nova classe.

#### L — Liskov Substitution Principle

Qualquer implementação de `SalesOrderRepository` pode substituir outra sem quebrar os use-cases:

```typescript
// LoadSalesOrdersUseCase só conhece a interface
export class LoadSalesOrdersUseCase implements LoadSalesOrders {
    constructor(private readonly repository: SalesOrderRepository) {}
    // ...
}
```

Se amanhã a API mudar para GraphQL, basta criar `SalesOrderRepositoryGraphQL` e trocar na factory.

#### I — Interface Segregation Principle

Os contratos de use-case são granulares — cada interface declara apenas o método que o cliente precisa:

```typescript
// Cada caso de uso tem sua própria interface
export interface LoadSalesOrders {
    execute(): Promise<LoadSalesOrders.Result>
}

export interface CloneSalesOrder {
    execute(id: string): Promise<CloneSalesOrder.Result>
}
```

O `SalesOrdersController` recebe três interfaces independentes, não um serviço monolítico.

#### D — Dependency Inversion Principle

O use-case (`data/`) depende da interface `SalesOrderRepository` (definida em `domain/`), não da implementação concreta `SalesOrderRepositoryImpl` (que está em `infra/`):

```typescript
// data/use-cases/sales-orders/load-sales-orders-use-case.ts
import { SalesOrderRepository } from '@/domain/repositories/sales-order-repository'
// NÃO importa SalesOrderRepositoryImpl
```

---

### 4.3 DDD — Domain-Driven Design

O projeto aplica conceitos fundamentais de DDD:

#### Entities (Entidades)

As classes de model são entidades com identidade (`id`) e encapsulamento de estado via getters privados:

```typescript
export class SalesOrderHeaderModel {
    constructor(private props: SalesOrderHeaderProps) {}

    public get id(): string { return this.props.id }
    public get status(): SalesOrderStatus { return this.props.status }
    // estado interno protegido — não há setters públicos
}
```

#### Factory Methods (Fábrica Estática)

Cada model possui métodos estáticos de construção que encapsulam a lógica de mapeamento e normalização de dados brutos da API:

```typescript
// Constrói a partir de um objeto válido
public static with(props: SalesOrderHeaderProps): SalesOrderHeaderModel

// Constrói a partir de dado bruto da API (com normalização)
public static from(raw: SalesOrderHeaderResponse): SalesOrderHeaderModel

// Constrói uma lista completa
public static fromList(raw: SalesOrderHeaderResponse[]): SalesOrderHeaderModel[]
```

Isso elimina a necessidade de classes `Mapper` separadas — a lógica de mapeamento vive junto com a entidade.

#### Repository Pattern

Cada agregado raiz possui uma interface de repositório no `domain/`:

```typescript
export interface SalesOrderRepository {
    findAll(): Promise<SalesOrderHeaderModel[]>
    findById(id: string): Promise<SalesOrderHeaderModel>
    clone(id: string): Promise<void>
}
```

A implementação concreta em `infra/` usa o `HttpClient` e os factory methods dos models para construir os objetos de domínio.

#### Value Objects (implícitos)

Tipos como `SalesOrderStatus` funcionam como Value Objects — são validados pelo tipo TypeScript, sem identidade própria:

```typescript
export type SalesOrderStatus = 'COMPLETED' | 'PENDING' | 'REJECTED'
```

---

### 4.4 Either Monad — Tratamento Funcional de Erros

O projeto usa `@sweet-monads/either` para representar operações que podem falhar sem lançar exceções para a camada de UI:

```
Infra                   Data                    Presentation
─────────────────────── ──────────────────────── ────────────────
FetchHttpClient         LoadSalesOrdersUseCase   useSalesOrders
  throws AbstractError    try/catch                 result.fold(
                          return left(error)          error => ...,
                          return right(data)          data  => ...
                                                   )
```

**Onde `Either` aparece:**
- **Somente nos use-cases** (construção de `left`/`right`)
- **Nos controllers** (repasse do `Either` aos hooks)
- **Nos hooks** (consumo via `.fold()`)

**Onde `Either` NÃO aparece:**
- Repositórios retornam dados puros ou lançam `AbstractError`
- `HttpClient` lança `AbstractError`, não retorna `Either`

---

### 4.5 Controller Pattern (MVVM-like)

O `SalesOrdersController` funciona como um ViewModel intermediário:

```
[Pages/Components]  → prop: controller
      ↓
[Hooks]             → chama controller.load(), controller.clone()
      ↓
[Controller]        → delega para use-cases, expõe handleResult()
      ↓
[Use Cases]         → executa lógica, retorna Either
```

O `BaseControllerImpl` fornece o método `handleResult()` que desempacota o `Either` em `{ data, error }`, evitando duplicação nos hooks:

```typescript
export abstract class BaseControllerImpl implements BaseController {
    handleResult<T>(result: Either<AbstractError, T>): BaseControllerState<T> {
        if (result.isLeft()) return { data: null, error: result.value.message }
        return { data: result.value, error: null }
    }
}
```

---

## 5. Convenções do Projeto

### 5.1 Nomenclatura de Arquivos e Pastas

| Artefato | Convenção | Exemplo |
|---|---|---|
| Pastas | `kebab-case` | `sales-orders/`, `use-cases/` |
| Componentes React | arquivo `kebab-case.tsx`, export `PascalCase` | `status-badge.tsx` → `StatusBadge` |
| Hooks | prefixo `use-` | `use-sales-orders.ts` |
| Implementações de use-case | sufixo `UseCase` | `LoadSalesOrdersUseCase` |
| Implementações de repositório | sufixo `Impl` | `SalesOrderRepositoryImpl` |
| Controllers | sufixo `Controller` | `SalesOrdersController` |
| Erros | sufixo `Error` | `BadRequestError`, `ServerError` |
| Factories de página | sufixo `Factory` | `SalesOrdersPageFactory` |

### 5.2 Organização de Imports

Ordem de import por seção (separadas por linha em branco):

1. Bibliotecas externas (`react`, `@mui/material`, `@sweet-monads/either`)
2. Aliases internos de camadas externas (`@/domain/...`, `@/infra/...`)
3. Imports relativos locais (`./components/...`, `../hooks/...`)

```typescript
import React from 'react'
import { Typography, Box } from '@mui/material'

import { SalesOrdersController } from '@/presentation/controllers/sales-orders/sales-orders-controller'
import { useSalesOrders } from '@/presentation/hooks/sales-orders/use-sales-orders'

import { SalesOrderTable } from './components/tables/sales-order-table'
```

### 5.3 Alias de Import

Todos os imports internos usam o alias `@/` (configurado no `tsconfig.json` e `vite.config.ts`):

```typescript
// ✅ Correto
import { SalesOrderRepository } from '@/domain/repositories/sales-order-repository'

// ❌ Evitar
import { SalesOrderRepository } from '../../../domain/repositories/sales-order-repository'
```

### 5.4 Regras de Estilo (ESLint + Prettier)

- Indentação: **4 espaços**
- Strings: **aspas simples**
- Ponto e vírgula: **proibido** (`semi: never`)
- Comprimento de linha: aviso acima de **180 caracteres**
- `any` explícito: **aviso** (`@typescript-eslint/no-explicit-any: warn`)
- TypeScript `strict`: **habilitado** (inclui `noUnusedLocals`, `noUnusedParameters`)

### 5.5 Componentes — Onde Cada Coisa Fica

| Tipo | Localização | Característica |
|---|---|---|
| Componente global | `presentation/components/` | Sem estado de domínio, 100% prop-driven |
| Componente de página | `pages/[domínio]/components/` | Específico de uma rota, pode ter estado local |
| Layout estrutural | `presentation/layouts/` | Estrutura visual da aplicação (AppShell) |
| TSX sem lógica | qualquer `.tsx` | Toda lógica vai para hooks ou controllers |

---

## 6. Fluxo de uma Feature

### Exemplo: "Listar Pedidos de Venda"

Este fluxo descreve como a funcionalidade percorre todas as camadas da Clean Architecture, do carregamento da rota até a exibição dos dados na tela.

```
1. Usuário acessa /sales-orders
        │
        ▼
2. routes.tsx → <SalesOrdersPageFactory />
        │
        ▼
3. SalesOrdersPageFactory.tsx
   ├── Instancia FetchHttpClient (uma vez, via useMemo)
   ├── Chama makeSalesOrdersController(httpClient)    [MAIN/factories]
   │   ├── makeLoadSalesOrders(httpClient)
   │   │   ├── new SalesOrderRepositoryImpl(httpClient)  [INFRA]
   │   │   └── new LoadSalesOrdersUseCase(repository)    [DATA]
   │   └── new SalesOrdersController(loadSalesOrders, ...)  [PRESENTATION]
   └── Renderiza <SalesOrdersPage controller={controller} />
        │
        ▼
4. SalesOrdersPage.tsx
   └── useSalesOrders(controller)    [HOOK - PRESENTATION]
        │
        ▼
5. useSalesOrders.ts
   ├── useEffect → controller.load()
        │
        ▼
6. SalesOrdersController.load()     [CONTROLLER - PRESENTATION]
   └── this.loadSalesOrders.execute()
        │
        ▼
7. LoadSalesOrdersUseCase.execute() [DATA]
   ├── await this.repository.findAll()
   │       │
   │       ▼
   │   SalesOrderRepositoryImpl.findAll()  [INFRA]
   │   ├── httpClient.request({ url: '/sales-order/SalesOrderHeaders?...' })
   │   │       │
   │   │       ▼
   │   │   FetchHttpClient.request()       [INFRA]
   │   │   ├── fetch(url, options)         [Fetch API nativa]
   │   │   ├── if (!ok) throw AbstractError
   │   │   └── return { statusCode, body }
   │   └── SalesOrderHeaderModel.fromList(response.body.value)  [DOMAIN]
   │
   ├── Sucesso: return right(salesOrders)
   └── Falha:   return left(error as AbstractError)
        │
        ▼
8. useSalesOrders.ts (continuação)
   └── result.fold(
           error => setState({ error }),         // isLeft
           data  => setState({ salesOrders })    // isRight
       )
        │
        ▼
9. SalesOrdersPage.tsx re-renderiza
   ├── isLoading → <Loader />
   ├── error     → <ErrorMessage error={error.message} />
   └── data      → <SalesOrderTable salesOrders={salesOrders} />
        │
        ▼
10. SalesOrderTable.tsx
    └── Exibe tabela com dados formatados por utils compartilhados:
        ├── formatCurrency(order.totalAmount)
        ├── formatDate(order.createdAt)
        └── formatStatusLabel(order.status) → <StatusBadge />
```

### Fluxo de Erro

Se a API retornar HTTP 403:

```
FetchHttpClient.mapError(403) → throw new ForbiddenError('...')
        ↓
LoadSalesOrdersUseCase.catch(error) → return left(error)
        ↓
useSalesOrders.fold(error => setState({ error }))
        ↓
SalesOrdersPage: if (error) return <ErrorMessage error={error.message} />
```

O erro nunca "estoura" como exceção não tratada — é encapsulado em `Either` e tratado explicitamente em cada camada.

---

## 7. Decisões Arquiteturais

### 7.1 Por que Clean Architecture?

**Decisão:** Separar o código em camadas com dependências unidirecionais.

**Justificativa inferida:** O projeto é implantado no SAP BTP e o backend é um serviço CAP. Ao isolar as interfaces de repositório no `domain/`, o frontend pode ser testado ou adaptado sem depender de uma API real. Se o backend mudar de REST para OData v4 ou GraphQL, apenas `infra/repositories` e `infra/http` precisam mudar — o `domain`, o `data` e a `presentation` permanecem intactos.

---

### 7.2 Por que Either Monad em vez de try/catch global?

**Decisão:** Usar `@sweet-monads/either` para representar operações falháveis.

**Justificativa inferida:** O padrão força tratamento explícito de erros. O tipo `Either<AbstractError, T>` aparece na assinatura da função, tornando obrigatório que o consumidor trate o caso de falha. Evita erros silenciosos e facilita o tratamento diferenciado por tipo de erro (401 vs 404 vs 500) sem encadear `catch` aninhados.

---

### 7.3 Por que Factory Functions em vez de um Container de DI?

**Decisão:** Usar funções factory puras em `main/factories/` ao invés de um framework como InversifyJS.

**Justificativa inferida:** As funções factory são simples, tipadas e sem "magia". O grafo de dependências é construído explicitamente no código TypeScript e verificado pelo compilador. Para uma aplicação deste porte, um container de DI adicionaria complexidade desnecessária.

---

### 7.4 Por que Models com Factory Methods em vez de Mappers separados?

**Decisão:** Os métodos `from()`, `with()` e `fromList()` vivem na própria classe de model.

**Justificativa inferida:** Reduz a proliferação de arquivos e mantém colocado o que muda junto. O tipo `SalesOrderHeaderResponse` (formato bruto da API) e a lógica de transformação para `SalesOrderHeaderModel` evoluem juntos — tê-los no mesmo arquivo evita inconsistências.

---

### 7.5 Por que Controllers de Apresentação?

**Decisão:** Criar uma camada de `Controllers` entre os use-cases e os hooks React.

**Justificativa inferida:** Evita que hooks conheçam diretamente os use-cases, mantendo uma separação adicional. O `BaseControllerImpl.handleResult()` centraliza o desempacotamento do `Either` em `{ data, error }`, evitando duplicação nos hooks. É um padrão inspirado no presenter do Clean Architecture original.

---

### 7.6 Por que Zustand para Estado Global?

**Decisão:** Zustand para o estado da store de tema, em vez de Context API ou Redux.

**Justificativa inferida:** O estado de tema é simples (poucos campos, operações básicas de leitura e escrita). O Zustand oferece API mínima sem boilerplate de actions/reducers, suficiente para este caso de uso.

---

### 7.7 Implantação como MTA no SAP BTP

**Decisão:** Empacotar a aplicação como Multi-Target Application com App Router, XSUAA e HTML5 App Repository.

**Justificativa:** O SAP BTP exige esta estrutura para integrar corretamente com autenticação corporativa XSUAA. O App Router gerencia o token OAuth2 e faz o proxy autenticado para o backend CAP, sem expor credenciais no frontend. O HTML5 App Repository serve os assets estáticos com CDN da plataforma.

---

*Documento gerado em 30/04/2026 com base na análise estática do código-fonte do repositório `sales-order-frontend`.*
