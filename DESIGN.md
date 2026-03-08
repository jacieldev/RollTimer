# Roll Timer - UI/UX Design Specifications

## 🎨 Design Principles

1. **Readability from Distance**: Large texts, high contrast
2. **Minimalism**: Only essential elements
3. **Large Buttons**: Minimum 56px height for easy touch
4. **Immediate Feedback**: Visual and tactile response to every action
5. **Consistency**: Uniform colors and patterns

## 📱 Screen 1: Configure Rounds

### Layout
```
┌─────────────────────────────────────┐
│  ← Configure                     ⋮  │
├─────────────────────────────────────┤
│                                     │
│  Configure rounds                   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Preparation (seconds)       │   │
│  │ [-1m] [-1s] [10] [+1s] [+1m]│   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Round duration (mm:ss)      │   │
│  │ [-1m] [-1s] [05:00] [+1s][+1m]│  │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Rest (mm:ss)                │   │
│  │ [-1m] [-1s] [01:00] [+1s][+1m]│  │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Number of rounds            │   │
│  │    [−]       6        [+]   │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Rest after last round       │   │
│  │                       [OFF] │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │           START            │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │       Save preset          │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          Reset             │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
│ ⚙️ Configure  📋 Presets  🔧 Settings│
└─────────────────────────────────────┘
```

### Colors
- **Start Button**: Green (#4CAF50)
- **Save preset Button**: Secondary gray
- **Reset Button**: Transparent border
- **Background**: According to theme (light/dark)

### Interactions
1. Tap on TimeInput → Edit mode with keyboard
2. Tap on +/- → Immediate increment/decrement
3. Tap on Start → Validation + navigation to Timer
4. Tap on Save preset → Modal with name input
5. Tap on Reset → Confirmation + reset

---

## ⏱️ Screen 2: In Training (Timer)

### Layout - State: ROUND
```
┌─────────────────────────────────────┐
│  ← In training                      │
├─────────────────────────────────────┤
│                                     │
│                                     │
│           ROUND                     │
│                                     │
│        Round 3 of 6                 │
│                                     │
│         ╭─────────╮                 │
│        ╱           ╲                │
│       │             │               │
│       │             │               │
│       │   04:32     │  ← Ring      │
│       │             │    Green     │
│       │             │               │
│        ╲           ╱                │
│         ╰─────────╯                 │
│                                     │
│    Next: Rest 01:00                │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          PAUSE             │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          STOP              │   │
│  └─────────────────────────────┘   │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Layout - State: PREPARATION
```
┌─────────────────────────────────────┐
│  ← In training                      │
├─────────────────────────────────────┤
│                                     │
│                                     │
│        PREPARATION                  │
│                                     │
│                                     │
│         ╭─────────╮                 │
│        ╱  \         │
│       │             │               │
│       │             │               │
│       │   00:07     │  ← Ring      │
│       │             │    Orange    │
│       │             │               │
│        ╲           ╱                │
│         ╰─────────╯                 │
│                                     │
│    Next: Round 05:00               │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          PAUSE             │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          STOP              │   │
│  └─────────────────────────────┘   │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Layout - State: REST
```
┌─────────────────────────────────────┐
│  ← In training                      │
├─────────────────────────────────────┤
│                                     │
│                                     │
│           REST                      │
│                                     │
│        Round 3 of 6                 │
│                                     │
│         ╭─────────╮                 │
│        ╱           ╲                │
│       │             │               │
│       │             │               │
│       │   00:45     │  ← Ring      │
│       │             │    Blue      │
│       │             │               │
│        ╲           ╱                │
│         ╰─────────╯                 │
│                                     │
│    Next: Round 05:00               │
│                                     │
│  ┌─────────────────────────────┐   │
│  │         RESUME             │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          STOP              │   │
│  └─────────────────────────────┘   │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Colors by Phase
- **PREPARATION**: Orange/Yellow (#FFA726)
- **ROUND**: Green (#66BB6A)
- **REST**: Blue (#42A5F5)

### Animations
1. **Progress ring**: Rotates 360° during phase
2. **Pulse**: Timer scales 1.0 → 1.05 → 1.0 (2s loop)
3. **Flash**: Full screen with phase color (300ms) on change

### Sounds
- **Phase change**: Beep or bell
- **Last 3s**: Short beep every second (if enabled)

### Vibrations
- **Phase change**: Haptic heavy impact
- **Last 3s**: Haptic light (if enabled)

---

## ✅ Screen 3: Routine Completed

### Layout
```
┌─────────────────────────────────────┐
│  Completed                          │
├─────────────────────────────────────┤
│                                     │
│                                     │
│          ┌─────┐                    │
│          │  ✓  │  ← Green           │
│          └─────┘                    │
│                                     │
│    Routine completed!               │
│                                     │
│      Excellent work                 │
│                                     │
│  ┌─────────────────────────────┐   │
│  │        Summary              │   │
│  │                             │   │
│  │  Preparation:        10s    │   │
│  │  Round duration:     05:00  │   │
│  │  Rest:               01:00  │   │
│  │  Total rounds:       6      │   │
│  │  ──────────────────────────│   │
│  │  Total duration:     36:10  │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │          REPEAT            │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │    Back to configure       │   │
│  └─────────────────────────────┘   │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Elements
- **Icon**: Checkmark in large green circle
- **Title**: Large font, bold
- **Subtitle**: Secondary color
- **Summary**: Card with highlighted background
- **Total**: Separated with line, accent color

### Interactions
1. Tap on Repeat → Returns to TimerScreen with same config
2. Tap on Back → Navigates to ConfigScreen

---

## 📋 Screen 4: Presets

### Layout - With Presets
```
┌─────────────────────────────────────┐
│  ⚙️ Configure  📋 Presets  🔧 Settings│
├─────────────────────────────────────┤
│  Presets                            │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │  BJJ Sparring               │   │
│  │                             │   │
│  │  Preparation:        10s    │   │
│  │  Round:              05:00  │   │
│  │  Rest:               01:00  │   │
│  │  Rounds:             6      │   │
│  │                             │   │
│  │  [   USE    ] [  DELETE   ]│   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Drilling                   │   │
│  │                             │   │
│  │  Preparation:        5s     │   │
│  │  Round:              03:00  │   │
│  │  Rest:               00:30  │   │
│  │  Rounds:             10     │   │
│  │                             │   │
│  │  [   USE    ] [  DELETE   ]│   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Competition                │   │
│  │                             │   │
│  │  Preparation:        15s    │   │
│  │  Round:              06:00  │   │
│  │  Rest:               02:00  │   │
│  │  Rounds:             5      │   │
│  │                             │   │
│  │  [   USE    ] [  DELETE   ]│   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

### Layout - Without Presets
```
┌─────────────────────────────────────┐
│  ⚙️ Configure  📋 Presets  🔧 Settings│
├─────────────────────────────────────┤
│  Presets                            │
├─────────────────────────────────────┤
│                                     │
│                                     │
│                                     │
│             📋                      │
│                                     │
│    No saved presets                 │
│                                     │
│  Save your favorite                 │
│  configurations from the            │
│  configuration screen               │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Elements
- **Card**: Highlighted background, rounded borders
- **Name**: Bold, large size
- **Details**: 2-column grid (label: value)
- **Buttons**: Use (green) + Delete (red), same size

### Interactions
1. Tap on Use → Navigates to TimerScreen with preset config
2. Tap on Delete → Confirmation + deletes preset

---

## 🔧 Screen 5: Settings

### Layout
```
┌─────────────────────────────────────┐
│  ⚙️ Configure  📋 Presets  🔧 Settings│
├─────────────────────────────────────┤
│  Settings                           │
├─────────────────────────────────────┤
│                                     │
│  AUDIO                              │
│  ┌─────────────────────────────┐   │
│  │ Audio                       │   │
│  │ Play sound when             │   │
│  │ changing phase       [ON]   │   │
│  │ ─────────────────────────── │   │
│  │ Sound type                  │   │
│  │                        Beep │   │
│  └─────────────────────────────┘   │
│                                     │
│  VIBRATION                          │
│  ┌─────────────────────────────┐   │
│  │ Vibration                   │   │
│  │ Vibrate when changing       │   │
│  │ phase                [ON]   │   │
│  └─────────────────────────────┘   │
│                                     │
│  SCREEN                             │
│  ┌─────────────────────────────┐   │
│  │ Keep screen awake           │   │
│  │ Screen won't turn off       │   │
│  │ during training      [ON]   │   │
│  │ ─────────────────────────── │   │
│  │ Timer size                  │   │
│  │                      Normal │   │
│  └─────────────────────────────┘   │
│                                     │
│  APPEARANCE                         │
│  ┌─────────────────────────────┐   │
│  │ Theme                       │   │
│  │                        Dark │   │
│  └─────────────────────────────┘   │
│                                     │
│  ADVANCED                           │
│  ┌─────────────────────────────┐   │
│  │ Last 3s countdown           │   │
│  │ Play beep in the            │   │
│  │ last 3 seconds       [ON]   │   │
│  └─────────────────────────────┘   │
│                                     │
│       Roll Timer v1.0.0             │
│       BJJ Timer                     │
│                                     │
└─────────────────────────────────────┘
```

### Elements
- **Sections**: Title in uppercase, secondary color
- **Cards**: Highlighted background, generous padding
- **Switch**: Native iOS/Android
- **Options**: Tap → Toggle between values
- **Info**: Small text, centered, at the end

### Interactions
1. Tap on Switch → Immediate toggle + save
2. Tap on option with value → Changes between available options
3. All changes are saved automatically

---

## 🎨 Complete Color System

### Dark Theme (Default)
```
Backgrounds:
- Primary:   #121212 (main background)
- Surface:   #1E1E1E (cards, modals)

Text:
- Primary:   #FFFFFF (main text)
- Secondary: #AAAAAA (secondary text)

Borders:
- Default:   #333333

Phase Colors:
- Preparation: #FFA726 (Orange)
- Round:       #66BB6A (Green)
- Rest:        #42A5F5 (Blue)
- Completed:   #757575 (Gray)

Buttons:
- Primary:   #4CAF50 (Green)
- Danger:    #F44336 (Red)
- Secondary: #424242 (Dark gray)
```

### Light Theme
```
Backgrounds:
- Primary:   #F5F5F5 (main background)
- Surface:   #FFFFFF (cards, modals)

Text:
- Primary:   #000000 (main text)
- Secondary: #666666 (secondary text)

Borders:
- Default:   #E0E0E0

Phase Colors:
- Preparation: #FF9800 (Orange)
- Round:       #4CAF50 (Green)
- Rest:        #2196F3 (Blue)
- Completed:   #9E9E9E (Gray)

Buttons:
- Primary:   #4CAF50 (Green)
- Danger:    #F44336 (Red)
- Secondary: #E0E0E0 (Light gray)
```

---

## 📐 Spacing and Typography

### Spacing
```
- Internal padding: 20px
- Gap between elements: 12-16px
- Section margin: 24px
- Rounded borders: 12-16px
```

### Typography
```
- Main title: 32px, Bold
- Phase (Timer): 36px, Bold, Letter spacing 2
- Timer: 64px (normal) / 80px (large), Bold
- Subtitles: 20-24px, Semibold
- Regular text: 16px
- Secondary text: 14px
- Labels: 16px, Medium
```

### Button Sizes
```
- Minimum height: 56px
- Horizontal padding: 32px
- Text: 18px, Semibold
- Border radius: 12px
```

---

## ♿ Accessibility

- ✅ Minimum contrast 4.5:1 (WCAG AA)
- ✅ Minimum touch sizes 44×44px
- ✅ Tactile and visual feedback
- ✅ Scalable texts
- ✅ Keyboard navigation (web)
- ✅ Descriptive labels
- ✅ Clear error states

---

## 🎬 Transitions and Animations

### Durations
```
- Fade: 150-300ms
- Slide: 300ms
- Pulse: 2000ms (loop)
- Flash: 300ms (150 up, 150 down)
```

### Easing
```
- Entry: ease-out
- Exit: ease-in
- Pulse: linear
```

### Use Cases
```
- Modal: Fade in/out
- Navigation: Slide (stack)
- Timer pulse: Scale loop
- Phase change: Flash + vibrate
- Button press: Scale down 0.95
```

---

## 🌐 Responsive Design (Web)

### Breakpoints
```
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
```

### Adaptations
```
Mobile:
- Bottom tabs
- Single column
- Full width buttons

Tablet:
- Optional side tabs
- 2 columns (settings)
- Max width 600px centered

Desktop:
- Sidebar navigation
- Max width 800px centered
- Hover states
```

---

## 📱 UI States

### Loading
- Centered circular spinner
- Color according to theme
- Optional "Loading..." message

### Empty State
- Large centered icon
- Descriptive title
- Help text
- Suggested action (optional)

### Error
- Alert icon
- Clear message
- Retry or back button

### Success
- Animated checkmark
- Green color
- Confirmation message

---

## ✨ Polish Details

1. **Splash Screen**: Roll Timer logo with theme background
2. **Icons**: Unicode emojis for maximum compatibility
3. **Status Bar**: Auto according to theme (light/dark)
4. **Safe Areas**: Respected on iOS
5. **Keyboard**: Dismissible with tap outside
6. **Scroll**: Smooth, with bounce on iOS
7. **Haptics**: Different intensities according to action
8. **Sounds**: Pre-loaded for zero latency

---

This documentation describes the complete design implemented in Roll Timer v1.0.0 ✅
