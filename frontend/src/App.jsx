import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'


import { Home } from './pages/home.jsx'
import { Menu } from './pages/menu.jsx'
import { About } from './pages/about.jsx'
/*import { Contact } from './pages/contact.jsx'
import { Gallery } from './pages/gallery.jsx' */

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/menu" element={<Menu/>}/>
        <Route path="/about" element={<About/>}/>
        {/*<Route path="/contact" element={<Contact/>}/>
        <Route path="/gallery" element={<Gallery/>}/>   */}
      </Routes>
    </Router>
  )
}

export default App
