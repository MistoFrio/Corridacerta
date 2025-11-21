# 🏍️ Corrida Certa

Micro SaaS para motoboys e motoristas de aplicativo - seu copiloto financeiro e estratégico.

## 🚀 Como Visualizar suas Mudanças em Tempo Real

### Pré-requisitos
- Node.js instalado (versão 16 ou superior)
- NPM ou Yarn

### Passo 1: Instalar Dependências

```bash
npm install
```

ou

```bash
yarn install
```

### Passo 2: Iniciar o Projeto

```bash
npm start
```

ou

```bash
yarn start
```

### Passo 3: Visualizar no Dispositivo/Emulador

Quando você rodar `npm start`, aparecerá um QR Code no terminal. Você tem 3 opções:

#### Opção 1: No seu Celular (Mais Fácil para Iniciantes)
1. Instale o app **Expo Go** no seu celular:
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)
2. Abra o Expo Go
3. Escaneie o QR Code que aparece no terminal
4. O app abrirá no seu celular!

#### Opção 2: Emulador Android
1. Instale o Android Studio
2. Configure um emulador Android
3. Rode: `npm run android`

#### Opção 3: Emulador iOS (apenas Mac)
1. Instale o Xcode
2. Rode: `npm run ios`

#### Opção 4: Navegador Web
```bash
npm run web
```

## 🔥 Hot Reload - Visualização em Tempo Real

**A melhor parte:** O Expo tem **Hot Reload** ativado por padrão!

- ✏️ Faça uma mudança no código
- 💾 Salve o arquivo (Ctrl+S / Cmd+S)
- 👀 **O app atualiza automaticamente** no seu dispositivo/emulador!

### Dicas para Desenvolvimento:

1. **Mantenha o terminal aberto** - é lá que você vê os logs e erros
2. **Salve sempre** - qualquer mudança que você salvar aparece instantaneamente
3. **Shake no celular** - se algo der errado, balance o celular para abrir o menu de desenvolvedor
4. **Pressione 'r' no terminal** - recarrega o app manualmente se precisar

## 📁 Estrutura do Projeto

```
appmobile/
├── App.js              # Arquivo principal do app
├── package.json        # Dependências do projeto
├── app.json           # Configurações do Expo
├── assets/            # Imagens, ícones, etc.
└── src/              # Código fonte (criaremos conforme desenvolvemos)
    ├── screens/      # Telas do app
    ├── components/   # Componentes reutilizáveis
    ├── navigation/   # Navegação
    └── services/     # Integrações (API, WhatsApp, etc.)
```

## 🎯 Próximos Passos

Agora que o projeto está configurado, podemos começar a desenvolver:

1. ✅ Estrutura base criada
2. ⏭️ Tela de Login
3. ⏭️ Onboarding
4. ⏭️ Dashboard
5. ⏭️ Integração com WhatsApp (Z-API)
6. ⏭️ Integração com Stripe

## 💡 Dica para Aprendizado

Como você está aprendendo, recomendo:

1. **Comece simples** - vamos criar uma tela de cada vez
2. **Teste sempre** - após cada mudança, veja o resultado no celular
3. **Experimente** - mude cores, textos, layouts e veja o que acontece
4. **Pergunte** - se algo não funcionar, me avise!

---

**Pronto para começar?** Rode `npm install` e depois `npm start`! 🚀

