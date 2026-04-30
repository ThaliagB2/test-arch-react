# sales-order-frontend

Frontend do módulo de Pedidos de Venda — React + SAP BTP.

## Estrutura

```
sales-order-frontend/
  sales-order-app/     # Aplicação React (Vite + TypeScript)
  app-router/          # SAP Approuter (serve a UI, gerencia autenticação)
  html5deployer/       # Publica o build no HTML5 Application Repository
  mta.yaml             # Descritor MTA
  xs-security.json     # Configuração de segurança XSUAA
  .react-mcp.json      # Manifesto do projeto (react-mcp)
```

## Pré-requisitos

- Node.js `^20 || ^22`
- Yarn
- CF CLI + MBT (para deploy)

## Desenvolvimento local

```bash
# Instalar dependências
yarn install

# Iniciar o app em modo dev (dentro de sales-order-app/)
cd sales-order-app
yarn dev
```

O backend CAP deve estar rodando em `http://localhost:4004`. O Vite faz proxy de `/sales-order/*` automaticamente.

## Deploy

```bash
yarn bd        # clean + build + deploy
yarn build     # apenas mbt build
yarn deploy    # apenas cf deploy
yarn undeploy  # remover do Cloud Foundry
```
