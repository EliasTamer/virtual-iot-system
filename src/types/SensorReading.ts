export interface SensorReading {
  sensorId: string;
  timestamp: Date;
  value: number;
  unit: string;
  location: string;
}
