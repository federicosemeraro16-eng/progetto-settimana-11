import { Outlet } from "react-router"
import Aside from "./Aside"
import { Row, Col, Container } from 'react-bootstrap'



const Layout = () => {
    return (
        <Container fluid className="p-0">
            <Row className="g-0">
                <Col xs={2} className="position-sticky top-0 vh-100">
                    <Aside />
                </Col>
                <Col xs={10} className="p-4">
                    <Outlet />
                </Col>
            </Row>
        </Container>

    )



}



export default Layout