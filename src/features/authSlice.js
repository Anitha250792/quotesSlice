import { createSlice } from '@reduxjs/toolkit'


const token = localStorage.getItem('token') || null


const initialState = {
user: token ? { name: 'Demo User' } : null,
token,
loading: false,
error: null
}


const authSlice = createSlice({
name: 'auth',
initialState,
reducers: {
loginStart(state) {
state.loading = true
state.error = null
},
loginSuccess(state, action) {
state.loading = false
state.token = action.payload.token
state.user = { name: action.payload.name }
state.error = null
},
loginFailure(state, action) {
state.loading = false
state.error = action.payload
},
logout(state) {
state.user = null
state.token = null
state.error = null
localStorage.removeItem('token')
}
}
})


export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions
export default authSlice.reducer


// A fake login thunk (simulate API)
export const login = ({ username, password }) => async (dispatch) => {
try {
dispatch(loginStart())
// Simulate network latency
await new Promise((r) => setTimeout(r, 700))


// Very simple demo check
if (username === 'user' && password === '1234') {
const token = 'demo-token-123'
localStorage.setItem('token', token)
dispatch(loginSuccess({ token, name: 'Demo User' }))
return true
} else {
dispatch(loginFailure('Invalid credentials'))
return false
}
} catch (err) {
dispatch(loginFailure('Login failed'))
return false
}
}