import { Link } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { toggleLike } from "../redux/likedSlice"
import { playQueue } from '../redux/playerSlice'

const SongCard = ({ song, queue, index }) => {
  const dispatch = useDispatch()
  const isLiked = useSelector((state) => state.liked.some((item) => item.id === song.id))

  return (
    <div className="song-card mb-4">
      <img src={song.album.cover_medium} alt={song.title} className="song-cover w-100 rounded" onClick={() => dispatch(playQueue({ queue, index }))} />
      <p className="mb-0 mt-2 fw-bold text-truncate">{song.title}</p>
      <div className="d-flex gap-3 align-items-center">
        <Link to={`/artista/${song.artist.name}`} className="text-secondary text-decoration-none fs-6">
          {song.artist.name}
        </Link>
        <button
          className="btn btn-link p-0 text-success"
          onClick={() => dispatch(toggleLike(song))}
          aria-label={isLiked ? "Togli dai preferiti" : "Aggiungi ai preferiti"}
        >
          {isLiked ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
    </div>
  )
}

export default SongCard