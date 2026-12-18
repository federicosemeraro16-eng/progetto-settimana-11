import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Row, Col, Spinner, Alert } from "react-bootstrap"
import { fetchHome } from "../redux/homeSlice"
import SongCard from "./SongCard"

const Home = () => {
  const dispatch = useDispatch()
  const { sections, isLoading, errore } = useSelector((state) => state.home)
  const recent = useSelector((state) => state.recent)


  useEffect(() => {
    if (sections.length === 0) dispatch(fetchHome())
  }, [dispatch, sections.length])

  if (isLoading) return <Spinner animation="border" />
  if (errore) return <Alert variant="danger">{errore}</Alert>

  return (
    <>
      {recent.length > 0 && (
        <section className="mb-5">
          <h3 className="mb-3">Ascoltati di recente</h3>
          <Row>
            {recent.map((song, index, list) => (
              <Col key={song.id} xs={6} md={4} lg={2}>
                <SongCard song={song} queue={list} index={index} />
              </Col>
            ))}
          </Row>
        </section>)}
      {sections.map((section) => (
        <section key={section.title} className="mb-5">
          <h3 className="mb-3 text-capitalize">{section.title}</h3>
          <Row>
            {section.songs.map((song, index, list) => (
              <Col key={song.id} xs={6} md={4} lg={3}>
                <SongCard song={song} queue={list} index={index} />
              </Col>
            ))}
          </Row>
        </section>
      ))}
    </>
  )
}

export default Home