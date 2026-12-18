import { useDispatch, useSelector } from "react-redux"
import AudioPlayer from "react-h5-audio-player"
import { nextSong, previousSong } from "../redux/playerSlice"

const Player = () => {
  const dispatch = useDispatch()
  const { queue, currentIndex } = useSelector((state) => state.player)
  const currentSong = queue[currentIndex]

  if (!currentSong) return null

  return (
    <div className="player-bar d-flex align-items-center gap-3 px-3">
      <img src={currentSong.album.cover_small} alt={currentSong.title} className="rounded" />
      <div className="player-info">
        <p className="mb-0 fw-bold text-truncate">{currentSong.title}</p>
        <p className="mb-0 text-secondary text-truncate">{currentSong.artist.name}</p>
      </div>
      <AudioPlayer
        className="flex-grow-1"
        src={currentSong.preview}
        autoPlay
        autoPlayAfterSrcChange
        showSkipControls
        showJumpControls={false}
        onClickNext={() => dispatch(nextSong())}
        onClickPrevious={() => dispatch(previousSong())}
        onEnded={() => dispatch(nextSong())}
      />
    </div>
  )
}

export default Player