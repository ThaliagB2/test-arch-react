# sales-order-frontend — AI Agent Guide

## Arquitetura

Projeto **React + SAP BTP** deployado como Multi-Target Application (MTA). A UI é uma SPA React servida via HTML5 Application Repository e acessada através do App Router com autenticação XSUAA.

### Estrutura MTA

```
sales-order-frontend/
  sales-order-app/     # Aplicação React (Vite + TypeScript)
  app-router/          # SAP Approuter
  html5deployer/       # Deploy no HTML5 App Repository
  mta.yaml             # Descritor MTA
  xs-security.json     # Configuração XSUAA
  .react-mcp.json      # Manifesto react-mcp
```

### App (`sales-order-app/src/`)

Segue **Clean Architecture** com as seguintes camadas:

```
src/
  domain/          # Models (entidades + mapeamento), interfaces de repositório, contratos de use-case, erros
  data/            # Implementações de use-cases (*UseCase), protocolo HttpClient
  infra/           # FetchHttpClient, implementações de repositório, theme MUI, i18n
  presentation/    # Componentes globais, layouts, páginas (c/ subpastas), controllers, hooks
  main/            # App, routes, factories (DI)
  shared/          # Utils de formatação, constantes, tipos genéricos
```

## Padrões de código

### Nomenclatura de arquivos e pastas

- **Pastas**: `kebab-case` → `sales-orders/`, `use-cases/`
- **Componentes React**: arquivo `kebab-case.tsx`, export `PascalCase`
- **Hooks**: prefixo `use-` → `use-sales-orders.ts`
- **Sufixos**: `*UseCase` (implementações data), `*Controller`, `*Repository`, `*Impl`, `*Error`

### Camadas — o que vai onde

| Camada | Contém | NÃO contém |
|---|---|---|
| `domain/` | Types, interfaces, erros puros, models (c/ mapeamento estático) | Imports de React, MUI, fetch, Either |
| `data/` | `*UseCase` (wrap Either c/ try/catch), `HttpClient` interface | Imports de React |
| `infra/` | `FetchHttpClient` (throws AbstractError), `*RepositoryImpl` (retorna dado puro) | Regras de negócio, Either |
| `presentation/` | Componentes, hooks, controllers | Chamadas HTTP diretas |
| `main/` | Factories (DI), App, routes | Lógica de negócio |

### Either monad — somente em use-cases e controllers

`@sweet-monads/either` é importado **diretamente** — não reexportar.

```typescript
import { Either, left, right } from '@sweet-monads/either'
```

- **`HttpClient`** e **repositórios** retornam dados puros ou lançam `AbstractError`
- **Use-cases** fazem `try/catch` e retornam `Either<AbstractError, T>`
- **Controllers** e **hooks** consomem o `Either` do use-case

```typescript
// use-case — único lugar onde Either é construído
async execute(): Promise<Either<AbstractError, SalesOrderHeader[]>> {
    try {
        return right(await this.repository.findAll())
    } catch (e) {
        return left(e as AbstractError)
    }
}
```

### Models (`domain/models/`)

Cada model é um **tipo + namespace** com métodos estáticos de mapeamento:

```typescript
// Substitui entities/ + mappers/ — ficam juntos no mesmo arquivo
export type SalesOrderHeader = { ... }

export const SalesOrderHeader = {
    from(raw: RawSalesOrderHeader): SalesOrderHeader { ... },
    fromList(raw: RawSalesOrderHeader[]): SalesOrderHeader[] { ... },
}
```

### Componentes

- **Globais** (`presentation/components/`): prop-driven, sem estado próprio de domínio
- **De página** (`pages/[domain]/components/`): exclusivos da página ou wrappers dos globais com estado injetado
- **TSX sem lógica**: toda lógica vai para hooks (`use-*.ts`) ou controllers

### Alias de imports

Usar `@/` para imports internos:

```typescript
import { SalesOrderHeader } from '@/domain/models/sales-order-header'
```

## Stack

- **React** 19 + TypeScript
- **Build**: Vite
- **UI**: MUI (Material UI) 7
- **Estado**: Zustand
- **Roteamento**: react-router-dom
- **i18n**: i18next + react-i18next
- **Error handling**: @sweet-monads/either
- **Linting**: ESLint (flat config) + Prettier

## Deploy BTP

```bash
yarn bd          # clean + build + deploy
yarn build       # mbt build
yarn deploy      # cf deploy
yarn undeploy    # remover do CF
yarn clean:cache # limpar cache yarn
```
