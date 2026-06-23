# Gerador de Senhas

Um aplicativo React Native simples construído com Expo para gerar e copiar senhas.

## Visão geral

O app possui uma tela principal com:

![Imagem do Aplicativo](../a.jpeg)

- um campo de senha que exibe o valor gerado
- botão para gerar uma nova senha
- botão para copiar a senha para a área de transferência

## Tecnologias

- Expo
- React Native
- TypeScript
- expo-clipboard
- expo-router

## Estrutura do projeto

`App.tsx` - entrada principal do app

- `src/screens/Home.tsx` - tela principal
- `src/components/Logo/Logo.tsx` - componente de logo e título
- `src/components/TextInput/TextInput.tsx` - componente do campo de senha
- `src/components/CopyBtn/CopyBtn.tsx` - componente com botões de gerar e copiar
- `src/services/password-service.ts` - serviço que gera a senha
- `src/theme/Colors.ts` - paleta de cores do aplicativo
- assets/Lock.png- imagem da logo
  ``

## Como usar

1. Clone o repositório.

2. Entre na pasta do projeto:
   ```bash
   cd nome-do-repositorio
   ```
3. Instale dependências:
   ```bash
   npm install
   ```
4. Inicie o app com Expo:
   ```bash
   npm run start
   ```
5. Execute em um emulador ou dispositivo físico via QR code.

## Scripts disponíveis

- `npm run start` - inicia o Expo Dev Tools
- `npm run android` - inicia no Android
- `npm run ios` - inicia no iOS
- `npm run web` - inicia no navegador

## Observações

- O app usa `expo-clipboard` para copiar a senha gerada.
- O campo de `TextInput` está configurado para exibir a senha gerada pelo componente `CopyBtn`.

## Licença

Projeto privado. Sinta-se à vontade para adaptar e explorar o código conforme necessário.
