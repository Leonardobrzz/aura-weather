# ☀️ Aura Weather - App de Clima

Um aplicativo moderno de previsão do tempo desenvolvido com React, TypeScript, Vite e Tailwind CSS.

## ✨ Funcionalidades

- 🌡️ Temperatura atual e sensação térmica
- 🔍 Busca de cidades em tempo real
- 📊 Previsão horária (próximas 24 horas)
- 📅 Previsão de 5 dias
- 💨 Informações detalhadas: velocidade do vento, umidade, pressão, visibilidade
- 🎨 Interface moderna com animações suaves
- 🌈 Gradientes dinâmicos baseados nas condições climáticas

## 🚀 Como Configurar

### Pré-requisitos

- Node.js & npm instalado - [instalar com nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Obter sua API Key (Gratuita)

1. Acesse [OpenWeatherMap](https://openweathermap.org/api)
2. Clique em "Sign Up" e crie uma conta gratuita
3. Após fazer login, vá para "API keys" no seu perfil
4. Copie sua API key

### Instalação

```sh
# Step 1: Clone o repositório
git clone <YOUR_GIT_URL>

# Step 2: Navegue até o diretório do projeto
cd aura-weather-main

# Step 3: Instale as dependências
npm i

# Step 4: Configure sua API key
# Copie o arquivo .env.example para .env.local
cp .env.example .env.local

# Step 5: Edite o arquivo .env.local e adicione sua API key
# VITE_OPENWEATHER_API_KEY=sua_chave_api_aqui

# Step 6: Inicie o servidor de desenvolvimento
npm run dev
```

## 🔧 Comandos Disponíveis

```sh
npm run dev          # Inicia o servidor de desenvolvimento
npm run build        # Cria a versão de produção
npm run preview      # Visualiza a build de produção
npm run lint         # Executa o linter
npm run test         # Executa os testes
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   └── weather/          # Componentes relacionados ao clima
├── hooks/
│   └── useWeather.ts     # Hook customizado para API do clima
├── pages/
│   └── Index.tsx         # Página principal
└── lib/
    └── utils.ts          # Funções utilitárias
```

## 🌐 API Utilizada

Este projeto utiliza a [OpenWeatherMap API](https://openweathermap.org/api):
- Versão gratuita: até 1.000 chamadas/dia
- Dados em português (pt_br)
- Inclui clima atual e previsão de 5 dias

## 🎨 Tecnologias

- ⚛️ React 18
- 📘 TypeScript
- ⚡ Vite
- 🎨 Tailwind CSS
- 🎭 Framer Motion (animações)
- 🧩 Radix UI (componentes)
- 🔄 TanStack Query (gerenciamento de estado)

## 📝 Notas

- A chave API incluída no projeto é uma chave de exemplo. Para uso em produção, obtenha sua própria chave.
- O arquivo `.env.local` não é versionado (está no .gitignore) para proteger suas credenciais.
- Dados fornecidos por OpenWeatherMap

## 📄 Licença

Este projeto é de código aberto e está disponível para uso pessoal e comercial.

