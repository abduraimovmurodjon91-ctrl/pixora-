import { CirclePlus, Download, Heart } from "lucide-react"
import type { Photo } from "../../../types/photo.types"
import { useFavouriteStore } from "../../../store/FavouriteStore"
import { usedownload } from "../../../hook/useDowload"
import { memo } from "react"
import { useAuthStore } from "../../../store/useAuthStore"

const PhotoCard = ({ image, photo, }: { image: string, photo: Photo }) => {
    const { downloading, download } = usedownload()
    const { isFavourite, } = useFavouriteStore()
    const isFav = useFavouriteStore((state) => state.favourites.some((f) => f.id === photo.id))
    const toggleFavourites = useFavouriteStore((state) => state.toggleFavourites)
    const { user } = useAuthStore()

    return (
        <div className="group h-100 w-80  xl:aspect-square xl:w-full xl:h-full relative overflow-hidden">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
            <img className="w-full  h-full object-cover rounded-xl " src={image} alt="" />
            <span className={`${isFavourite(photo.id) ? "text-red-500" : "text-white"} absolute bottom-4 text-(--white) duration-300 left-3 opacity-0 group-hover:opacity-100`}><Heart fill={isFav ? "red" : "none"} onClick={() => user && toggleFavourites(user?.uid, photo)} /></span>
            <span>{downloading && <p>Yuklanmoqda...</p>}</span>
            <span onClick={() => download(photo.src.large, `photo-${photo.id}.jpg`)} className="absolute bottom-4 text-white duration-300 right-13 opacity-0 group-hover:opacity-100"><Download /></span>
            <span className="absolute bottom-4  text-white duration-300 right-3 opacity-0 group-hover:opacity-100"><CirclePlus /></span>
        </div>
    )
}

export default memo(PhotoCard)