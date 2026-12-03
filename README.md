# Controle de Acesso

Aplicativo mobile desenvolvido em React Native com Expo para a disciplina de Mobile Applications do MBA em Engenharia de Software da Faculdade Impacta (Opção 2 do trabalho prático).

O app possui três telas:

- **Acesso (login):** autenticação com login e senha.
- **Usuários (listagem):** lista os usuários cadastrados, com ações para sair e adicionar um novo usuário. Ao tocar em um usuário, abre a tela de edição.
- **Novo Usuário / Editar Usuário (cadastro e atualização):** formulário com nome, login, senha e confirmação de senha.

Os dados são salvos localmente no dispositivo com o [AsyncStorage](https://react-native-async-storage.github.io/async-storage/docs/usage).

## Tecnologias

- [Expo](https://expo.dev/) (SDK 58)
- React Native e TypeScript
- [React Navigation](https://reactnavigation.org/) (Native Stack)
- [@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/)
- [@expo/vector-icons](https://icons.expo.fyi/)

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (com npm)
- [Git](https://git-scm.com/)
- Para executar no celular: aplicativo **Expo Go** instalado ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)), compatível com o SDK 58
- Para executar em emulador: Android Studio (emulador Android) ou Xcode (simulador iOS, apenas macOS)

## Como inicializar o projeto

1. Clone o repositório:

   ```bash
   git clone https://github.com/mjarros/impacta-mba-mobile-applications-activity.git
   cd impacta-mba-mobile-applications-activity
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento do Expo:

   ```bash
   npm start
   ```

4. Abra o app:

   - **No celular:** leia o QR Code exibido no terminal com o app Expo Go (Android) ou com a câmera (iOS). O celular e o computador precisam estar na mesma rede.
   - **No emulador Android:** com o emulador aberto, pressione `a` no terminal (ou execute `npm run android`).
   - **No simulador iOS:** pressione `i` no terminal (ou execute `npm run ios`).

## Primeiro acesso

Na primeira execução, o app cria automaticamente um usuário padrão para permitir o login:

| Login   | Senha   |
| ------- | ------- |
| `admin` | `admin` |

Após entrar, é possível cadastrar novos usuários e editar os existentes.

## Estrutura do projeto

```
├── App.tsx                  # Configuração da navegação
├── index.ts                 # Ponto de entrada
└── src
    ├── components
    │   ├── MyButton         # Botão com ícone
    │   └── MyInput          # Campo de texto
    ├── models
    │   └── user.ts          # Modelo de usuário
    ├── pages
    │   ├── LoginPage.tsx    # Tela de login
    │   ├── UsersPage.tsx    # Tela de listagem
    │   └── UserPage.tsx     # Tela de cadastro e atualização
    ├── services
    │   └── user.repo.ts     # Acesso ao AsyncStorage
    └── theme.ts             # Cores do app
```

Márcio Jarros - Mobile Applications
