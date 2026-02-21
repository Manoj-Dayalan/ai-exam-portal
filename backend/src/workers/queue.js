class InMemoryQueue {
  constructor() {
    this.items = [];
    this.processing = false;
  }
  enqueue(item) {
    this.items.push(item);
  }
  dequeue() {
    return this.items.shift();
  }
  size() {
    return this.items.length;
  }
}

const defaultQueue = new InMemoryQueue();
module.exports = defaultQueue;
