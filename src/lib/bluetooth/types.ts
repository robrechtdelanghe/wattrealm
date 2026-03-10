// Bluetooth FTMS Types and Constants

export const FTMS_SERVICE_UUID = 0x1826;

export const FTMS_CHARACTERISTICS = {
  FITNESS_MACHINE_FEATURE: 0x2acc,
  INDOOR_BIKE_DATA: 0x2ad2,
  TRAINING_STATUS: 0x2ad3,
  SUPPORTED_RESISTANCE_RANGE: 0x2ad6,
  SUPPORTED_POWER_RANGE: 0x2ad8,
  CONTROL_POINT: 0x2ad9,
} as const;

export interface TrainerMetrics {
  speed: number; // km/h
  cadence: number; // RPM
  power: number; // watts
  distance: number; // meters
  heartRate?: number; // BPM
  resistanceLevel?: number; // percentage
  timestamp: number; // milliseconds
}

export interface TrainerCapabilities {
  cadenceSupported: boolean;
  powerMeasurementSupported: boolean;
  resistanceLevelSupported: boolean;
  heartRateSupported: boolean;
  targetPowerSupported: boolean;
  targetResistanceSupported: boolean;
  simulationSupported: boolean;
}

export enum ConnectionState {
  DISCONNECTED = 'disconnected',
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  ERROR = 'error',
}

export enum ControlPointOpCode {
  REQUEST_CONTROL = 0x00,
  RESET = 0x01,
  SET_TARGET_SPEED = 0x02,
  SET_TARGET_INCLINATION = 0x03,
  SET_TARGET_RESISTANCE_LEVEL = 0x04,
  SET_TARGET_POWER = 0x05,
  SET_TARGET_HEART_RATE = 0x06,
  START_OR_RESUME = 0x07,
  STOP_OR_PAUSE = 0x08,
  SET_TARGETED_CADENCE = 0x12,
}

export enum ControlPointResultCode {
  SUCCESS = 0x01,
  OP_CODE_NOT_SUPPORTED = 0x02,
  INVALID_PARAMETER = 0x03,
  OPERATION_FAILED = 0x04,
  CONTROL_NOT_PERMITTED = 0x05,
}

export interface BluetoothTrainer {
  device: BluetoothDevice;
  server?: BluetoothRemoteGATTServer;
  service?: BluetoothRemoteGATTService;
  characteristics: {
    indoorBikeData?: BluetoothRemoteGATTCharacteristic;
    controlPoint?: BluetoothRemoteGATTCharacteristic;
    feature?: BluetoothRemoteGATTCharacteristic;
  };
}

export interface IndoorBikeDataFlags {
  moreData: boolean;
  averageSpeedPresent: boolean;
  instantaneousCadencePresent: boolean;
  averageCadencePresent: boolean;
  totalDistancePresent: boolean;
  resistanceLevelPresent: boolean;
  instantaneousPowerPresent: boolean;
  averagePowerPresent: boolean;
  expendedEnergyPresent: boolean;
  heartRatePresent: boolean;
  metabolicEquivalentPresent: boolean;
  elapsedTimePresent: boolean;
  remainingTimePresent: boolean;
}