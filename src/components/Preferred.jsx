import { useDispatch, useSelector } from "react-redux"
import { Row, Col, Button } from 'react-bootstrap'
import { clearLiked } from "../redux/likedSlice"
import SongCard from "./SongCard"
import { playQueue } from "../redux/playerSlice"




// faccio una funzione per formattare la data 
const formatDuration = (totalseconds) => {
    const minutes = Math.floor(totalseconds / 60)
    const seconds = totalseconds % 60
    return `${minutes} min ${seconds}s `
}




const Preferred = () => {
    // inizializzo il dispatch e use selector
    const dispatch = useDispatch()
    const liked = useSelector((state) => state.liked)
    const totalDuration = liked.reduce((sum, song) => sum + song.duration, 0)




    // se non ci sono preferiti mostro messaggio di errore
    if (liked.length === 0) {
        return <p>Non hai ancora brani preferiti. Clicca il cuore su un brano per aggiungerlo</p>
    }
    return (
        <>

            <h2>Preferiti</h2>
            <p className="text-secondary"> {liked.length} brani · {formatDuration(totalDuration)} </p>
            <Button variant="outline-light" className="mb-4" onClick={() => dispatch(clearLiked())}>Svuota</Button>
            <Button variant="success" className="mb-4 ms-4" onClick={() => dispatch(playQueue({ queue: liked, index: 0 }))}>
                Riproduci tutti
            </Button>
            <Row>
                {liked.map((song, index, list) => (
                    <Col key={song.id} xs={6} md={4} lg={2}>
                        <SongCard song={song} index={index} queue={list} />
                    </Col>
                ))}
            </Row>
        </>

    )
}


export default Preferred