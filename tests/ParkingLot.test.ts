import { ParkingLot } from "../src/domain/parking/entities/ParkingLot";
import { Car } from "../src/domain/parking/entities/Car";

describe("ParkingLot entity", () => {
    it("allocates nearest free slot", () => {
        const lot = new ParkingLot(2);
        const c1 = new Car("KA-01-HH-1234", "White");
        const c2 = new Car("KA-01-HH-9999", "Black");

        expect(lot.park(c1)).toBe(1);
        expect(lot.park(c2)).toBe(2);
    });

    it("frees KA-01-HH-1234 slot and reuses it", () => {
        const lot = new ParkingLot(2);
        const c1 = new Car("KA-01-HH-1234", "Red");
        const c2 = new Car("KA-01-HH-1235", "Blue");

        lot.park(c1); // slot 1
        lot.park(c2); // slot 2
        lot.leave(1);

        const c3 = new Car("KA-01-HH-1236", "Green");
        expect(lot.park(c3)).toBe(1); // should reuse slot 1
    });

    it("throws if parking lot is full", () => {
        const lot = new ParkingLot(1);
        lot.park(new Car("KA-01-HH-1234", "Red"));
        expect(() => lot.park(new Car("KA-01-HH-1235", "Blue"))).toThrow("Parking lot is full");
    });

    it("returns status correctly", () => {
        const lot = new ParkingLot(2);
        lot.park(new Car("KA-01-HH-1234", "Red"));
        const status = lot.getStatus();
        expect(status).toHaveLength(1);
        expect(status[0].car.registration).toBe("KA-01-HH-1234");
    });

    it("finds by registration and color", () => {
        const lot = new ParkingLot(2);
        lot.park(new Car("KA-01-HH-0000", "White"));
        lot.park(new Car("KA-01-HH-1111", "Black"));

        expect(lot.getSlotNumberForRegistration("KA-01-HH-0000")).toBe(1);
        expect(lot.getRegistrationNumbersForColor("Black")).toContain("KA-01-HH-1111");
    });
});
