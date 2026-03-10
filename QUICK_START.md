# WattRealm - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Clone and Install

```bash
cd wattrealm
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

This starts the server at [https://localhost:3000](https://localhost:3000)

### Step 3: Test with Your Elite Suito

1. **Turn on your Elite Suito** - Make sure it's powered on and not connected to other apps
2. **Open Chrome** - Navigate to `localhost:3000` (must use Chrome or Edge, not Safari)
3. **Click "Connect Trainer"** - A Bluetooth pairing dialog will appear
4. **Select your trainer** - Look for "SUITO" in the list
5. **Start pedaling!** - You should see real-time metrics updating

### Step 4: Test Resistance Control

Once connected:
- Use the **Hill Steepness slider** to change resistance
- You should feel the resistance change on your trainer within 1-2 seconds
- Try different levels from 0% (flat) to 100% (steep climb)

## 🎨 Project Structure Overview

```
wattrealm/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main UI - your starting point
│   │   ├── layout.tsx         # Root layout with theme
│   │   └── globals.css        # ROSE Online styles
│   ├── components/
│   │   ├── ui/                # Reusable UI (Button, Card, etc.)
│   │   └── trainer/           # Trainer-specific components
│   ├── lib/
│   │   └── bluetooth/         # FTMS implementation ⚡ CORE LOGIC
│   ├── hooks/
│   │   └── useTrainer.ts      # React hook for trainer control
│   └── stores/
│       └── trainerStore.ts    # Zustand state management
```

## 🔧 Key Files to Understand

### 1. `src/lib/bluetooth/ftms.ts`
The heart of the app - handles all Bluetooth communication:
- `connectToTrainer()` - Initiates Bluetooth connection
- `parseIndoorBikeData()` - Decodes metrics from trainer
- `setResistance()` - Controls resistance level
- All FTMS protocol implementation

### 2. `src/hooks/useTrainer.ts`
React hook that wraps Bluetooth functionality:
```typescript
const { 
  isConnected, 
  currentMetrics, 
  changeResistance,
  connect,
  disconnect 
} = useTrainer();
```

### 3. `src/stores/trainerStore.ts`
Zustand store - manages all trainer state:
- Connection status
- Current metrics
- Metrics history (for graphs later)

### 4. `src/app/page.tsx`
Main UI - compose components here as you build features

## 🎯 Next Development Steps

### Week 1 (THIS WEEK):
- [x] Basic connection ✅
- [x] Real-time metrics ✅
- [x] Resistance control ✅
- [ ] Polish UI animations
- [ ] Add connection status indicator
- [ ] Test error handling (disconnect/reconnect)

### Week 2:
- [ ] Add Auth0 login
- [ ] Create user profile page
- [ ] Design character creation UI
- [ ] Implement XP/leveling system

### Week 3+:
- [ ] Three.js 3D world
- [ ] Workout programs
- [ ] Supabase backend
- [ ] Strava integration

## 🐛 Common Issues

### "Bluetooth not available"
- ✅ Use Chrome or Edge (not Safari)
- ✅ Use `localhost` not `127.0.0.1`
- ✅ Make sure you're on macOS 10.15+ or Windows 10+

### Trainer won't connect
- ✅ Turn trainer off and on again
- ✅ Make sure it's not connected to Zwift/TrainerRoad/etc
- ✅ Check Chrome's Bluetooth internals: `chrome://bluetooth-internals`

### Metrics not updating
- ✅ Start pedaling (trainer needs movement)
- ✅ Check browser console for errors (F12)
- ✅ Try disconnecting and reconnecting

### Resistance not changing
- ✅ Give it 2-3 seconds to apply
- ✅ Make sure you're connected
- ✅ Check that trainer supports resistance control

## 📚 Learning Resources

- [Web Bluetooth API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)
- [FTMS Protocol](./docs/FTMS_PROTOCOL.md)
- [Next.js 16 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 💡 Development Tips

### Testing Without Trainer
You can simulate metrics by modifying `useTrainer.ts`:
```typescript
// Add mock data for testing UI
useEffect(() => {
  const interval = setInterval(() => {
    updateMetrics({
      power: Math.random() * 200,
      cadence: 80 + Math.random() * 20,
      speed: 25 + Math.random() * 5,
    });
  }, 1000);
  return () => clearInterval(interval);
}, []);
```

### Hot Reload
Next.js automatically reloads on file changes. Your Bluetooth connection persists!

### Debugging Bluetooth
Open DevTools → Console to see all Bluetooth events and errors

## 🚀 Deploy to Vercel (Later)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Vercel automatically provides HTTPS, which is required for Bluetooth!

## 📝 Notes

- The Elite Suito is one of the most FTMS-compliant trainers
- Response time for resistance changes is ~1-2 seconds (normal)
- Power accuracy is ±1% (excellent!)
- Remember to turn off other cycling apps when testing

## 🎮 Have Fun!

You now have a working smart trainer controller with an MMORPG theme! Start pedaling and feel the magic! ✨

For questions or issues, check the browser console first (F12) - it usually tells you what's wrong.