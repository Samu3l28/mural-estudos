# Mural de Estudos como app

## 1. App instalável pelo site (PWA)
O site agora tem `manifest.webmanifest`, ícones e um `sw.js` que guarda o app para abrir **sem internet**.
- No Chrome/Edge do computador: aparece o botão **Instalar app** na barra do Mural (ou o ícone de instalar na barra de endereço).
- No Android: menu ⋮ → **Instalar app**. No iPhone: Compartilhar → **Adicionar à Tela de Início**.
- Ao mudar o `index.html`, aumente `VERSION` no `sw.js` (ex.: `mural-v2`) para todos receberem a versão nova.

## 2. Programa para Windows (.exe)
Feito com Electron. Os post-its ficam salvos no próprio computador.

Rodar no seu PC (precisa do Node.js instalado):
```
npm install
npm start
```

Gerar os executáveis em `dist/`:
```
npm run dist:win
```
Gera `Mural-de-Estudos-1.0.0-instalador.exe` (instala com atalho) e `Mural-de-Estudos-1.0.0-portatil.exe` (abre direto, sem instalar).

Também dá para gerar pelo GitHub: aba **Actions → Build Windows → Run workflow**, ou criando uma tag `v1.0.0`. Os `.exe` aparecem para download no fim da execução.

**Aviso do Windows:** o `.exe` não é assinado digitalmente, então o Windows mostra "O Windows protegeu o computador". Clique em **Mais informações → Executar assim mesmo**. Para sumir com o aviso, publique pela Microsoft Store (ver `MONETIZAR.md`).

## Vercel
O `.vercelignore` impede que os arquivos do Electron subam para o site. O deploy continua igual: `vercel --prod` na pasta.

## Idiomas
O app abre sozinho no idioma do aparelho (do Windows, do celular ou do navegador): português, inglês, espanhol, francês, alemão, italiano, árabe (da direita para a esquerda), russo, turco, hindi, chinês e japonês. Qualquer outro idioma abre em inglês.
- O botão com o globo 🌐 na barra de cima troca o idioma na hora, e a escolha fica salva.
- Os textos ficam no bloco `MURAL_LANGS` no começo do script do `index.html`. Para adicionar um idioma, copie o bloco `en`, troque o código (ex.: `nl`) e traduza.
- As anotações do usuário não são traduzidas, só os botões e mensagens do app.
