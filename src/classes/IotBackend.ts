import EventEmitter from "events";
import { AlertConfig } from "../types/AlertConfig";
import { SensorReading } from "../types/SensorReading";
import Sensor from "./Sensor";

class IotBackend extends EventEmitter {
  private sensors: Sensor[] = [];
  private readings: SensorReading[] = [];
  private alerts: AlertConfig[] = [
    {
      sensorType: "temperature",
      maxValue: 22,
      message: "High temperature detected",
    },
    {
      sensorType: "temperature",
      minValue: 18,
      message: "Low temperature detected",
    },
    { sensorType: "occupancy", maxValue: 50, message: "Overcrowding detected" },
    { sensorType: "energy", maxValue: 15, message: "High energy consumption" },
  ];

  addSensor(sensor: Sensor): void {
    this.sensors.push(sensor);

    sensor.on("data", (reading: SensorReading) => {
      this.processReading(reading);
    });
  }

  processReading(reading: SensorReading): void {
    this.readings.push(reading);

    console.log(
      `reading ${reading.sensorId}: ${reading.value}${reading.unit} at ${reading.location}`
    );

    this.checkAlerts(reading);

    this.emit("processed", reading);
  }

  checkAlerts(reading: SensorReading): void {
    const sensorType = reading.sensorId.split("_")[0];

    this.alerts
      .filter((alert) => alert.sensorType === sensorType)
      .forEach((alert) => {
        if (alert.maxValue && reading.value > alert.maxValue) {
          this.triggerAlert(alert.message, reading);
        }

        if (alert.minValue && reading.value < alert.minValue) {
          this.triggerAlert(alert.message, reading);
        }
      });
  }

  triggerAlert(message: string, reading: SensorReading): void {
    console.log(
      `🚨 ALERT: ${message} - ${reading.sensorId} (${reading.value}${reading.unit}) at ${reading.location}`
    );
    this.emit("alert", { messag: reading });
  }

  start(): void {
    console.log("Starting IoT Backend System...\n");
    this.sensors.forEach((sensor) => sensor.start());
  }

  stop(): void {
    console.log(`Stopping IoT Backend System...`);
    this.sensors.forEach((sensor) => sensor.stop());
  }
}

export default IotBackend;
