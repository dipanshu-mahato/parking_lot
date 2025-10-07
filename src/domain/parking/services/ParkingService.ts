import { ParkingLot } from "../entities/ParkingLot";
import { Car } from "../entities/Car";

export class ParkingService {
  private lot: ParkingLot | null = null;

  createParkingLot(capacity: number): string {
    if (this.lot) throw new Error("Parking lot already created");
    this.lot = new ParkingLot(capacity);
    return `Created a parking lot with ${capacity} slots`;
  }

  park(registration: string, color: string): string {
    this.ensureLot();
    const car = new Car(registration, color);
    const slot = this.lot!.park(car);
    return `Allocated slot number: ${slot}`;
  }

  leave(slot: number): string {
    this.ensureLot();
    this.lot!.leave(slot);
    return `Slot number ${slot} is free`;
  }

  getStatus(): string {
    this.ensureLot();
    const rows = this.lot!.getStatus();
    // if (rows.length === 0) return "Parking lot is empty";

    // calculate column widths

    const slotWidth = Math.max(...rows.map(row => row.slot.toString().length), "Slot No.".length);
    const regWidth = Math.max(...rows.map(row => row.car.registration.length), "Registration No".length);
    const colorWidth = Math.max(...rows.map(row => row.car.color.length), "Colour".length);

    const header =
      "Slot No.".padEnd(slotWidth + 2) +
      "Registration No".padEnd(regWidth + 2) +
      "Colour".padEnd(colorWidth);

    const lines = rows.map(
      row =>
        row.slot.toString().padEnd(slotWidth + 2) +
        row.car.registration.padEnd(regWidth + 2) +
        row.car.color.padEnd(colorWidth)
    );

    return [header, ...lines].join("\n");
  }

  getRegistrationNumbersForColor(color: string): string {
    this.ensureLot();
    const result = this.lot!.getRegistrationNumbersForColor(color);
    return result.length ? result.join(", ") : "";
  }

  getSlotNumbersForColor(color: string): string {
    this.ensureLot();
    const result = this.lot!.getSlotNumbersForColor(color);
    return result.length ? result.join(", ") : "";
  }

  getSlotNumberForRegistration(registration: string): string {
    this.ensureLot();
    const slot = this.lot!.getSlotNumberForRegistration(registration);
    return slot !== null ? slot.toString() : "";
  }

  private ensureLot(): void {
    if (!this.lot) throw new Error("Parking lot not created yet");
  }
}
