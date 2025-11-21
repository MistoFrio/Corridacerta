# 🚀 Guia Rápido - Como Começar

## Passo a Passo para Ver suas Mudanças

### 1️⃣ Instalar as Dependências (só precisa fazer uma vez)

Abra o terminal nesta pasta e digite:

```bash
npm install
```

Isso vai instalar todas as bibliotecas necessárias (pode demorar alguns minutos na primeira vez).

### 2️⃣ Iniciar o Projeto

Depois que instalar, digite:

```bash
npm start
```

Você verá algo assim no terminal:

```
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web

› Press r │ reload app
› Press m │ toggle menu
```

### 3️⃣ Ver no Celular (Recomendado para Iniciantes)

1. **Instale o Expo Go** no seu celular:
   - Android: [Baixar na Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iPhone: [Baixar na App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Abra o Expo Go** no celular

3. **Escaneie o QR Code** que aparece no terminal

4. **Pronto!** O app vai abrir no seu celular 🎉

### 4️⃣ Testar o Hot Reload (Visualização em Tempo Real)

Agora vem a parte mágica:

1. Abra o arquivo `App.js` no editor
2. Mude alguma coisa, por exemplo:
   - Mude o texto "Corrida Certa" para "Meu App Teste"
   - Mude a cor de alguma coisa
3. **Salve o arquivo** (Ctrl+S)
4. **Olhe no celular** - a mudança aparece automaticamente! ✨

## 🎯 Teste Rápido

Tente mudar isso no `App.js`:

**Antes:**
```javascript
<Text style={styles.title}>🏍️ Corrida Certa</Text>
```

**Depois:**
```javascript
<Text style={styles.title}>🚀 Meu Primeiro App!</Text>
```

Salve e veja a mágica acontecer! 🪄

## ❓ Problemas Comuns

### "npm não é reconhecido"
- Instale o Node.js: https://nodejs.org/
- Reinicie o terminal depois de instalar

### "Expo Go não conecta"
- Certifique-se que o celular e o computador estão na mesma rede WiFi
- Tente fechar e abrir o Expo Go novamente

### "Erro ao instalar"
- Tente: `npm install --legacy-peer-deps`
- Ou use: `yarn install` (se tiver yarn instalado)

## 💡 Dicas

- **Mantenha o terminal aberto** enquanto desenvolve
- **Salve sempre** - o hot reload só funciona quando você salva
- **Balance o celular** - abre o menu de desenvolvedor se precisar
- **Pressione 'r' no terminal** - recarrega o app manualmente

---

**Pronto para começar?** Execute `npm install` e depois `npm start`! 🚀

