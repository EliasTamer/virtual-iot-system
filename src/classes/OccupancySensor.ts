import Sensor from "./Sensor";

class OccupancySensor extends Sensor {
  generateReading() {
    let occupancy = this.addTimeBasedPattern(this.baseValue);
    occupancy = this.addNoise(occupancy, this.variance);

    return {
      sensorId: this.id,
      timestamp: new Date(),
      value: Math.max(0, Math.round(occupancy)),
      unit: "people",
      location: this.location,
    };
  }
}

export default OccupancySensor;
