# WattRealm - Smart Trainer MMORPG 🚴‍♂️⚔️

A ROSE Online-inspired MMORPG that turns your smart trainer into an epic adventure!

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (check: `node --version`)
- Your Elite Suito or compatible FTMS smart trainer
- Chrome or Edge browser on Mac (Safari doesn't support Web Bluetooth)

### Installation

```bash
# Clone your repo
git clone https://github.com/robrechtdelanghe/wattrealm.git
cd wattrealm

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [https://localhost:3000](https://localhost:3000) in **Chrome** (must use `localhost`, not `127.0.0.1` for Bluetooth).

### First Test

1. Turn on your Elite Suito
2. Click "Connect Trainer" button
3. Select "SUITO" from the Bluetooth dialog
4. Start pedaling - you should see real-time power/cadence!
5. Use the resistance slider to feel the changes

## 📁 Project Structure

```
wattrealm/
├── src/
│   ├── app/                    # Next.js 16 App Router
│   │   ├── page.tsx           # Main trainer control page
│   │   ├── layout.tsx         # Root layout with ROSE theme
│   │   └── globals.css        # Styles
│   ├── components/
│   │   ├── ui/                # ROSE-themed UI components
│   │   └── trainer/           # Trainer-specific components
│   ├── lib/
│   │   └── bluetooth/         # FTMS implementation
│   ├── hooks/                 # React hooks for trainer
│   └── stores/                # Zustand state management
├── public/                    # Static assets
└── docs/
    └── FTMS_PROTOCOL.md       # Technical documentation
```

## 🎨 ROSE Online Theme

The UI uses a pastel anime-inspired color palette:
- **Primary:** Soft pink/purple gradients
- **Secondary:** Sky blue accents
- **UI Style:** Card-based with rounded corners, soft shadows
- **Typography:** Friendly, rounded fonts
- **Animations:** Gentle, game-like transitions

## 🔧 Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State:** Zustand
- **3D (Coming):** Three.js + React Three Fiber
- **Animations:** Framer Motion (UI only)
- **Bluetooth:** Web Bluetooth API (FTMS)

## 📊 Supported Smart Trainers

Any trainer using **FTMS (Fitness Machine Service)** protocol:
- ✅ Elite Suito, Direto, Drivo
- ✅ Wahoo KICKR series
- ✅ Tacx Neo, Flux
- ✅ Saris H3
- ✅ And many more...

## 🐛 Troubleshooting

### Bluetooth won't connect
- Use Chrome or Edge (not Safari)
- URL must be `localhost` (not `127.0.0.1`)
- Make sure trainer is powered on and not connected elsewhere
- Try turning trainer off/on

### Metrics not updating
- Check that you're pedaling (trainer needs movement to wake up)
- Reconnect the trainer
- Check browser console for errors

## 📚 Documentation

- [FTMS Protocol Explained](./docs/FTMS_PROTOCOL.md)
- [Development Roadmap](./docs/ROADMAP.md) (coming soon)
- [Contributing Guide](./CONTRIBUTING.md) (coming soon)

## 🗺️ Roadmap

### ✅ Phase 1: Foundation (Week 1)
- [x] Project setup
- [x] Bluetooth FTMS connection
- [x] Real-time metrics display
- [x] Resistance control
- [x] Basic ROSE UI theme

### 🚧 Phase 2: Gamification (Week 2-3)
- [ ] Auth0 authentication
- [ ] User profiles & character creation
- [ ] XP/leveling system
- [ ] Basic workout programs as "quests"

### 🎮 Phase 3: 3D World (Week 4-6)
- [ ] Three.js world integration
- [ ] Terrain with hills (linked to resistance)
- [ ] Character animation
- [ ] Environmental effects

### ☁️ Phase 4: Cloud & Social (Week 7-8)
- [ ] Supabase backend
- [ ] Workout history sync
- [ ] Strava integration
- [ ] Leaderboards

### 👥 Phase 5: Multiplayer (Week 9-10)
- [ ] Real-time multiplayer rides
- [ ] Group workouts
- [ ] PvP challenges

### 📱 Phase 6: Native Apps (Week 11-12)
- [ ] Capacitor integration
- [ ] iOS app
- [ ] Android app

## 🤝 Contributing

This is currently a personal project, but contributions are welcome! More details coming soon.

## 📝 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

- Inspired by ROSE Online's adorable art style
- Built with love for the cycling community
- Special thanks to the FTMS protocol designers