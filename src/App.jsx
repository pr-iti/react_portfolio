import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const themes = ['dark', 'light', 'ocean', 'sunset'];
    setTheme(prev => themes[(themes.indexOf(prev) + 1) % themes.length]);
  };

  return (
    <Routes>
      <Route path="/" element={<Home toggleTheme={toggleTheme} theme={theme} setTheme={setTheme} />} />
      <Route path="/home" element={<Home toggleTheme={toggleTheme} theme={theme} setTheme={setTheme} />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  )
}

export default App
