import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useSearchParams } from "react-router"
import { fetchSearch } from "../redux/searchSlice"
import { Row, Col, Spinner, Alert,ButtonGroup,Button } from 'react-bootstrap'
import SongCard from "./SongCard"


const Search = () => {

    const [searchParams] = useSearchParams()
    const q = searchParams.get('q') || ""
    const [sortBy, setSortBy] = useState(null)


    const dispatch = useDispatch()
    const { results, isLoading, errore } = useSelector((state) => state.search)


    useEffect(() => {
        if (!q) return
        const promise = dispatch(fetchSearch(q))
        return () => promise.abort()
    }, [q, dispatch])



    const sortElement = (order) => {
        if (order === 'title') {
            return results.toSorted((a, b) => a.title.localeCompare(b.title))
        } else if (order === 'duration') {
            return results.toSorted((a, b) => a.duration - b.duration)
        } else {
            return results
        }

    }

    return (
        <>
            <h2 className="mb-4">Risultati per “{q}”</h2>

            {isLoading && <Spinner animation="border" />}
            {errore && <Alert variant="danger">{errore}</Alert>}
            {!isLoading && !errore && results.length === 0 && <p>Nessun brano trovato.</p>}
            <ButtonGroup className="mb-4">
                <Button variant={sortBy === null ? "light" : "outline-light"} onClick={() => setSortBy(null)}>Rilevanza</Button>
                <Button variant={sortBy === "title" ? "light" : "outline-light"} onClick={() => setSortBy("title")}>Titolo</Button>
                <Button variant={sortBy === "duration" ? "light" : "outline-light"} onClick={() => setSortBy("duration")}>Durata</Button>
            </ButtonGroup>

            <Row>
                {sortElement(sortBy).map((song, index, list) => (
                    <Col key={song.id} xs={6} md={4} lg={3}>
                        <SongCard song={song} queue={list} index={index} />
                    </Col>
                ))}
            </Row>
        </>
    )
}
export default Search