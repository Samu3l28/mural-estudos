# Mural de Estudos para Android

App feito com Capacitor. O conteúdo vem do `index.html` da raiz; o `preparar.mjs` copia e adapta para o Android.

- **Atualizar o app depois de mudar o site:** `npm install` (só na primeira vez) e `npm run sincronizar`.
- **APK de teste:** em `android`, rode `gradlew assembleDebug`.
- **AAB para a Play Store:** rode `criar-chave.ps1`. Na primeira vez ele cria a chave de assinatura em `chaves-android`, na sua pasta de usuário, fora do Git. Guarde uma cópia.
- **Nova versão:** aumente `versionCode` e `versionName` em `android/app/build.gradle`.

O identificador do app é `app.muralestudos` e não pode mudar depois da primeira publicação.
