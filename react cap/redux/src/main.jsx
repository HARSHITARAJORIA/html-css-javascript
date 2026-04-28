
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App.jsx'
import store from './store/Store.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
</Provider>
  //provider is a component it gives the access to all components
  // it makes the store availabel to all the components
)


