# FTMS Protocol - Fitness Machine Service

## Overview

FTMS (Fitness Machine Service) is a Bluetooth Low Energy (BLE) standard that allows apps to communicate with fitness equipment like smart trainers, treadmills, and rowing machines.

**Official Spec:** Bluetooth SIG GATT Specification Supplement v8 (or later)

## Why FTMS?

Before FTMS, every trainer manufacturer had proprietary protocols (Wahoo, Tacx, Elite all different). FTMS standardized this so one app can work with all trainers.

## Core Concepts

### Bluetooth GATT Structure

```
Service (FTMS)
  └── Characteristics (different data types)
       ├── Indoor Bike Data (read metrics)
       ├── Training Status (workout info)
       ├── Fitness Machine Control Point (send commands)
       └── Fitness Machine Feature (capabilities)
```

Think of it like:
- **Service** = The trainer itself
- **Characteristics** = Different "channels" for different data
- **Descriptors** = Metadata about characteristics

## Key FTMS Characteristics

### 1. Indoor Bike Data (UUID: 0x2AD2)
**Purpose:** Read real-time cycling metrics

**Data Format:** A byte array with flags indicating which fields are present

**Common Fields:**
- Instantaneous Speed (km/h × 100)
- Average Speed
- Instantaneous Cadence (RPM × 2)
- Average Cadence
- Total Distance (meters)
- Resistance Level
- Instantaneous Power (watts)
- Average Power
- Total Energy (kcal)
- Energy Per Hour
- Heart Rate (BPM)

**Example Data Parsing:**
```
Bytes: [0x44, 0x02, 0x00, 0x00, 0x5A, 0x00, 0x96, 0x00]
       [Flags] [Speed----] [Cad ] [Power--]
       
Flags = 0x0244 (binary: 0000001001000100)
  Bit 2 set = Average Speed present
  Bit 5 set = Instantaneous Cadence present
  Bit 6 set = Instantaneous Power present
  
Speed = 0x0000 = 0 km/h (not moving)
Cadence = 0x5A = 90 → 90/2 = 45 RPM
Power = 0x0096 = 150 watts
```

### 2. Fitness Machine Control Point (UUID: 0x2AD9)
**Purpose:** Send commands to the trainer (change resistance, start workout, etc.)

**Command Format:** `[OpCode, ...parameters]`

**Common Commands:**

**Set Target Resistance Level (0x04):**
```javascript
// Set to 50% resistance (5.0 out of 10.0 scale)
[0x04, 0x32, 0x00]  // 0x0032 = 50 in decimal, represents 5.0%
```

**Set Target Power (0x05):**
```javascript
// Set to 200 watts
[0x05, 0xC8, 0x00]  // 0x00C8 = 200 watts
```

**Start/Resume (0x07):**
```javascript
[0x07]  // Just the opcode
```

**Stop/Pause (0x08):**
```javascript
[0x08, 0x01]  // 0x01 = stop, 0x02 = pause
```

**Reset (0x01):**
```javascript
[0x01]  // Resets accumulated values (distance, energy, etc.)
```

### 3. Fitness Machine Feature (UUID: 0x2ACC)
**Purpose:** Discover what the trainer can do

**Example Capabilities:**
- Cadence supported
- Power measurement supported
- Resistance level setting supported
- Heart rate measurement supported
- Target power setting supported

### 4. Training Status (UUID: 0x2AD3)
**Purpose:** Workout state information

**Fields:**
- Training status flags
- Current speed
- Elapsed time
- etc.

## Connection Flow

```
1. Scan for BLE devices
   └── Filter by FTMS Service UUID: 0x1826

2. Connect to device

3. Discover Services
   └── Get FTMS Service (0x1826)

4. Discover Characteristics
   ├── Indoor Bike Data (0x2AD2)
   ├── Control Point (0x2AD9)
   └── Feature (0x2ACC)

5. Subscribe to notifications
   └── Indoor Bike Data (get real-time updates)

6. Read features
   └── Check what trainer supports

7. Send commands
   └── Via Control Point characteristic

8. Handle responses
   └── Control Point sends back success/failure codes
```

## Response Codes (from Control Point)

When you send a command, the trainer responds:

- `0x01` = Success
- `0x02` = Op Code not supported
- `0x03` = Invalid parameter
- `0x04` = Operation failed
- `0x05` = Control not permitted

## Important UUIDs Reference

```javascript
const FTMS_SERVICE_UUID = 0x1826;

const CHARACTERISTICS = {
  FITNESS_MACHINE_FEATURE: 0x2ACC,
  INDOOR_BIKE_DATA: 0x2AD2,
  TRAINING_STATUS: 0x2AD3,
  SUPPORTED_RESISTANCE_RANGE: 0x2AD6,
  SUPPORTED_POWER_RANGE: 0x2AD8,
  CONTROL_POINT: 0x2AD9,
};
```

## Elite Suito Specifics

Your Elite Suito supports:
- ✅ Instantaneous Power (highly accurate, ±1%)
- ✅ Instantaneous Cadence
- ✅ Speed (calculated from power/resistance)
- ✅ Resistance control (0-100%)
- ✅ Target power control (ERG mode)
- ✅ Simulated grade control (-10% to +20%)
- ✅ Flywheel inertia simulation

**Resistance Range:** 0-100% (internally mapped to 0-3900W max resistance)

## Common Pitfalls

1. **Byte Order:** FTMS uses Little Endian (least significant byte first)
    - `[0x64, 0x00]` = 100, not 25600

2. **Signed vs Unsigned:** Grade/incline uses signed integers
    - `[0xF6, 0xFF]` = -10 (downhill)

3. **Scaling Factors:** Many values are scaled
    - Speed: divide by 100 to get km/h
    - Cadence: divide by 2 to get RPM
    - Resistance: divide by 10 to get percentage

4. **Flags:** Always check flags before parsing data
    - If a flag bit isn't set, that field is missing from the data

5. **Notifications:** Must enable notifications to get real-time data
    - Write `0x01, 0x00` to the CCCD descriptor

## Sample Data Flow

```
User starts pedaling
  ↓
Trainer sends notification on Indoor Bike Data characteristic
  ↓
Data: [0x64, 0x02, 0x20, 0x03, 0x5A, 0x00, 0xC8, 0x00]
  ↓
App parses:
  - Flags: 0x0264
  - Speed: 0x0320 = 800 → 8.00 km/h
  - Cadence: 0x5A = 90 → 45 RPM
  - Power: 0xC8 = 200 watts
  ↓
App updates UI with new values
  ↓
App updates 3D world (resistance = hill steepness)
```

## Testing Tips

1. **Use Chrome DevTools:**
    - Open Dev Tools → Application → Bluetooth Internals
    - Shows all BLE activity

2. **Start Simple:**
    - First just connect and read data
    - Then add resistance control
    - Then add advanced features

3. **Handle Disconnections:**
    - Trainer can disconnect randomly
    - Always implement auto-reconnect
    - Cache last known state

4. **Debounce Resistance Changes:**
    - Don't send commands too frequently (max 10 Hz)
    - Trainer can't process faster than that

## Further Reading

- [Bluetooth FTMS Specification](https://www.bluetooth.com/specifications/specs/fitness-machine-service-1-0/)
- [Web Bluetooth API Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)
- [Chrome Bluetooth Samples](https://googlechrome.github.io/samples/web-bluetooth/)

## Next Steps in WattRealm

1. ✅ Basic connection and metrics (Week 1)
2. ⏳ Workout programs → Control Point commands (Week 2)
3. ⏳ Simulated hills → Grade control (Week 3)
4. ⏳ Advanced features → Multiple control modes (Week 4+)