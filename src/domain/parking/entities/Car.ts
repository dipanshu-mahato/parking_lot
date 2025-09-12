export class Car {
  constructor(
    readonly registration: string, // grain
    readonly color: string
  ) {
    this.registration=registration.toUpperCase();
    this.color=color.toLowerCase();
  }

  toString(): string {
    return `${this.registration} (${this.color})`;
  }
  isEqual(other: Car): boolean {
    return this.registration === other.registration;
  }
  isEqualRegistration(registration: string): boolean {
    return this.registration === registration;
  }
  isEqualColor(color: string): boolean {
    return this.color === color.toLowerCase();
  }
}
