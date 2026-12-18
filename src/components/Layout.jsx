import { Outlet } from "react-router"
import Aside from "./Aside"
import { Row, Col, Container } from 'react-bootstrap'
import TopBar from "./TopBar"
import Player from "./player"
import { useSelector } from "react-redux"



const Layout = () => {
    const hasPlayer = useSelector((state) => state.player.currentIndex >= 0)

    return (
        <Container fluid className={`p-0 ${hasPlayer ? "with-player" : ""}`}>
            <div className="underPx">
                <TopBar />
            </div>
            <Row className="g-0">
                <Player />
                <Col xs={2} className="overPx position-sticky top-0 vh-100">
                    <Aside />
                </Col>
                <Col className="p-4">
                    <Outlet />
                </Col>
            </Row>
        </Container>

    )



}



export default Layout