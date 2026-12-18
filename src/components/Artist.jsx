import { useParams } from "react-router"
import { Row, Col, Spinner, Alert } from "react-bootstrap"
import { useGetArtistSongsQuery } from "../redux/deezerApi"
import SongCard from "./SongCard"

const Artist = () => {
  const { nome } = useParams()
  const { data = [], isLoading, error } = useGetArtistSongsQuery(nome)

  const artistSongs = data.filter(
    (song) => song.artist.name.toLowerCase() === nome.toLowerCase()
  )

  if (isLoading) return <Spinner animation="border" />
  if (error) return <Alert variant="danger">Errore nel caricamento dell'artista.</Alert>

  return (
    <>
      <h2 className="mb-4">{nome}</h2>
      {artistSongs.length === 0 ? (
        <p>Nessun brano trovato per questo artista.</p>
      ) : (
        <Row>
          {artistSongs.map((song, index, list) => (
            <Col key={song.id} xs={6} md={4} lg={3}>
              <SongCard song={song} queue={list} index={index} />
            </Col>
          ))}
        </Row>
      )}
    </>
  )
}

export default Artist