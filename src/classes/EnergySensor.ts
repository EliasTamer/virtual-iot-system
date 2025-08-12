import Sensor from "./Sensor";

class EnergySensor extends Sensor {
  generateReading() {
    let energy = this.addTimeBasedPattern(this.baseValue);
    energy = this.addNoise(energy, this.variance);

    return {
      sensorId: this.id,
      timestamp: new Date(),
      value: Math.round(energy * 100) / 100,
      unit: "kW",
      location: this.location,
    };
  }
}

export default EnergySensor;
