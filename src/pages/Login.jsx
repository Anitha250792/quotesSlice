import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../features/authSlice'
import { useNavigate } from 'react-router-dom'


export default function Login() {
const [username, setUsername] = useState('user')
const [password, setPassword] = useState('1234')
const dispatch = useDispatch()
const auth = useSelector((s) => s.auth)
const navigate = useNavigate()


const handleSubmit = async (e) => {
e.preventDefault()
const ok = await dispatch(login({ username, password }))
// login thunk returns true/false
if (ok) navigate('/')
}


return (
<div className="max-w-md mx-auto mt-12 bg-white shadow rounded p-6">
<h2 className="text-2xl font-semibold mb-4">Login</h2>
<form onSubmit={handleSubmit} className="space-y-3">
<div>
<label className="block text-sm text-gray-600">Username</label>
<input value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
</div>
<div>
<label className="block text-sm text-gray-600">Password</label>
<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
</div>
{auth.error && <div className="text-red-600">{auth.error}</div>}
<div>
<button disabled={auth.loading} className="w-full py-2 rounded bg-blue-600 text-white">
{auth.loading ? 'Logging in...' : 'Login'}
</button>
</div>
</form>
<p className="mt-4 text-sm text-gray-500">Use <code>user</code> / <code>1234</code> to login (demo)</p>
</div>
)
}