
/**
 * Min-Heap implementation to manage free parking slots efficiently.
 * This allows us to always allocate the lowest numbered available slot.
 * 
 * Time Complexity:
 * - Insertion: O(log n)
 * - Deletion: O(log n)
 * - Peek (get min): O(1)
 * 
 * Space Complexity: O(n)
 * - n = number of slots
 * 
 */
class MinHeap {
  private heap: Array<number> = [];

  /**
   * @param value number to be added to the heap
   */
  push(value: number) {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }

  /**
   * @returns the minimum value (root) from the heap
   * @throws Error if the heap is empty
   */
  pop(): number {
    if (this.isEmpty()) throw new Error("Empty heap");

    const min = this.heap[0];
    const end = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = end;
      this.bubbleDown(0);
    }
    return min;
  }
  private bubbleUp(index: number) { // TC: O(log n)
    const element = this.heap[index];
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      const parent = this.heap[parentIndex];
      if (element >= parent) break;
      this.heap[parentIndex] = element;
      this.heap[index] = parent;
      index = parentIndex;
    }
  }
  private bubbleDown(index: number) { // TC: O(log n)
    const length = this.heap.length;
    const element = this.heap[index];
    while (true) {
      let leftChildIndex = 2 * index + 1
      let rightChildIndex = 2 * index + 2
      let leftChild, rightChild;
      let swap = null;

      if (leftChildIndex < length) {
        leftChild = this.heap[leftChildIndex];
        if (leftChild < element) {
          swap = leftChildIndex;
        }
      }
      if (rightChildIndex < length) {
        rightChild = this.heap[rightChildIndex];
        if (
          (swap === null && rightChild < element) ||
          (swap !== null && rightChild < leftChild!)
        ) {
          swap = rightChildIndex;
        }
      }
      if (swap === null) break;
      this.heap[index] = this.heap[swap];
      this.heap[swap] = element;
      index = swap;
    }
  }

  /**
   * @returns the minimum value (root) from the heap without removing it
   * @throws Error if the heap is empty
   */
  peek(): number {
    if (this.isEmpty()) throw new Error("Empty heap");
    return this.heap[0];
  }

  /**
   * @returns true if the heap is empty, false otherwise
   */
  isEmpty(): boolean {
    return this.heap.length === 0;
  }
}

export { MinHeap };