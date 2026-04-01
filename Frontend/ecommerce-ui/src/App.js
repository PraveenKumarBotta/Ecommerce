import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth
import Login from "./pages/Login";
import Register from "./pages/Register";
import Users from "./pages/Users";



// User
import Products from "./pages/Products";

import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";





// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Landing />} />

        {/* USER (must login) */}
          <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/products" element={
          <ProtectedRoute><Products /></ProtectedRoute>
        } />

       
        <Route path="/orders" element={
          <ProtectedRoute><Orders /></ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />

        <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />

        {/* ADMIN ONLY */}
       

       
      </Routes>

    </BrowserRouter>
  );
}

export default App;