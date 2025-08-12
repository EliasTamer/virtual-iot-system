import Sensor from "./Sensor";

class TemperatureSensor extends Sensor {
  generateReading() {
    const temp = this.addNoise(this.baseValue, this.variance);

    return {
      sensorId: this.id,
      timestamp: new Date(),
      value: Math.round(temp * 10) / 10,
      unit: "°C",
      location: this.location,
    };
  }
}

export default TemperatureSensor;
