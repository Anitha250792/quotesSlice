import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Quotes from './pages/Quotes'
import ProtectedRoute from './routes/ProtectedRoute'


export default function App() {
return (
<div className="min-h-screen flex flex-col">
<Navbar />
<main className="flex-1 py-8">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/quotes" element={<ProtectedRoute><Quotes /></ProtectedRoute>} />
</Routes>
</main>
</div>
)
}