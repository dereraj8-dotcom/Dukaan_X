import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './Components/Navbar';
import Main from './Components/Main';
import Footer from './Components/Footer';
// import Home from './Components/Home';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './Components/AppRoutes';
import UserProvider from './Components/UserProvider';

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <BrowserRouter>
   <UserProvider>
   <Navbar/>
   <AppRoutes/>
   <Footer/>
   </UserProvider>
   </BrowserRouter>
   </>
  )
}

export default App
