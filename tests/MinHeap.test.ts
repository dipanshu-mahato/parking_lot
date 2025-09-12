import { MinHeap } from "../src/utils/MinHeap";

describe("MinHeap", () => {
  it("returns min element", () => {
    const h = new MinHeap();
    h.push(3);
    h.push(1);
    h.push(2);
    expect(h.pop()).toBe(1);
    expect(h.pop()).toBe(2);
  });

  it("throws on empty pop/peek", () => {
    const h = new MinHeap();
    expect(() => h.pop()).toThrow("Empty heap");
    expect(() => h.peek()).toThrow("Empty heap");
  });
});
