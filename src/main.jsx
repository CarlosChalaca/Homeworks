import ReactDOM from 'react-dom/client'
import './index.css'
import { Registro } from './App'
import { Provider } from 'react-redux'
import { store } from './Store/store.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Registro />
  </Provider>
)
