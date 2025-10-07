import { App } from "../src/index";

describe("App integration", () => {
  it("runs create, park, leave, status", () => {
    const app = new App();
    expect(app.execute("create_parking_lot 2")).toMatch("Created a parking lot");
    expect(app.execute("park KA-01-HH-1234 White")).toMatch("Allocated slot number: 1");
    expect(app.execute("park KA-01-HH-9999 Black")).toMatch("Allocated slot number: 2");
    expect(app.execute("leave 1")).toMatch("Slot number 1 is free");
    expect(app.execute("status")).toContain("Slot No.");
  });
});
