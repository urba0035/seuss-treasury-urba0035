import { useEffect, useState } from 'react'

const Quotes = () => {
    const [quotes, setQuotes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch('https://seussology.info/api/quotes/random/10')
            .then((response) => response.json())
            .then((data) => {
                setQuotes(data)
                setLoading(false)
            })
            .catch((error) => {
                console.log(error)
                setError('Could not load quotes right now.')
                setLoading(false)
            })
    }, [])

    return (
        <div>
            <h2>Favorite Quotes</h2>
            <p className="section-note">Ten random lines I liked while browsing Seuss books.</p>

            {loading && <p className="status">Collecting quotes...</p>}
            {!loading && error && <p className="status error">{error}</p>}
            {!loading && !error && quotes.length === 0 && <p className="status">No quotes found.</p>}

            <ul className="quote-list">
                {quotes.map((quote, index) => (
                    <li key={index}>
                        <p>"{quote.text}"</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Quotes
