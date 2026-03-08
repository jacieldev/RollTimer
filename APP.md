# Roll Timer - Technical Documentation

## 📋 Project Summary

Roll Timer is a React Native + Expo application designed for Brazilian Jiu-Jitsu (BJJ) training. It meets all specified requirements:

✅ Flexible round configuration  
✅ Timer with visual phase indicators  
✅ Audio and vibration alerts  
✅ Saved presets system  
✅ Customizable settings  
✅ Light/dark theme  
✅ Mobile and web support  

## 🏗️ Architecture

### Design Pattern
- **Context API**: For global state (Settings)
- **Component-Based**: Reusable components
- **Type-Safe**: Complete TypeScript
- **Persistent Storage**: AsyncStorage for local data

### Data Flow

```
App.tsx
  └─ SettingsProvider
      └─ Navigation
          ├─ MainTabs (Bottom Tabs)
          │   ├─ ConfigScreen
          │   ├─ PresetsScreen
          │   └─ SettingsScreen
          └─ Stack Navigator
              ├─ TimerScreen
              └─ CompletionScreen
```

## 📦 Main Components

### 1. Button.tsx
Custom button with variants:
- `primary`: Green, for main actions
- `secondary`: Gray, for secondary actions
- `tertiary`: Transparent with border, for tertiary actions
- `danger`: Red, for destructive actions

### 2. TimeInput.tsx
Specialized input for time in mm:ss format:
- Increment/decrement buttons (±1s, ±1m)
- Manual editing with validation
- Configurable min/max limits

### 3. NumberStepper.tsx
Stepper for integers:
- Large and touchable +/- buttons
- Configurable limits
- Customizable step

### 4. Switch.tsx
Switch with label and optional description:
- Integrated with iOS and Android
- Light/dark theme support

## 🖥️ Detailed Screens

### ConfigScreen

**Responsibilities:**
- Collect user configuration
- Validate inputs
- Save/load last configuration
- Create presets
- Start training

**Local State:**
```typescript
- config: TimerConfig
- showSavePresetModal: boolean
- presetName: string
```

**Validations:**
- `roundDuration > 0`
- `numberOfRounds >= 1`
- `preparation >= 0`
- `restDuration >= 0`

### TimerScreen

**Responsibilities:**
- Execute timer logic
- Manage phase transitions
- Play alerts (audio + vibration)
- Keep screen awake
- Pause/resume/stop controls

**Local State:**
```typescript
- phase: TimerPhase
- currentRound: number
- timeRemaining: number
- isRunning: boolean
- isPaused: boolean
```

**Transition Logic:**

```
PREPARATION (config.preparation seconds)
    ↓
ROUND 1 (config.roundDuration seconds)
    ↓
REST (config.restDuration seconds) [if currentRound < numberOfRounds]
    ↓
ROUND 2
    ↓
... repeat until round N
    ↓
[REST if restAfterLastRound = true]
    ↓
COMPLETED
```

**Effects:**
1. `useEffect` for intervals (countdown every 1s)
2. `useEffect` for phase change when `timeRemaining === 0`
3. `useEffect` for keep-awake
4. `useEffect` for pulse animations

### CompletionScreen

**Responsibilities:**
- Show training summary
- Calculate total duration
- Offer options: repeat or go back

**Total Duration Calculation:**
```typescript
total = preparation 
      + (roundDuration × numberOfRounds)
      + (restDuration × (numberOfRounds - 1))
      + (restAfterLastRound ? restDuration : 0)
```

### PresetsScreen

**Responsibilities:**
- List all saved presets
- Allow using any preset
- Delete presets
- Show empty state

**Features:**
- Auto refresh on enter (useFocusEffect)
- Confirmation before delete
- Detailed view of each preset

### SettingsScreen

**Responsibilities:**
- Modify global configuration
- Persist changes automatically
- Organize settings by categories

**Categories:**
1. **Audio**: ON/OFF, type (beep/bell)
2. **Vibration**: ON/OFF
3. **Screen**: Keep awake, timer size
4. **Appearance**: Light/dark theme
5. **Advanced**: Last 3s countdown

## 🔧 Utilities

### storage.ts

Persistence functions using AsyncStorage:

```typescript
- savePresets(presets: Preset[]): Promise<void>
- loadPresets(): Promise<Preset[]>
- saveSettings(settings: Settings): Promise<void>
- loadSettings(): Promise<Settings>
- saveLastConfig(config: TimerConfig): Promise<void>
- loadLastConfig(): Promise<TimerConfig | null>
```

**Storage Keys:**
```typescript
'@RollTimer:presets'
'@RollTimer:settings'
'@RollTimer:lastConfig'
```

### audio.ts

Audio and haptics system:

```typescript
- initializeAudio(): Promise<void>
  // Configures Audio.setAudioModeAsync for iOS silent mode

- playBeep(): Promise<void>
  // Plays short beep

- playBell(): Promise<void>
  // Plays bell-like sound

- vibrate(duration?: number): Promise<void>
  // Simple vibration

- vibratePattern(): Promise<void>
  // Vibration with pattern (success)
```

### helpers.ts

Helper functions:

```typescript
- formatTime(seconds: number): string
  // Converts 65 → "01:05"

- parseTime(timeString: string): number
  // Converts "01:05" → 65

- calculateTotalDuration(...): number
  // Calculates total training duration

- generateId(): string
  // Generates unique ID for presets
```

## 🎨 Color System

Defined in `constants/defaults.ts`:

```typescript
COLORS = {
  preparation: { light: '#FF9800', dark: '#FFA726' },
  round: { light: '#4CAF50', dark: '#66BB6A' },
  rest: { light: '#2196F3', dark: '#42A5F5' },
  completed: { light: '#9E9E9E', dark: '#757575' },
  background: { light: '#F5F5F5', dark: '#121212' },
  surface: { light: '#FFFFFF', dark: '#1E1E1E' },
  text: { light: '#000000', dark: '#FFFFFF' },
  textSecondary: { light: '#666666', dark: '#AAAAAA' },
  border: { light: '#E0E0E0', dark: '#333333' },
}
```

## 🔄 Context API

### SettingsContext

**Provider:**
```typescript
<SettingsProvider>
  {children}
</SettingsProvider>
```

**Hook:**
```typescript
const { settings, updateSettings, isLoading } = useSettings();
```

**Functionality:**
- Loads settings on start from AsyncStorage
- Updates settings and persists automatically
- Exposes current settings to entire app

## 🧪 Testing

### Main Use Cases

1. **Basic Flow**
   - Open app → Configure → Start → Complete

2. **Save Preset**
   - Configure → Save preset → Go to Presets → Use preset

3. **Pause and Resume**
   - Start timer → Pause → Resume → Complete

4. **Early Termination**
   - Start timer → Stop (with confirmation) → Go back

5. **Change Settings**
   - Go to Settings → Change theme → Change audio → Go back

### Implemented Validations

✅ Round duration > 0  
✅ Number of rounds ≥ 1  
✅ Confirmation before stopping timer  
✅ Confirmation before deleting preset  
✅ Confirmation before resetting config  

## 📱 Multi-Platform Support

### iOS
- ✅ Keep Awake
- ✅ Haptics
- ✅ Audio in silent mode
- ✅ SafeAreaView

### Android
- ✅ Keep Awake
- ✅ Haptics
- ✅ Audio
- ✅ Material design

### Web
- ✅ Navigation
- ✅ Audio (with browser limitations)
- ⚠️ Haptics not supported
- ⚠️ Keep Awake limited

## ⚡ Optimizations

### Performance
- `useFocusEffect` to load data only when screen is visible
- Animations with `useNativeDriver` when possible
- Cleanup of timers and audio in `useEffect` cleanup

### UX
- Large and touchable buttons (min 56px)
- Immediate visual feedback
- Confirmations for destructive actions
- Loading and empty states

## 🚀 Future Improvements

- [ ] Training history
- [ ] Statistics and charts
- [ ] Share presets
- [ ] Custom sounds
- [ ] Apple Health / Google Fit integration
- [ ] Home screen widget
- [ ] Apple Watch / Wear OS support
- [ ] Scheduled trainings
- [ ] "Shark Tank" mode (progressive rounds)

## 📊 Project Status

**Version:** 1.0.0  
**Status:** ✅ Complete  
**Platforms:** iOS, Android, Web  
**Language:** English  

## 🐛 Known Bugs

None in this version. 🎉

## 🔐 Security and Privacy

- All data stored locally (AsyncStorage)
- No data collection
- No tracking
- No internet connection required

## 📄 License

MIT License - Free to use for the community
