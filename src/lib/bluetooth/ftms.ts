import {
  FTMS_SERVICE_UUID,
  FTMS_CHARACTERISTICS,
  TrainerMetrics,
  IndoorBikeDataFlags,
  ControlPointOpCode,
  type BluetoothTrainer,
} from './types';

/**
 * Parse Indoor Bike Data characteristic flags
 */
function parseIndoorBikeDataFlags(flagsValue: number): IndoorBikeDataFlags {
  return {
    moreData: !!(flagsValue & 0x0001),
    averageSpeedPresent: !!(flagsValue & 0x0002),
    instantaneousCadencePresent: !!(flagsValue & 0x0004),
    averageCadencePresent: !!(flagsValue & 0x0008),
    totalDistancePresent: !!(flagsValue & 0x0010),
    resistanceLevelPresent: !!(flagsValue & 0x0020),
    instantaneousPowerPresent: !!(flagsValue & 0x0040),
    averagePowerPresent: !!(flagsValue & 0x0080),
    expendedEnergyPresent: !!(flagsValue & 0x0100),
    heartRatePresent: !!(flagsValue & 0x0200),
    metabolicEquivalentPresent: !!(flagsValue & 0x0400),
    elapsedTimePresent: !!(flagsValue & 0x0800),
    remainingTimePresent: !!(flagsValue & 0x1000),
  };
}

/**
 * Parse Indoor Bike Data characteristic value
 */
export function parseIndoorBikeData(dataView: DataView): Partial<TrainerMetrics> {
  const metrics: Partial<TrainerMetrics> = {
    timestamp: Date.now(),
  };

  let offset = 0;

  // Read flags (2 bytes)
  const flags = dataView.getUint16(offset, true);
  offset += 2;

  const parsedFlags = parseIndoorBikeDataFlags(flags);

  // Instantaneous Speed (uint16, resolution 0.01 km/h)
  const speed = dataView.getUint16(offset, true);
  metrics.speed = speed / 100;
  offset += 2;

  // Average Speed (optional)
  if (parsedFlags.averageSpeedPresent) {
    offset += 2; // Skip average speed for now
  }

  // Instantaneous Cadence (optional, uint16, resolution 0.5 RPM)
  if (parsedFlags.instantaneousCadencePresent) {
    const cadence = dataView.getUint16(offset, true);
    metrics.cadence = cadence / 2;
    offset += 2;
  }

  // Average Cadence (optional)
  if (parsedFlags.averageCadencePresent) {
    offset += 2;
  }

  // Total Distance (optional, uint24, resolution 1 meter)
  if (parsedFlags.totalDistancePresent) {
    const distance = dataView.getUint8(offset) |
      (dataView.getUint8(offset + 1) << 8) |
      (dataView.getUint8(offset + 2) << 16);
    metrics.distance = distance;
    offset += 3;
  }

  // Resistance Level (optional, sint16, resolution 1)
  if (parsedFlags.resistanceLevelPresent) {
    const resistance = dataView.getInt16(offset, true);
    metrics.resistanceLevel = resistance;
    offset += 2;
  }

  // Instantaneous Power (optional, sint16, resolution 1 watt)
  if (parsedFlags.instantaneousPowerPresent) {
    const power = dataView.getInt16(offset, true);
    metrics.power = power;
    offset += 2;
  }

  // Average Power (optional)
  if (parsedFlags.averagePowerPresent) {
    offset += 2;
  }

  // Expended Energy (optional)
  if (parsedFlags.expendedEnergyPresent) {
    offset += 4; // Total energy (2) + energy per hour (2)
  }

  // Heart Rate (optional, uint8, resolution 1 BPM)
  if (parsedFlags.heartRatePresent) {
    metrics.heartRate = dataView.getUint8(offset);
    offset += 1;
  }

  return metrics;
}

/**
 * Connect to FTMS trainer
 */
export async function connectToTrainer(): Promise<BluetoothTrainer> {
  if (!navigator.bluetooth) {
    throw new Error('Web Bluetooth API is not available in this browser');
  }

  // Request device
  const device = await navigator.bluetooth.requestDevice({
    filters: [{ services: [FTMS_SERVICE_UUID] }],
    optionalServices: [FTMS_SERVICE_UUID],
  });

  // Connect to GATT server
  const server = await device.gatt?.connect();
  if (!server) {
    throw new Error('Failed to connect to GATT server');
  }

  // Get FTMS service
  const service = await server.getPrimaryService(FTMS_SERVICE_UUID);

  // Get characteristics
  const indoorBikeData = await service.getCharacteristic(
    FTMS_CHARACTERISTICS.INDOOR_BIKE_DATA
  );

  const controlPoint = await service.getCharacteristic(
    FTMS_CHARACTERISTICS.CONTROL_POINT
  );

  const feature = await service.getCharacteristic(
    FTMS_CHARACTERISTICS.FITNESS_MACHINE_FEATURE
  );

  return {
    device,
    server,
    service,
    characteristics: {
      indoorBikeData,
      controlPoint,
      feature,
    },
  };
}

/**
 * Request control of the trainer (required before sending any control commands)
 */
export async function requestControl(trainer: BluetoothTrainer): Promise<void> {
  const characteristic = trainer.characteristics.controlPoint;
  if (!characteristic) {
    throw new Error('Control Point characteristic not available');
  }

  // Indications must be enabled before writing to the Control Point,
  // otherwise the trainer rejects writes with a GATT error.
  await characteristic.startNotifications();

  const command = new Uint8Array([ControlPointOpCode.REQUEST_CONTROL]);
  await characteristic.writeValueWithResponse(command);

  // Give the trainer a moment to process the control grant before accepting further commands
  await new Promise((resolve) => setTimeout(resolve, 500));
}

/**
 * Subscribe to real-time metrics
 */
export async function subscribeToMetrics(
  trainer: BluetoothTrainer,
  callback: (metrics: Partial<TrainerMetrics>) => void
): Promise<void> {
  const characteristic = trainer.characteristics.indoorBikeData;
  if (!characteristic) {
    throw new Error('Indoor Bike Data characteristic not available');
  }

  characteristic.addEventListener('characteristicvaluechanged', (event) => {
    const target = event.target as BluetoothRemoteGATTCharacteristic;
    const value = target.value;
    if (value) {
      const metrics = parseIndoorBikeData(value);
      callback(metrics);
    }
  });

  await characteristic.startNotifications();
}

/**
 * Set target resistance level
 */
export async function setResistance(
  trainer: BluetoothTrainer,
  resistancePercent: number
): Promise<void> {
  const characteristic = trainer.characteristics.controlPoint;
  if (!characteristic) {
    throw new Error('Control Point characteristic not available');
  }

  // Resistance level: 0-100% mapped to 0.0-10.0 with resolution 0.1
  // So 50% = 5.0, which we send as 50 (50 * 0.1 = 5.0)
  const resistanceValue = Math.round(resistancePercent);

  const command = new Uint8Array([
    ControlPointOpCode.SET_TARGET_RESISTANCE_LEVEL,
    resistanceValue & 0xff,
    (resistanceValue >> 8) & 0xff,
  ]);

  await characteristic.writeValueWithResponse(command);
}

/**
 * Set target power (ERG mode)
 */
export async function setTargetPower(
  trainer: BluetoothTrainer,
  watts: number
): Promise<void> {
  const characteristic = trainer.characteristics.controlPoint;
  if (!characteristic) {
    throw new Error('Control Point characteristic not available');
  }

  const command = new Uint8Array([
    ControlPointOpCode.SET_TARGET_POWER,
    watts & 0xff,
    (watts >> 8) & 0xff,
  ]);

  await characteristic.writeValueWithResponse(command);
}

/**
 * Start or resume workout
 */
export async function startWorkout(trainer: BluetoothTrainer): Promise<void> {
  const characteristic = trainer.characteristics.controlPoint;
  if (!characteristic) {
    throw new Error('Control Point characteristic not available');
  }

  const command = new Uint8Array([ControlPointOpCode.START_OR_RESUME]);
  await characteristic.writeValueWithResponse(command);
}

/**
 * Stop or pause workout
 */
export async function stopWorkout(
  trainer: BluetoothTrainer,
  pause: boolean = false
): Promise<void> {
  const characteristic = trainer.characteristics.controlPoint;
  if (!characteristic) {
    throw new Error('Control Point characteristic not available');
  }

  const command = new Uint8Array([
    ControlPointOpCode.STOP_OR_PAUSE,
    pause ? 0x02 : 0x01,
  ]);

  await characteristic.writeValueWithResponse(command);
}

/**
 * Reset trainer (clear distance, energy, etc.)
 */
export async function resetTrainer(trainer: BluetoothTrainer): Promise<void> {
  const characteristic = trainer.characteristics.controlPoint;
  if (!characteristic) {
    throw new Error('Control Point characteristic not available');
  }

  const command = new Uint8Array([ControlPointOpCode.RESET]);
  await characteristic.writeValueWithResponse(command);
}

/**
 * Disconnect from trainer
 */
export function disconnectTrainer(trainer: BluetoothTrainer): void {
  trainer.server?.disconnect();
}