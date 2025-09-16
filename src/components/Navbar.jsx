import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/authSlice'


export default function Navbar() {
const token = useSelector((s) => s.auth.token)
const dispatch = useDispatch()
const nav = useNavigate()


const handleLogout = () => {
dispatch(logout())
nav('/login')
}


return (
<nav className="bg-white border-b">
<div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
<div className="flex items-center gap-4">
<Link to="/" className="font-semibold text-lg">QuoteApp</Link>
<Link to="/quotes" className="text-sm text-gray-600 hover:underline">Random Quote</Link>
</div>
<div>
{token ? (
<button onClick={handleLogout} className="px-3 py-1 rounded bg-red-500 text-white text-sm">Logout</button>
) : (
<Link to="/login" className="px-3 py-1 rounded bg-blue-600 text-white text-sm">Login</Link>
)}
</div>
</div>
</nav>
)
}