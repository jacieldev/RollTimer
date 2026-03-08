# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-03-07

### 🎉 Initial Release

First complete version of Roll Timer for BJJ.

### ✨ Features Added

#### Configuration
- Flexible round configuration with validations
- Adjustable preparation (0-60 seconds)
- Customizable round duration (mm:ss format)
- Adjustable rest between rounds (can be 0)
- Configurable number of rounds (1-99)
- Option for rest after last round

#### Training Timer
- Large readable visual timer
- Phase indicators with distinctive colors:
  - Orange for Preparation
  - Green for Round
  - Blue for Rest
- Animated progress ring
- Current round information (X of N)
- Next phase preview
- Pause/resume controls
- Stop button with confirmation
- Pulse animation on timer
- Visual flash when changing phase

#### Alerts
- Audio system with two sound types:
  - Beep
  - Bell
- Haptic vibration when changing phase
- Audible countdown in last 3 seconds (optional)
- Audio works in silent mode (iOS)

#### Preset System
- Save configurations with custom name
- Complete list of all saved presets
- Detailed view of each preset
- Use any preset with one tap
- Delete presets with confirmation
- Friendly empty state

#### Settings
- **Audio**:
  - Enable/disable audio
  - Select sound type (beep/bell)
- **Vibration**:
  - Enable/disable vibrations
- **Screen**:
  - Keep screen awake during training
  - Timer text size (normal/large)
- **Appearance**:
  - Light/dark theme
- **Advanced**:
  - Last 3 seconds countdown
- Automatic settings persistence

#### Navigation
- Bottom tabs for main navigation
- Stack navigation for timer flows
- Fluid navigation between screens
- Back prevention on completion screen

#### Storage
- Local preset persistence
- Automatic configuration saving
- Last used configuration recovery
- No internet connection required

#### UX/UI
- Minimalist and clean design
- High readability from distance
- Large touchable buttons (minimum 56px)
- Immediate visual feedback
- Confirmations for destructive actions
- Smooth and professional animations
- Full dark theme support
- Responsive for mobile and web

### 🛠️ Technical Aspects

#### Technologies
- React Native 0.83.2
- Expo SDK 55
- TypeScript 5.9.2
- React Navigation 7
- AsyncStorage for persistence
- Expo AV for audio
- Expo Haptics for vibrations
- Expo Keep Awake para mantener pantalla encendida

#### Arquitectura
- Context API para estado global
- Componentes reutilizables y modulares
- Type-safe con TypeScript completo
- Separación clara de responsabilidades
- Hooks personalizados

#### Plataformas Soportadas
- ✅ iOS 13+
- ✅ Android 5.0+
- ✅ Web (navegadores modernos)

### 📝 Documentación

- README.md completo con instrucciones de instalación
- APP.md con documentación técnica detallada  
- DESIGN.md con especificaciones de UI/UX
- Código completamente comentado
- Tipos TypeScript exhaustivos

### 🔒 Seguridad y Privacidad

- Sin recolección de datos
- Sin tracking
- Sin analytics
- Sin conexión a servidores externos
- Todos los datos almacenados localmente

### 🌍 Localización

- Interfaz completamente en español
- Textos claros y concisos
- Terminología específica de BJJ

### ♿ Accesibilidad

- Alto contraste (WCAG AA)
- Tamaños de toque accesibles (44×44px mínimo)
- Feedback táctil y visual
- Textos escalables
- Labels descriptivos

---

## Roadmap Futuro

### [1.1.0] - Planificado

#### Mejoras de UX
- [ ] Sonidos personalizados del usuario
- [ ] Más opciones de colores/temas
- [ ] Widget de inicio rápido

#### Características
- [ ] Historial de entrenamientos
- [ ] Estadísticas y métricas
- [ ] Compartir presets vía QR o link
- [ ] Importar/exportar presets

#### Integraciones
- [ ] Apple Health
- [ ] Google Fit
- [ ] Calendario

### [1.2.0] - Futuro

#### Características Avanzadas
- [ ] Entrenamientos programados
- [ ] Modo "Shark Tank" (rounds progresivos)
- [ ] Múltiples tipos de rounds en una sesión
- [ ] Notas por entrenamiento

#### Plataformas
- [ ] Apple Watch
- [ ] Wear OS
- [ ] Notificaciones push

---

## Notas de Versión

### Versión Actual: 1.0.0

Esta es la versión inicial estable de Roll Timer. Incluye todas las características esenciales para un temporizador de rounds de BJJ:

✅ Configuración flexible
✅ Timer visual y auditivo
✅ Sistema de presets
✅ Ajustes personalizables
✅ Soporte multi-plataforma

La aplicación está lista para uso en producción y ha sido probada en:
- iPhone (iOS 16+)
- iPad (iOS 16+)
- Dispositivos Android (Android 10+)
- Navegadores web (Chrome, Safari, Firefox)

### Recursos

- **Repositorio**: [GitHub/RollTimer]
- **Issues**: [GitHub Issues]
- **Documentación**: Ver README.md, APP.md, DESIGN.md
- **Licencia**: MIT

### Contribuciones

Las contribuciones son bienvenidas! Por favor lee la documentación antes de contribuir.

### Soporte

Para reportar bugs o solicitar features, abre un issue en GitHub.

---

**Desarrollado con ❤️ para la comunidad de BJJ 🥋**
