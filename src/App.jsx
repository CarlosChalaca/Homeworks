import React, { useEffect, useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { createAppStore, addPost, pushNotification, popNotification, enqueue, dequeue, saveState, loadState, setPosts, setNotifications, setQueue } from "./Store/store";
import { v4 as uuid } from "uuid";
import Login from "./Login";
import Register from "./Register";

function MainApp() {
  const dispatch = useDispatch();
  const posts = useSelector(s => s.posts);
  const notifs = useSelector(s => s.notifications);
  const dmQueue = useSelector(s => s.dmQueue);
  const [user, setUser] = useState(null);
  const [postText, setPostText] = useState("");
  const [notifText, setNotifText] = useState("");
  const [dmText, setDmText] = useState("");

  useEffect(() => {
    loadState().then(data => {
      if (data) {
        dispatch(setPosts(data.posts || []));
        dispatch(setNotifications(data.notifications || []));
        dispatch(setQueue(data.dmQueue || []));
      }
    });
  }, [dispatch]);

  useEffect(() => {
    const current = { posts, notifications: notifs, dmQueue };
    saveState(current);
  }, [posts, notifs, dmQueue]);

  return (
    <div>
      <h2>Red Social UAO - Parcial 2 edya</h2>
      <p>Notificaciones pendientes: <b>{notifs.length}</b></p>
      <Register />
      <Login setUser={setUser} />

      <hr />
      <h3>Publicaciones</h3>
      <input value={postText} onChange={e => setPostText(e.target.value)} placeholder="Escribe tu post..." />
      <button onClick={() => { if (postText) { dispatch(addPost({ id: uuid(), text: postText })); setPostText(""); } }}>Publicar</button>
      <ul>{posts.map(p => <li key={p.id}>{p.text}</li>)}</ul>

      <hr />
      <h3>Notificaciones</h3>
      <input value={notifText} onChange={e => setNotifText(e.target.value)} placeholder="Nueva notificación..." />
      <button onClick={() => { if (notifText) { dispatch(pushNotification({ id: uuid(), text: notifText })); setNotifText(""); } }}>Push</button>
      <button onClick={() => dispatch(popNotification())}>Pop</button>
      <ul>{[...notifs].reverse().map(n => <li key={n.id}>{n.text}</li>)}</ul>

      <hr />
      <h3>Mensajes directos</h3>
      <input value={dmText} onChange={e => setDmText(e.target.value)} placeholder="Nuevo mensaje..." />
      <button onClick={() => { if (dmText) { dispatch(enqueue({ id: uuid(), text: dmText })); setDmText(""); } }}>Encolar</button>
      <button onClick={() => dispatch(dequeue())}>Desencolar</button>
      <ol>{dmQueue.map(d => <li key={d.id}>{d.text}</li>)}</ol>
    </div>
  );
}

const store = createAppStore();

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}
