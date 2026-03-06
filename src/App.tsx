import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './routes'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}

export default App
