class Stack {
  constructor() {
    this.items = [];
  }

  // Agregar libro
  push(element) {
    this.items.push(element);
  }

  // Eliminar libro
  pop() {
    if (this.isEmpty()) return null;
    return this.items.pop();
  }

  // Ver libro sin eliminarlo
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  // Verificar si la pila está vacía
  isEmpty() {
    return this.items.length === 0;
  }

  // Tamaño de la pila
  size() {
    return this.items.length;
  }

  // Obtener todos los libros
  getItems() {
    return [...this.items];
  }
}

export default Stack;
