import React from 'react'
import ReactDOM from 'react-dom/client'

// Components
import App from './App'
import StarWarsAPIContextProvider from './context/StarWarsAPIContext'


ReactDOM.createRoot(document.getElementById('root')).render(
        <StarWarsAPIContextProvider>
            <App />
        </StarWarsAPIContextProvider> 
)