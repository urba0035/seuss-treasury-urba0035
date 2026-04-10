import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const Books = () => {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch('https://seussology.info/api/books')
            .then((response) => response.json())
            .then((data) => {
                setBooks(data)
                setLoading(false)
            })
            .catch((error) => {
                console.log(error)
                setError('Could not load books right now.')
                setLoading(false)
            })
    },  [])

    return (
        <div>
            <h2>Book Covers</h2>
            <p className="section-note">Click any cover to open notes for that title.</p>

            {loading && <p className="status">Grabbing books...</p>}
            {!loading && error && <p className="status error">{error}</p>}
            {!loading && !error && books.length === 0 && <p className="status">No books found.</p>}

            <div className="books-grid">
                {books.map((book) => (
                    <Link to={`/books/${book.id}`} key={book.id} className="book-card">
                        <img src={book.image} alt={book.title} />
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Books
