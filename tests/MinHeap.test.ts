import { MinHeap } from "../src/utils/MinHeap";

describe("MinHeap", () => {

  it("returns min element in correct order", () => {
    const h = new MinHeap();
    h.push(3);
    h.push(1);
    h.push(2);
    expect(h.pop()).toBe(1);
    expect(h.pop()).toBe(2);
    expect(h.pop()).toBe(3);
    expect(h.isEmpty()).toBe(true);
  });

  it("peek returns min without removing it", () => {
    const h = new MinHeap();
    h.push(5);
    h.push(3);
    expect(h.peek()).toBe(3);
    expect(h.peek()).toBe(3); // peek multiple times
    expect(h.pop()).toBe(3);
    expect(h.peek()).toBe(5);
  });

  it("handles single element heap", () => {
    const h = new MinHeap();
    h.push(42);
    expect(h.peek()).toBe(42);
    expect(h.pop()).toBe(42);
    expect(h.isEmpty()).toBe(true);
  });

  it("handles duplicate values", () => {
    const h = new MinHeap();
    h.push(2);
    h.push(2);
    h.push(1);
    expect(h.pop()).toBe(1);
    expect(h.pop()).toBe(2);
    expect(h.pop()).toBe(2);
    expect(h.isEmpty()).toBe(true);
  });

  it("throws on empty pop and peek", () => {
    const h = new MinHeap();
    expect(() => h.pop()).toThrow("Empty heap");
    expect(() => h.peek()).toThrow("Empty heap");
  });

  it("maintains heap property after multiple operations", () => {
    const h = new MinHeap();
    h.push(10);
    h.push(4);
    h.push(15);
    h.push(20);
    h.push(0);
    expect(h.pop()).toBe(0);
    h.push(2);
    expect(h.pop()).toBe(2);
    expect(h.pop()).toBe(4);
    expect(h.pop()).toBe(10);
    expect(h.pop()).toBe(15);
    expect(h.pop()).toBe(20);
    expect(h.isEmpty()).toBe(true);
  });

});

describe("MinHeap- Stress Tests", () => {

  it("maintains min-heap property with random inserts", () => {
    const h = new MinHeap();
    const arr = Array.from({ length: 10000 }, () => Math.floor(Math.random() * 1000));
    
    arr.forEach(num => h.push(num));

    // Pop all elements and ensure sorted order
    const popped: number[] = [];
    while (!h.isEmpty()) {
      popped.push(h.pop());
    }

    const sorted = [...arr].sort((a, b) => a - b);
    expect(popped).toEqual(sorted);
  });

  it("handles random push/pop interleaving", () => {
    const h = new MinHeap();
    const arr: number[] = [];

    for (let i = 0; i < 500; i++) {
      const num = Math.floor(Math.random() * 1000);
      h.push(num);
      arr.push(num);

      // occasionally pop
      if (i % 5 === 0 && !h.isEmpty()) {
        const minHeapPop = h.pop();
        const minArr = Math.min(...arr);
        arr.splice(arr.indexOf(minArr), 1);
        expect(minHeapPop).toBe(minArr);
      }
    }

    // pop remaining elements
    const remaining: number[] = [];
    while (!h.isEmpty()) {
      remaining.push(h.pop());
    }
    expect(remaining).toEqual(arr.sort((a, b) => a - b));
  });
});
