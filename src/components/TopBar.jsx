import { Container, Navbar, Nav, Badge } from 'react-bootstrap'
import { NavLink } from 'react-router'
import { useSelector } from 'react-redux'
import SearchForm from './SearchForm'



const TopBar = () => {

    const likedCount = useSelector((state) => state.liked.length)
    const lastQuery = useSelector((state) => state.search.lastQuery)
    return (
        <Container fluid>
            <Navbar data-bs-theme="dark" className="align-items-center p-0">
                <Navbar.Brand as={NavLink} to="/">
                    <img src="/logo.png" alt="Logo-Spotify" width={100} />
                </Navbar.Brand>

                <Nav>
                    <Nav.Link as={NavLink} to="/" className="fw-bold">Home</Nav.Link>
                    <Nav.Link as={NavLink} to="/preferred" className="fw-bold">Preferiti {likedCount > 0 && <Badge bg="success" className="ms-2" pill>{likedCount}</Badge>} </Nav.Link>
                    {lastQuery && (
                        <Nav.Link as={NavLink} to={`/search?q=${encodeURIComponent(lastQuery)}`} className="fw-bold">
                            Risultati di ricerca
                        </Nav.Link>)}
                </Nav>

                <SearchForm />


            </Navbar>
        </Container>

    )
}



export default TopBar