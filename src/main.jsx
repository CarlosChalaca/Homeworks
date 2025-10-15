import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { createAppStore, loadState, saveState } from "./Store/store";
import './index.css'

async function init() {
  const preloaded = await loadState();

  const store = createAppStore(preloaded || undefined);

  let firstLoad = true;

  store.subscribe(() => {
    if (firstLoad) {
      firstLoad = false;
      return; 
    }
    const current = store.getState();
    saveState(current);
  });

  ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}

init();
