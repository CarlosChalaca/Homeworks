import React, { useEffect, useState } from "react";

const IMAGES_KEY = "parcial1_images_v1";
const FILTER_KEY = "parcial1_filter_v1";

function App() {
  const [images, setImages] = useState([]);
  const [idInput, setIdInput] = useState("");
  const [titleInput, setTitleInput] = useState("");
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    // Cargar imagenes
    const raw = localStorage.getItem(IMAGES_KEY);
    const all = raw ? JSON.parse(raw) : defaultImages();
    // Cargar filtro
    const savedFilter = localStorage.getItem(FILTER_KEY) || "";
    setSearchInput(savedFilter);
    if (savedFilter.trim() === "") {
      setImages(all);
    } else {
      const filtered = all.filter((img) =>
        img.title.toLowerCase().includes(savedFilter.toLowerCase())
      );
      setImages(filtered);
    }
  }, []);

  function defaultImages() {
    // Lista por defecto
    const list = [
      { id: 10, title: "Bosque", url: "https://picsum.photos/id/10/200/300" },
      { id: 15, title: "Cascada", url: "https://picsum.photos/id/15/200/300" },
      { id: 20, title: "Escritorio", url: "https://picsum.photos/id/20/200/300" },
    ];

    if (!localStorage.getItem(IMAGES_KEY)) {
      localStorage.setItem(IMAGES_KEY, JSON.stringify(list));
    }
    return list;
  }

  const handleAddImage = (e) => {
    e.preventDefault();
    // Validaciones
    const parsedId = Number(idInput);
    if (!Number.isInteger(parsedId) || parsedId < 0) {
      alert("El ID debe ser un número entero no negativo.");
      return;
    }
    if (titleInput.trim() === "") {
      alert("El título no puede estar vacío.");
      return;
    }

    const url = `https://picsum.photos/id/${parsedId}/200/300`;
    // Construir objeto
    const newObj = { id: parsedId, title: titleInput.trim(), url };
    // Leer lista
    const raw = localStorage.getItem(IMAGES_KEY);
    const all = raw ? JSON.parse(raw) : [];

    const existsIndex = all.findIndex((it) => it.id === parsedId);
    if (existsIndex !== -1) {

      all[existsIndex] = newObj;
    } else {
      all.push(newObj);
    }
    localStorage.setItem(IMAGES_KEY, JSON.stringify(all));
    // Refrescar
    window.location.reload();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Guardar el filtro y refrescar
    localStorage.setItem(FILTER_KEY, searchInput.trim());
    window.location.reload();
  };

  const handleClearFilter = () => {
    localStorage.removeItem(FILTER_KEY);
    window.location.reload();
  };

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Parcial 1 - Estructuras de datos 2</h1>

      <section style={{ marginBottom: 20, padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
        <h2>Agregar una imagen</h2>
        <form onSubmit={handleAddImage} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <label>
            ID:
            <input
              type="number"
              value={idInput}
              onChange={(e) => setIdInput(e.target.value)}
              required
              style={{ marginLeft: 6 }}
            />
          </label>
          <label>
            Título:
            <input
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              required
              style={{ marginLeft: 6 }}
            />
          </label>
          <button type="submit">Agregar y refrescar</button>
        </form>
        <small style={{ color: "#555" }}>
          La imagen se obtiene desde: <code>https://picsum.photos/id/&lt;ID&gt;/200/300</code>
        </small>
      </section>

      <section style={{ marginBottom: 20, padding: 12, border: "1px solid #eee", borderRadius: 8 }}>
        <h2>Buscar por titulo</h2>
        <form onSubmit={handleSearchSubmit} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="text"
            placeholder="Escribe un título y presiona buscar"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit">Buscar y refrescar</button>
          <button type="button" onClick={handleClearFilter}>Limpiar filtro</button>
        </form>
        <small style={{ color: "#555" }}>
          Despues de buscar se guarda el filtro y la pagina se refresca mostrando las imagenes filtradas.
        </small>
      </section>

      <section>
        <h2>Imagenes ({images.length})</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {images.map((img) => (
            <div key={img.id} style={{ width: 200, border: "1px solid #ddd", padding: 6, borderRadius: 6 }}>
              <img src={img.url} alt={img.title} style={{ width: "100%", height: "auto", display: "block", borderRadius: 4 }} />
              <div style={{ marginTop: 6 }}>
                <strong>{img.title}</strong>
                <div style={{ fontSize: 12, color: "#666" }}>ID: {img.id}</div>
              </div>
            </div>
          ))}
          {images.length === 0 && <p>No hay imágenes para mostrar con el filtro actual.</p>}
        </div>
      </section>
    </div>
  );
}

export default App;
