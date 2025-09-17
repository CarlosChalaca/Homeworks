class DNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

export class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null; 
  }

  append(value) {
    const newNode = new DNode(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.current = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
  }

  goNext() {
    if (this.current && this.current.next) {
      this.current = this.current.next;
    }
    return this.current.value;
  }

  goPrev() {
    if (this.current && this.current.prev) {
      this.current = this.current.prev;
    }
    return this.current.value;
  }

  getCurrent() {
    return this.current ? this.current.value : null;
  }
}
