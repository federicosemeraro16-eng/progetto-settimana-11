import { Container, Nav, Navbar, Badge } from "react-bootstrap"
import { NavLink } from "react-router"
import { useSelector } from "react-redux"
import SearchForm from "./SearchForm"



const Aside = () => {

 
    const likedCount = useSelector((state) => state.liked.length)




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
                

                <SearchForm />


            </Navbar>
        </Container>

    )
}

export default Aside