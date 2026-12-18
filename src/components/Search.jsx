import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useSearchParams } from "react-router"
import { fetchSearch } from "../redux/searchSlice"
import { Row, Col, Spinner, Alert } from 'react-bootstrap'
import SongCard from "./SongCard"

const Search = () => {

    const [searchParams] = useSearchParams()
    const q = searchParams.get('q') || ""


    const dispatch = useDispatch()
    const { results, isLoading, errore } = useSelector((state) => state.search)


    useEffect(() => {
        if (!q) return
        const promise = dispatch(fetchSearch(q))
        return () => promise.abort()
    }, [q, dispatch])

    return (
        <>
            <h2 className="mb-4">Risultati per “{q}”</h2>

            {isLoading && <Spinner animation="border" />}
            {errore && <Alert variant="danger">{errore}</Alert>}
            {!isLoading && !errore && results.length === 0 && <p>Nessun brano trovato.</p>}

            <Row>
                {results.map((song) => (
                    <Col key={song.id} xs={6} md={4} lg={3}>
                        <SongCard song={song} />
                    </Col>
                ))}
            </Row>
        </>
    )
}
export default Search