# Como ganhar dinheiro com o Mural de Estudos

Resumo honesto: um app de estudos gratuito na web raramente vende como "programa". O que costuma funcionar é **deixar o app de graça** e ganhar com **apoio voluntário** e com **conteúdo pronto** (quadros de estudo montados). O ganho no começo tende a ser pequeno e depende de divulgação.

## Recomendação (em ordem)

### 1. itch.io com "pague quanto quiser" (comece por aqui)
- Hospeda a versão web (joga/usa direto no navegador) **e** o `.exe` para download, na mesma página.
- Modelo: preço mínimo R$ 0 com valor sugerido (ex.: US$ 2). Quem quiser, paga.
- Recebe por PayPal ou Stripe. Você escolhe quanto o itch.io fica (padrão 10%, pode ser 0%).
- Grátis para criar conta. A página fica pronta em uns 20 minutos.

### 2. Botão "Apoiar ☕" no próprio app
- O app já tem um botão **Apoiar** escondido. Ele aparece quando você colocar um link na linha `const SUPPORT_URL = "";` do `index.html`.
- Opções de link: **Livepix** (Pix, bom para público brasileiro), **Ko-fi** ou **Apoia.se** (apoio mensal).
- Funciona no site da Vercel, no app instalado e no `.exe`.

### 3. Vender "pacotes de estudo" prontos
- O app já importa backups `.json`. Dá para montar quadros completos (ex.: "300 perguntas da prova teórica do Detran", depois "SQL do zero") e vender o arquivo.
- Onde vender: **Hotmart** ou **Kiwify** (Brasil, Pix e cartão) ou **Gumroad** (internacional).
- Esse é o caminho com mais chance de dar dinheiro de verdade, porque o comprador paga pelo conteúdo, não pelo programa.
- Atenção: o conteúdo tem que ser seu (escrito por você a partir do CTB e manuais oficiais), não copiado de apostilas pagas.

### 4. Microsoft Store (opcional, depois)
- Dá para empacotar o PWA pelo site **PWABuilder** (pwabuilder.com) e enviar à loja. A Microsoft assina o app, então some o aviso do SmartScreen.
- Conta de desenvolvedor individual: confira o valor atual em partner.microsoft.com (a Microsoft deixou o cadastro individual gratuito em 2025).

### O que eu não recomendo agora
- **AdSense no site**: precisa de domínio próprio, conteúdo e tráfego para ser aprovado, paga pouco por visita e anúncio atrapalha quem está estudando.
- **Google Play**: taxa de US$ 25 e, em contas pessoais novas, exige teste fechado com 12 pessoas por 14 dias antes de publicar.

## O que só você pode fazer
1. Criar as contas (itch.io, Livepix/Ko-fi, Hotmart/Kiwify) com seus dados.
2. Cadastrar PayPal/Stripe/dados bancários e informações fiscais.
3. Colocar o link de apoio em `SUPPORT_URL` e publicar de novo na Vercel.
4. Criar a página no itch.io e enviar os arquivos (passo a passo abaixo).
5. Divulgar: grupos de estudo para CNH, TikTok/Reels mostrando o app, r/brdev, LinkedIn.

## Passo a passo no itch.io
1. Crie a conta em itch.io e vá em **Dashboard → Create new project**.
2. **Kind of project**: HTML. **Classification**: Tools.
3. **Pricing**: "No payment" não; escolha **"$0 or donate"** e sugira US$ 2.
4. **Uploads**:
   - Um `.zip` com `index.html`, `manifest.webmanifest`, `sw.js` e a pasta `icons/` → marque **"This file will be played in the browser"**. Tamanho da janela: 1280 × 800, com botão de tela cheia.
   - O `Mural-de-Estudos-1.0.0-portatil.exe` → marque **Windows**.
5. Cole os textos da seção "Textos da loja" abaixo, envie 3 ou 4 capturas de tela e uma capa (630 × 500).
6. Salve como **Draft**, confira a página e depois mude para **Public**.

Observação: cada lugar (Vercel, itch.io, `.exe`) guarda os post-its separado. Para levar de um para outro, use **Exportar backup** e **Importar backup** no menu de projetos.

## Textos da loja

**Título:** Mural de Estudos

**Frase curta (até 100 caracteres):**
Quadro de post-its para estudar: notas, listas e cartões de pergunta e resposta.

**Descrição:**

> Estude do jeito que você pensa: espalhando post-its num quadro.
>
> O Mural de Estudos é um quadro infinito onde você cria um projeto para cada matéria (CNH, SQL, concurso, faculdade) e organiza tudo em post-its coloridos.
>
> **Três tipos de post-it**
> - **Nota**: texto com negrito e listas, para resumos.
> - **Lista**: checklist do que falta estudar.
> - **Pergunta**: cartão de frente e verso. Vire, responda e marque se acertou ou errou para saber o que revisar.
>
> **Para organizar**
> - Etiquetas (#placas, #legislação) e busca no quadro inteiro.
> - Cores, zoom e o botão "Organizar" que arruma tudo em colunas.
> - Vários projetos, cada um com seu quadro.
>
> **Seu, sem conta e sem internet**
> - Não precisa de cadastro. Tudo fica salvo no seu computador.
> - Funciona offline e pode ser instalado como app (Windows, Android, iPhone, Mac).
> - Exporte e importe backups quando quiser.
>
> Vem com um quadro de exemplo da prova teórica da CNH para você começar.
>
> O app é gratuito. Se ele te ajudar, considere pagar quanto achar justo: isso mantém o projeto vivo.

**Tags:** estudos, flashcards, post-it, produtividade, cnh, anotações, education, study

**Capturas sugeridas:** quadro da CNH de exemplo; cartão de pergunta virado mostrando a resposta; busca por etiqueta; modo escuro.
