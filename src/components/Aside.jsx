import { useState } from "react"
import { Container, Nav, Navbar, Form, Badge } from "react-bootstrap"
import { NavLink, useNavigate } from "react-router"
import { useSelector } from "react-redux"



const Aside = () => {

    const [query, setQuery] = useState('')
    const navigate = useNavigate()
    const likedCount = useSelector((state) => state.liked.length)

    const handleChange = (e) => {
        setQuery(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!query.trim()) return
        navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }


    return (
        <Container as="aside" fluid className="bg-black text-white vh-100 p-3">
            <Navbar data-bs-theme="dark" className="flex-column align-items-start p-0">
                <Navbar.Brand as={NavLink} to="/" className="mb-4">
                    <img src="/logo.png" alt="Logo-Spotify" className="img-fluid" />
                </Navbar.Brand>

                <Nav className="flex-column w-100 mb-4">
                    <Nav.Link as={NavLink} to="/" className="fw-bold">Home</Nav.Link>
                    <Nav.Link as={NavLink} to="/preferred" className="fw-bold">Preferiti {likedCount > 0 && <Badge bg="success" className="ms-2" pill>{likedCount}</Badge>} </Nav.Link>
                </Nav>

                <Form onSubmit={handleSubmit} className="w-100">
                    <Form.Control
                        type="text"
                        placeholder="Inizia la tua ricerca"
                        value={query}
                        onChange={handleChange}
                        className="bg-dark text-white border-0 rounded-pill"
                    />
                </Form>
            </Navbar>
        </Container>

    )
}

export default Aside