import { EventEmitter } from "stream";
import { SensorReading } from "../types/SensorReading";

abstract class Sensor extends EventEmitter {
  protected intervalId?: NodeJS.Timeout;

  constructor(
    public id: string,
    public location: string,
    protected baseValue: number,
    protected variance: number,
    protected interval: number = 5000
  ) {
    super();
  }

  abstract generateReading(): SensorReading;

  start(): void {
    console.log(`Starting sensor: ${this.id} at ${this.location}`);
    this.intervalId = setInterval(() => {
      const reading = this.generateReading();
      this.emit("data", reading);
    }, this.interval);
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      console.log(`Stopped sensor ${this.id}`);
    }
  }

  protected addNoise(base: number, variance: number): number {
    return base + (Math.random() - 0.5) * variance * 2;
  }

  protected addTimeBasedPattern(base: number): number {
    const hour = new Date().getHours();
    const officeFactor = hour >= 9 && hour <= 17 ? 1.2 : 0.7;
    return base * officeFactor;
  }
}

export default Sensor;
