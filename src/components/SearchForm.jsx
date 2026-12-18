import { useState } from "react"
import { useNavigate } from "react-router"
import { Form } from 'react-bootstrap'


const SearchForm = () => {

    
    const [query, setQuery] = useState('')
    const navigate = useNavigate()

    const handleChange = (e) => {
        setQuery(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!query.trim()) return
        navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }

    return (
        <Form onSubmit={handleSubmit} className="w-100">
            <Form.Control
                type="text"
                placeholder="Inizia la tua ricerca"
                value={query}
                onChange={handleChange}
                className="bg-dark text-white border-0 rounded-pill"
            />
        </Form>

    )
}


export default SearchForm