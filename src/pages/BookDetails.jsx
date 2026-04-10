import { useEffect, useState } from 'react'
import { useParams } from 'react-router'

const BookDetails = () => {
    const { id } = useParams()
    const [book, setBook] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch(`https://seussology.info/api/books/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setBook(data)
                setLoading(false)
            })
            .catch((error) => {
                console.log(error)
                setError('Could not load this book right now.')
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <p className="status">Opening book notes...</p>
    }

    if (error) {
        return <p className="status error">{error}</p>
    }

    return (
        <div className="details">
            {book && (
                <>
                    <h2>{book.title}</h2>
                    <p className="section-note">Cover + summary pulled from the Seussology API.</p>
                    <img src={book.image} alt={book.title} />
                    <p>{book.description}</p>
                </>
            )}
        </div>
    )
}

export default BookDetails
