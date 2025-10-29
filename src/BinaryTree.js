import { TreeNode } from "./TreeNode.js";

export class BinaryTree {
  constructor() {
    this.root = null;
  }

  // Insertar un valor en el árbol
  insert(value) {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else if (value > current.value) {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      } else {
        return;
      }
    }
  }

  // Buscar un valor en el árbol
  contains(value) {
    let current = this.root;
    while (current) {
      if (value === current.value) return true;
      current = value < current.value ? current.left : current.right;
    }
    return false;
  }

  // Recorridos
  inorder(node = this.root, result = []) {
    if (!node) return result;
    this.inorder(node.left, result);
    result.push(node.value);
    this.inorder(node.right, result);
    return result;
  }

  preorder(node = this.root, result = []) {
    if (!node) return result;
    result.push(node.value);
    this.preorder(node.left, result);
    this.preorder(node.right, result);
    return result;
  }

  postorder(node = this.root, result = []) {
    if (!node) return result;
    this.postorder(node.left, result);
    this.postorder(node.right, result);
    result.push(node.value);
    return result;
  }

  toD3Format(node = this.root) {
    if (!node) return null;
    const d3Node = { name: String(node.value) };
    const children = [];
    if (node.left) children.push(this.toD3Format(node.left));
    if (node.right) children.push(this.toD3Format(node.right));
    if (children.length > 0) d3Node.children = children;
    return d3Node;
  }
}
