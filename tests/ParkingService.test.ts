import { ParkingService } from "../src/domain/parking/services/ParkingService";

describe("ParkingService", () => {
  it("should not allow commands before creating lot", () => {
    const service = new ParkingService();
    expect(() => service.getStatus()).toThrow("Parking lot not created yet");
  });

  it("formats status nicely", () => {
    const service = new ParkingService();
    service.createParkingLot(2);
    service.park("KA-01-HH-1234", "White");
    const output = service.getStatus();
    expect(output).toContain("Slot No.");
    expect(output).toContain("KA-01-HH-1234");
  });
});
