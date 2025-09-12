import { App } from "../src/index";

describe("App query commands", () => {
  let app: App;

  beforeEach(() => {
    app = new App();
    app.execute("create_parking_lot 3");
    app.execute("park KA-01-HH-1234 White");
    app.execute("park KA-01-HH-9999 Black");
    app.execute("park KA-02-BB-0001 White");
  });

  it("returns registration numbers for cars with given colour", () => {
    const out = app.execute("registration_numbers_for_cars_with_colour White");
    expect(out).toContain("KA-01-HH-1234");
    expect(out).toContain("KA-02-BB-0001");
  });

  it("returns slot numbers for cars with given colour", () => {
    const out = app.execute("slot_numbers_for_cars_with_colour White");
    // first and third slots should be White
    expect(out).toBe("1, 3");
  });

  it("returns slot number for given registration", () => {
    const out = app.execute("slot_number_for_registration_number KA-01-HH-9999");
    expect(out).toBe("2");
  });

  it("returns empty string when colour does not exist", () => {
    const out = app.execute("registration_numbers_for_cars_with_colour Green");
    expect(out).toBe("");
  });

  it("returns empty string when registration does not exist", () => {
    const out = app.execute("slot_number_for_registration_number random-sequence");
    expect(out).toBe("");
  });

  it("throws error on unknown command", () => {
    expect(() => app.execute("random-unkwon-command")).toThrow("Unknown command");
  });
});
