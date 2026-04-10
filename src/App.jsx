import { Routes, Route, Link, Navigate } from 'react-router'
import './App.css'
import Books from './pages/Books'
import BookDetails from './pages/BookDetails'
import Quotes from './pages/Quotes'

const App = () => {
    return (
        <div className="app">
            <header className="hero">
                <h1>Dr. Seuss Reading Shelf</h1>
                <p className="hero-sub">A small class project exploring books and quotes from Dr. Seuss.</p>
            </header>

            <nav className="nav">
                <Link to="/books">Book Covers</Link>
                <Link to="/quotes">Favorite Quotes</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Navigate to="/books" />} />
                <Route path="/books" element={<Books />} />
                <Route path="/books/:id" element={<BookDetails />} />
                <Route path="/quotes" element={<Quotes />} />
            </Routes>
        </div>
    )
}

export default App
