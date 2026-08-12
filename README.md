# MarketWay App - Supermercado Modelo (AppJam Expoagas 2026)

Aplicação Web PWA/React para navegação interna inteligente em supermercados, otimização de rotas por lista de compras e Retail Media.

## 🚀 Como publicar no GitHub Pages

Este projeto já está **100% configurado** para rodar no **GitHub Pages** sem precisar de nenhum servidor backend externo.

### Método 1: Publicação Automática (GitHub Actions) - *Recomendado*

1. Faça push do repositório para o seu GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/appjam-expoargas-2026.git
   git push -u origin main
   ```
2. No seu repositório no GitHub, acesse **Settings** > **Pages**.
3. Na seção **Build and deployment** > **Source**, selecione **GitHub Actions**.
4. Pronto! O workflow `.github/workflows/deploy.yml` será executado automaticamente a cada `git push` e publicará o site na URL:
   `https://SEU_USUARIO.github.io/appjam-expoargas-2026/`

---

### Método 2: Publicação Manual via Terminal (`gh-pages`)

1. No terminal, execute o comando de deploy:
   ```bash
   npm run deploy
   ```
2. O script irá compilar os arquivos estáticos (`dist`) e publicar automaticamente na branch `gh-pages` do seu repositório.
3. No GitHub, acesse **Settings** > **Pages** e certifique-se de que a fonte está configurada para a branch `gh-pages`.

---

## 🛠️ Comandos Locais

- **Desenvolvimento local**:
  ```bash
  npm run dev
  ```
- **Build estático para produção**:
  ```bash
  npm run build:static
  ```
- **Testar build localmente**:
  ```bash
  npx serve dist
  ```

---

## 🎯 Principais Funcionalidades

- 🗺️ **Mapa Interativo e Rota por Corredores**: Algoritmo de menor caminho ajustado ao layout do supermercado.
- 🚀 **Navegação Passo a Passo (Turn-by-Turn)**: Guia sequencial para coleta dos itens da lista.
- 💬 **Busca por Linguagem Natural**: Interpretação inteligente com suporte client-side sem dependência de servidor backend.
- 🏷️ **Retail Media & Ofertas**: Painel promocional integrado.
- 📊 **Analytics do Varejo**: Métricas de fluxo, congestionamento e buscas.
