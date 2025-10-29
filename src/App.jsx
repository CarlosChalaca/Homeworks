import React, { useState, useMemo } from "react";
import Tree from "react-d3-tree";
import { BinaryTree } from "./BinaryTree";

function App() {
  // Crear árbol
  const tree = useMemo(() => {
    const t = new BinaryTree();
    const values = [8, 3, 10, 1, 6, 14, 4, 7, 13];
    values.forEach(v => t.insert(v));
    console.log("InOrder:", t.inorder());
    console.log("PreOrder:", t.preorder());
    console.log("PostOrder:", t.postorder());
    return t;
  }, []);

  const treeData = tree.toD3Format();

  // Estados para búsqueda
  const [searchValue, setSearchValue] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    if (searchValue === "") {
      setResult("Por favor ingresa un número.");
      return;
    }
    const found = tree.contains(Number(searchValue));
    setResult(found ? `El valor ${searchValue} SÍ está en el árbol. ✅ ` : `El valor ${searchValue} NO está en el árbol. ❌`);
  };

  return (
    <div>
      <div>
        <h2>Binary Tree - Challenge 14</h2>
        <input
          type="number"
          placeholder="Ingresa un número"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button onClick={handleSearch}>Buscar</button>
        {result && <p>{result}</p>}
      </div>

      <div style={{ width: "100vw", height: "85vh" }}>
        <Tree
          data={treeData}
          orientation="vertical"
          translate={{ x: window.innerWidth / 2, y: 100 }}
        />
      </div>
    </div>
  );
}

export default App;

