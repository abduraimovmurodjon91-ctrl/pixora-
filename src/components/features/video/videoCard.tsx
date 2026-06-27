import { CirclePlus, Download, Heart, Pause, Play } from "lucide-react"
import type { VideoAPI } from "../../../types/video.types"
import { useState, memo } from "react"
import { usedownload } from "../../../hook/useDowload"
import { useVideoFavouriteStore } from "../../../store/videoFavouritestore"
import { useAuthStore } from "../../../store/useAuthStore"

const VideoCard = ({ video }: { video: VideoAPI }) => {
  const { downloading, download } = usedownload()
  const [play, setPlay] = useState<boolean>(false)
  const {user} = useAuthStore()

  const isFav = useVideoFavouriteStore((state) => state.favourites.some((f) => f.id === video.id))
  const toggleFavourites = useVideoFavouriteStore((state) => state.toggleFavourites)

  return (
    <div className="group h-100 w-80 xl:aspect-square xl:w-full xl:h-full relative">
      <video
        className="w-full h-full rounded-t-xl object-cover"
        muted loop
        onMouseEnter={(e) => e.currentTarget.play()}
        onMouseLeave={(e) => e.currentTarget.pause()}
        src={video.video_files[0].link}
      />
      <p className="absolute top-2 right-2 text-(--white) text-xs bg-(--black)/60 px-2 py-1 rounded">
        {video.duration}s
      </p>
      <button
        className="absolute opacity-0 transition-opacity group-hover:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-(--white) bg-(--black)/70 rounded-full w-12 h-12 flex items-center justify-center"
        onClick={() => setPlay(!play)}
      >
        {play ? <Pause fill="white" /> : <Play fill="white" />}
      </button>
      <div className="bg-(--black)/80 rounded-b-xl">
        <div className="flex justify-between px-4 py-4 items-center">
          <div>
            <h1 className="text-(--white) font-medium text-lg">{video.user.name}</h1>
          </div>
          <div className="text-(--white) flex gap-3">
            <Heart
              onClick={() => user && toggleFavourites(user?.uid, video)}
              className={isFav ? "text-red-500" : "text-(--white)"}
              fill={isFav ? "red" : "none"}
            />
            <Download onClick={() => download(video.video_files[0].link, `video-${video.id}.mp4`)} />
            {downloading && <span>loading...</span>}
            <CirclePlus />
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(VideoCard)