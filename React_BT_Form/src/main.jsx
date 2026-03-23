import React from 'react' 
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux' 
import { store } from './Redux/StoreRedux' 
import Home from './Pages/Home'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <Home />
    </Provider>
  </React.StrictMode>
)