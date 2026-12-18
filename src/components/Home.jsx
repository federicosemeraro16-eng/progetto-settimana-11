import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Row, Col, Spinner, Alert } from "react-bootstrap"
import { fetchHome } from "../redux/homeSlice"
import SongCard from "./SongCard"

const Home = () => {
  const dispatch = useDispatch()
  const { sections, isLoading, errore } = useSelector((state) => state.home)

  useEffect(() => {
    if (sections.length === 0) dispatch(fetchHome())
  }, [dispatch, sections.length])

  if (isLoading) return <Spinner animation="border" />
  if (errore) return <Alert variant="danger">{errore}</Alert>

  return (
    <>
      {sections.map((section) => (
        <section key={section.title} className="mb-5">
          <h3 className="mb-3 text-capitalize">{section.title}</h3>
          <Row>
            {section.songs.map((song) => (
              <Col key={song.id} xs={6} md={4} lg={2}>
                <SongCard song={song} />
              </Col>
            ))}
          </Row>
        </section>
      ))}
    </>
  )
}

export default Home