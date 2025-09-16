import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRandomQuote } from '../features/quotesSlice'
import Loader from '../components/Loader'


export default function Quotes() {
const dispatch = useDispatch()
const { quote, loading, error } = useSelector((s) => s.quotes)


useEffect(() => {
dispatch(fetchRandomQuote())
}, [dispatch])


const handleNew = () => dispatch(fetchRandomQuote())


return (
<div className="max-w-3xl mx-auto mt-8">
<div className="bg-white p-6 shadow rounded">
<h2 className="text-xl font-semibold">Random Quote</h2>


{loading && <Loader />}


{error && (
<div className="mt-4 text-red-600">Error: {String(error)}</div>
)}


{quote && (
<div className="mt-4">
<blockquote className="text-lg italic">“{quote.content}”</blockquote>
<p className="mt-2 text-sm text-gray-600">— {quote.author}</p>
</div>
)}


<div className="mt-6 flex gap-3">
<button onClick={handleNew} className="px-4 py-2 rounded bg-indigo-600 text-white">New Quote</button>
</div>
</div>
</div>
)
}