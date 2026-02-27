import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="*" element={<Navigate to="/Login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
