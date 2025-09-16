// src/features/quotesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchRandomQuote = createAsyncThunk(
  'quotes/fetchRandom',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch('https://api.quotable.io/random')
      if (!res.ok) throw new Error(`Network response was not ok: ${res.status}`)
      const data = await res.json()
      return data
    } catch (err) {
      console.error(err)
      return rejectWithValue(err.message)
    }
  }
)

const quotesSlice = createSlice({
  name: 'quotes',
  initialState: {
    quote: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandomQuote.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRandomQuote.fulfilled, (state, action) => {
        state.loading = false
        state.quote = action.payload
      })
      .addCase(fetchRandomQuote.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Failed to fetch quote'
      })
  }
})

export default quotesSlice.reducer
