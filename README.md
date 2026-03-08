# Roll Timer - BJJ Timer App

A mobile and web "Round Timer" application designed specifically for Brazilian Jiu-Jitsu (BJJ) training. The app is flexible, minimalist, and easy to use.

## 🥋 Main Features

### Flexible Configuration
- **Preparation time**: Configurable before start (0-60s)
- **Round duration**: Customizable in mm:ss format
- **Rest time**: Adjustable between rounds (can be 00:00)
- **Number of rounds**: From 1 to 99 rounds
- **Rest after last round**: Optional (OFF by default)

### Training Timer
- Large screen readable from distance
- Visual phase indicators:
  - **Preparation**: Orange/Yellow
  - **Round**: Green
  - **Rest**: Blue
- Animated progress ring
- Current round counter (X of N)
- Next phase preview
- Pause/Resume and Stop controls

### Alerts and Notifications
- **Sound**: Beep or bell when changing phase
- **Vibration**: Haptic notification when changing phase
- **Countdown**: Beep in the last 3 seconds (configurable)
- **Visual flash**: Screen flash when changing phase

### Preset Management
- Save favorite configurations with name
- Preset list with detailed view
- Use any preset with one tap
- Delete presets you don't need

### Customizable Settings
- 🔊 **Audio**: ON/OFF + type (beep/bell)
- 📳 **Vibration**: ON/OFF
- 💡 **Keep screen awake**: ON/OFF during training
- 🎨 **Theme**: Light/Dark
- 📏 **Timer size**: Normal/Large
- ⏰ **Countdown**: ON/OFF for last 3 seconds

## 📱 Screen Structure

### 1. Configuration Screen (Main)
- Adjust all training parameters
- Buttons: Start, Save preset, Reset
- Automatic validations

### 2. Timer Screen (In Training)
- Current phase highly visible
- Large readable timer
- Circular progress indicator
- Current round of total
- Next phase
- Controls: Pause/Resume, Stop

### 3. Completion Screen
- Completed message with success icon
- Complete training summary
- Calculated total duration
- Buttons: Repeat, Back to config

### 4. Presets Screen
- List of saved configurations
- Detailed view of each preset
- Actions: Use, Delete
- Friendly empty state when no presets

### 5. Settings Screen
- All app configurations
- Organized by categories
- Changes saved automatically

## 🛠️ Technologies Used

- **React Native**: Main framework
- **Expo**: Development and build platform
- **TypeScript**: Static typing
- **React Navigation**: Navigation (Stack + Bottom Tabs)
- **AsyncStorage**: Local storage
- **Expo AV**: Audio system
- **Expo Haptics**: Vibrations
- **Expo Keep Awake**: Keep screen awake

## 🚀 Installation and Execution

### Prerequisites
- Node.js >= 20.19.4 (recommended using nvm)
- npm or yarn
- Expo Go app (for mobile testing)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd RollTimer

# Usar Node.js 24+ (si tienes nvm)
nvm use 24

# Instalar dependencias
npm install
```

### Ejecutar en Desarrollo

```bash
# Iniciar el servidor de Expo
npm start

# Opciones adicionales:
npm run ios      # Abrir en simulador iOS
npm run android  # Abrir en emulador Android
npm run web      # Abrir en navegador web
```

### Probar en tu Dispositivo

1. Instala **Expo Go** desde:
   - [App Store](https://apps.apple.com/app/expo-go/id982107779) (iOS)
   - [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent) (Android)

2. Escanea el código QR que aparece en tu terminal con:
   - La cámara del iPhone (iOS)
   - La app Expo Go (Android)

3. La app se cargará automáticamente en tu dispositivo

## 📂 Estructura del Proyecto

```
RollTimer/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Button.tsx
│   │   ├── TimeInput.tsx
│   │   ├── NumberStepper.tsx
│   │   └── Switch.tsx
│   ├── constants/           # Constantes y valores por defecto
│   │   └── defaults.ts
│   ├── contexts/            # Contextos de React
│   │   └── SettingsContext.tsx
│   ├── navigation/          # Configuración de navegación
│   │   └── index.tsx
│   ├── screens/             # Pantallas de la app
│   │   ├── ConfigScreen.tsx
│   │   ├── TimerScreen.tsx
│   │   ├── CompletionScreen.tsx
│   │   ├── PresetsScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── types/               # Tipos de TypeScript
│   │   └── index.ts
│   └── utils/               # Utilidades
│       ├── audio.ts
│       ├── helpers.ts
│       └── storage.ts
├── App.tsx                  # Componente principal
├── index.ts                 # Punto de entrada
├── package.json
└── tsconfig.json
```

## 🎯 Flujo de Uso

1. **Configurar**: Ajusta tiempo de preparación, duración de round, descanso, y número de rounds
2. **Iniciar**: Presiona "Iniciar" para comenzar el entrenamiento
3. **Entrenar**: Sigue las indicaciones visuales y auditivas durante cada fase
4. **Pausar**: Si es necesario, pausa y reanuda el timer
5. **Completar**: Al finalizar, revisa el resumen y decide si repetir o configurar nuevo entrenamiento

## 🎨 Temas de Color

### Tema Oscuro (Predeterminado)
- Preparación: Naranja (#FFA726)
- Round: Verde (#66BB6A)
- Descanso: Azul (#42A5F5)
- Fondo: Gris oscuro (#121212)

### Tema Claro
- Preparación: Naranja (#FF9800)
- Round: Verde (#4CAF50)
- Descanso: Azul (#2196F3)
- Fondo: Gris claro (#F5F5F5)

## ⌨️ Atajos y Comandos

En la pantalla principal de Expo, presiona:
- `i` - Abrir en simulador iOS
- `a` - Abrir en emulador Android
- `w` - Abrir en navegador web
- `r` - Recargar la app
- `m` - Alternar menú
- `?` - Mostrar todos los comandos

## 🔧 Desarrollo

### Valores por Defecto

```typescript
{
  preparation: 10,           // 10 segundos
  roundDuration: 300,        // 5 minutos
  restDuration: 60,          // 1 minuto
  numberOfRounds: 6,
  restAfterLastRound: false
}
```

### Ajustes por Defecto

```typescript
{
  audioEnabled: true,
  audioType: 'beep',
  vibrationEnabled: true,
  keepScreenOn: true,
  theme: 'dark',
  timerTextSize: 'normal',
  countdownLastSeconds: true
}
```

## 📱 Compatibilidad

- ✅ iOS 13+
- ✅ Android 5.0+
- ✅ Web (navegadores modernos)

## 🐛 Solución de Problemas

### El audio no funciona
- Verifica que el audio esté habilitado en Ajustes
- En iOS, verifica que el modo silencioso esté desactivado
- En web, algunos navegadores requieren interacción del usuario antes de reproducir audio

### La vibración no funciona
- Verifica que la vibración esté habilitada en Ajustes
- En web, la vibración puede no estar soportada

### La pantalla se apaga durante el entrenamiento
- Activa "Mantener pantalla encendida" en Ajustes
- Esta función puede no estar disponible en todos los dispositivos

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado para la comunidad de BJJ 🥋

## 🙏 Contribuciones

Las contribuciones son bienvenidas! Si encuentras un bug o tienes una sugerencia, por favor abre un issue o un pull request.

---

**¡Feliz entrenamiento! 🥋💪**
