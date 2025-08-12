import IotBackend from "./classes/IotBackend";
import TemperatureSensor from "./classes/TemperatureSensor";
import EnergySensor from "./classes/EnergySensor";
import OccupancySensor from "./classes/OccupancySensor";

const sensor = [
  new TemperatureSensor("temperature_001", "Conference Room A", 22, 3, 3000),
  new TemperatureSensor("temperature_002", "Conference Room b", 21, 4, 3500),
];

const iotSystem = new IotBackend();
sensor.forEach((sensor) => iotSystem.addSensor(sensor));

iotSystem.start();

iotSystem.on("processed", (reading) => {
  console.log(reading);
});


iotSystem.on("alert", ({ message, reading }) => {});
