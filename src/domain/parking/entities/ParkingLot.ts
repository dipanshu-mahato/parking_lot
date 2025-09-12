import { Car } from "./Car";
import { MinHeap } from "../../../utils/MinHeap";

/**
 * Represents a parking lot with a fixed number of slots.
 * Each slot can hold one car.
 * Provides methods to park and leave cars, and query the status of the parking lot.
 */
class ParkingLot {
  private slots = new Map<number, Car>();
  private freeSlots: MinHeap;

  /**
   * @param size number of slots in the parking lot
   */
  constructor(private size: number) {
    if (size <= 0) throw new Error("Cannot be Zero");

    this.freeSlots = new MinHeap();
    for (let i = 1; i <= this.size; i++) {
      this.freeSlots.push(i);
    }
  }

  /**
   * Parks a car in the parking lot.
   * @param car Car to be parked
   * @returns slot number where the car is parked
   * @throws Error if the parking lot is full or the car is already parked
   */
  park(car: Car): number {
    if (this.freeSlots.isEmpty()) {
      throw new Error("Parking lot is full");
    }

    // Check if the car is already parked
    for (let [_, parkedCar] of this.slots) {
      if (parkedCar.isEqual(car)) {
        throw new Error("Car is already parked");
      }
    }

    const slot = this.freeSlots.pop();
    this.slots.set(slot, car);
    return slot;
  }

  /**
   * Empties a slot in the parking lot.
   * @param slot slot number to be freed
   * @returns void if the slot is successfully freed
   * @throws Error if the slot is already empty or invalid
   */
  leave(slot: number): void {
    if (this.slots.size === 0 || !this.slots.has(slot))
      throw new Error("Slot is already empty");

    this.slots.delete(slot);
    this.freeSlots.push(slot);
  }

  /**
   * Query: Gets the current status of the parking lot.
   * @returns Array of objects containing slot number and the car parked in that slot
   * @example [{ slot: 1, car: Car }, { slot: 3, car: Car }, ...]
   * @throws Error if the parking lot is empty
   */
  getStatus(): Array<{ slot: number; car: Car }> {
    return Array.from(this.slots.entries())
      .sort(([a], [b]) => a - b)
      .map(([slot, car]) => ({ slot, car }));
  }

  /**
   * Query: slot numbers of cars with given color.
   * @param color color of the cars to search for
   * @returns Array of slot numbers where cars of the given color are parked
   * @example [1, 3, 5]
   */
  getSlotNumbersForColor(color: string): Array<number> {
    return Array.from(this.slots.entries())
      .filter(([_, car]) => car.isEqualColor(color))
      .map(([slot]) => slot);
  }

  /**
   * Query: slot number of car with given registration number.
   * @param registration registration number of the car to search for
   * @returns slot number where the car with the given registration number is parked
   * @example 1, 3, null, etc.
   */
  getSlotNumberForRegistration(registration: string): number | null {
    for (let [slot, car] of this.slots.entries()) {
      if (car.isEqualRegistration(registration)) return slot;
    }
    return null;
  }

  /**
   * Query: registration numbers of cars with given color.
   * @param color color of the cars to search for
   * @returns Array of registration numbers of cars with the given color
   * @example ["KA-01-HH-1234", "KA-01-HH-9999", ...]
   */
  getRegistrationNumbersForColor(color: string): Array<string> {
    return Array.from(this.slots.values())
      .filter((car) => car.isEqualColor(color))
      .map((car) => car.registration);
  }
}

export { ParkingLot };