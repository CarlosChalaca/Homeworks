import { configureStore, createSlice } from "@reduxjs/toolkit";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../Firebase/config";

const postsSlice = createSlice({
  name: "posts",
  initialState: [],
  reducers: {
    addPost: (state, action) => { state.unshift(action.payload); },
    setPosts: (_, action) => action.payload,
  },
});

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: [],
  reducers: {
    pushNotification: (state, action) => { state.push(action.payload); },
    popNotification: (state) => { state.pop(); },
    setNotifications: (_, action) => action.payload,
  },
});

const dmQueueSlice = createSlice({
  name: "dmQueue",
  initialState: [],
  reducers: {
    enqueue: (state, action) => { state.push(action.payload); },
    dequeue: (state) => { state.shift(); },
    setQueue: (_, action) => action.payload,
  },
});

export const { addPost, setPosts } = postsSlice.actions;
export const { pushNotification, popNotification, setNotifications } = notificationsSlice.actions;
export const { enqueue, dequeue, setQueue } = dmQueueSlice.actions;

export async function saveState(state) {
  try {
    const data = {
      posts: state.posts,
      notifications: state.notifications,
      dmQueue: state.dmQueue,
    };
    await setDoc(doc(db, "estadoApp", "global"), data);
  } catch (error) {
    console.error("Error guardando estado:", error);
  }
}

export async function loadState() {
  try {
    const snap = await getDoc(doc(db, "estadoApp", "global"));
    if (snap.exists()) {
      return snap.data();
    } else {
      return { posts: [], notifications: [], dmQueue: [] };
    }
  } catch (error) {
    console.error("Error cargando estado:", error);
    return { posts: [], notifications: [], dmQueue: [] };
  }
}

export function createAppStore(preloadedState) {
  return configureStore({
    reducer: {
      posts: postsSlice.reducer,
      notifications: notificationsSlice.reducer,
      dmQueue: dmQueueSlice.reducer,
    },
    preloadedState,
  });
}
