import { collection, getDocs, doc, updateDoc, deleteDoc, addDoc, query, orderBy } from "firebase/firestore";
import { db } from "../Firebase/config";
import { setItems } from "./FirebaseSlice";

// Leer documentos ordenados por nombre 
export const getItems = () => {
  return async (dispatch) => {
    const q = query(collection(db, "usuarios"), orderBy("nombre", "asc"));
    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    dispatch(setItems(data));
  };
};

// Actualizar documento
export const updateItem = (id, nuevoNombre) => {
  return async (dispatch) => {
    const ref = doc(db, "usuarios", id);
    await updateDoc(ref, { nombre: nuevoNombre });
    dispatch(getItems());
  };
};

// Eliminar documento
export const deleteItem = (id) => {
  return async (dispatch) => {
    const ref = doc(db, "usuarios", id);
    await deleteDoc(ref);
    dispatch(getItems());
  };
};

// Agregar nuevo documento
export const addItem = (nombre, edad) => {
  return async (dispatch) => {
    if (!nombre || !edad) return;
    await addDoc(collection(db, "usuarios"), { nombre, edad: Number(edad) });
    dispatch(getItems());
  };
};
