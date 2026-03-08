# Development Environment Setup

## ⚙️ System Requirements

### Node.js

**Required Version:** >= 20.19.4 (LTS recommended)

**Check current version:**
```bash
node --version
```

If you have an old version (< 20.x), you need to update.

---

## 📦 Node.js Installation

### Option 1: Use NVM (Recommended)

NVM (Node Version Manager) allows you to have multiple Node.js versions installed.

#### Install NVM (if you don't have it)

**macOS/Linux:**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

Or with wget:
```bash
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

#### Use NVM

```bash
# Install latest LTS version
nvm install --lts

# Use LTS version
nvm use --lts

# Verify version
node --version  # Should show v24.x.x or higher

# [OPTIONAL] Set as default version
nvm alias default lts/*
```

### Option 2: Direct Installation

Download and install from: https://nodejs.org/

Select the **LTS** (Long Term Support) version.

---

## 🚀 Project Installation

Once you have Node.js >= 20.19.4 installed:

```bash
# 1. Navigate to project directory
cd /Users/macbook/dev/RollTimer

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

---

## 📱 Run the App

### On Expo Go (Easiest)

1. Install **Expo Go** on your phone:
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Run `npm start` in your terminal

3. Scan the QR code that appears:
   - **iOS**: Use Camera app
   - **Android**: Use Expo Go app

### On Simulator/Emulator

```bash
# iOS (requires Xcode on Mac)
npm run ios

# Android (requires Android Studio)
npm run android

# Web (browser)
npm run web
```

---

## 🔧 Comandos Disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Iniciar en iOS
npm run ios

# Iniciar en Android
npm run android

# Iniciar en navegador web
npm run web

# Limpiar caché (si hay problemas)
npx expo start --clear
```

---

## 🐛 Solución de Problemas Comunes

### Error: "Node.js is outdated"

**Causa:** Estás usando Node.js < 20.19.4

**Solución:**
```bash
nvm install --lts
nvm use --lts
```

### Error: "Blob is not defined"

**Causa:** Versión de Node.js incompatible

**Solución:** Actualiza Node.js a >= 20.19.4

### Error: "Module not found"

**Causa:** Dependencias no instaladas

**Solución:**
```bash
rm -rf node_modules
npm install
```

### Error: "Port already in use"

**Causa:** Ya hay un servidor de Expo corriendo

**Solución:**
```bash
# Detener procesos de Metro Bundler
pkill -f "expo"
pkill -f "react-native"

# Luego reiniciar
npm start
```

### Error: "Package versions mismatch"

**Causa:** Versiones incompatibles de paquetes

**Solución:**
```bash
# Las versiones correctas ya están en package.json
npm install

# Si persiste:
npx expo install --fix
```

---

## 🔄 Actualizar Dependencias

Si necesitas actualizar todas las dependencias a sus últimas versiones compatibles:

```bash
# Método 1: Expo CLI
npx expo install --fix

# Método 2: Actualización manual
npm install expo@latest
npm install
```

---

## 📝 Versiones Específicas Usadas

```json
{
  "node": ">=20.19.4",
  "npm": ">=9.0.0",
  "expo": "~55.0.5",
  "react": "19.2.0",
  "react-native": "0.83.2"
}
```

---

## 🌐 Variables de Entorno

Esta app **no requiere** variables de entorno. Todo funciona out-of-the-box.

---

## 📦 Estructura de node_modules

Después de `npm install`, deberías tener aproximadamente:
- **Paquetes instalados:** ~584
- **Tamaño:** ~200-300 MB
- **Tiempo de instalación:** 30-60 segundos

---

## ✅ Verificar Instalación Correcta

Ejecuta estos comandos para verificar que todo está bien:

```bash
# 1. Verificar Node.js
node --version
# Debería mostrar: v24.x.x o superior

# 2. Verificar npm
npm --version
# Debería mostrar: v11.x.x o superior

# 3. Verificar Expo
npx expo --version
# Debería mostrar: 55.x.x

# 4. Verificar que el proyecto compila
npm start
# Debería iniciar sin errores críticos
```

Si todos estos comandos funcionan correctamente, ¡estás listo! 🎉

---

## 📱 Primera Ejecución

1. **Terminal:**
   ```bash
   npm start
   ```

2. **Espera** a que aparezca el código QR

3. **Escanea** el QR con tu teléfono

4. **Espera** a que la app se compile (primera vez puede tardar 30-60s)

5. **¡Disfruta!** La app se abrirá en tu teléfono

---

## 🚀 Tips para Desarrollo

### Recarga Rápida
- **Shake** el dispositivo para abrir el menú de desarrollo
- **iOS**: Cmd + D en simulador
- **Android**: Cmd + M en emulador
- **r** en terminal para recargar

### Modo Desarrollador
```bash
# Presiona estas teclas en la terminal de Expo:
r  - Recargar app
m  - Alternar menú
c  - Limpiar Metro bundler
d  - Abrir herramientas de desarrollo
i  - Abrir en iOS simulator
a  - Abrir en Android emulator
w  - Abrir en web browser
?  - Mostrar todos los comandos
```

### Hot Reload
La app se recarga automáticamente al guardar cambios en el código. No necesitas hacer nada. 🔥

---

## 🆘 Soporte

Si tienes problemas:

1. Lee esta guía completamente
2. Verifica las versiones de Node.js y npm
3. Limpia caché: `npx expo start --clear`
4. Reinstala: `rm -rf node_modules && npm install`
5. Consulta la documentación oficial de Expo: https://docs.expo.dev

---

**¡Ahora estás listo para desarrollar en Roll Timer! 🥋**
