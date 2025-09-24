import { useState } from "react";
import Stack from "./Stack";

const stack = new Stack();

// Mock data
stack.push({ name: "Don Quijote de la Mancha", isbn: "9788420479873", author: "Miguel de Cervantes", editorial: "Real Academia Española" });
stack.push({ name: "Cien años de soledad", isbn: "9788437604947", author: "Gabriel García Márquez", editorial: "Ediciones Cátedra" });

function App() {
  const [books, setBooks] = useState(stack.getItems());
  const [form, setForm] = useState({ name: "", isbn: "", author: "", editorial: "" });

  // Manejar cambios
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Agregar libro
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.isbn || !form.author || !form.editorial) return;

    stack.push({ ...form });
    setBooks(stack.getItems());
    setForm({ name: "", isbn: "", author: "", editorial: "" });
  };

  // Quitar libro
  const handlePop = () => {
    stack.pop();
    setBooks(stack.getItems());
  };

  return (
    <div>
      <h1>Stack of books - Challenge 08</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre del libro"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="isbn"
          placeholder="ISBN"
          value={form.isbn}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Autor"
          value={form.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="editorial"
          placeholder="Editorial"
          value={form.editorial}
          onChange={handleChange}
        />

        <button type="submit">
        + Agregar Libro
        </button>
        
        <button onClick={handlePop}>
        - Quitar último libro
        </button>
      </form>

      <div>
        <h2>Libros en la Pila:</h2>
        {books.length === 0 ? (
          <p>La pila está vacía</p>
        ) : (
          <ul>
            {books
              .map((book, index) => (
                <li key={index}>
                  <strong>{book.name}</strong> — {book.author} ({book.editorial}) [ISBN: {book.isbn}]
                </li>
              ))
              .reverse()}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
