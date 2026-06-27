import AppButton from "../components/features/button/AppButton"
import PhotoCard from "../components/features/photos/photoCard"
import Title from "../components/features/title/title"
import VideoCard from "../components/features/video/videoCard"
import { useState } from "react"
import { useFavouriteStore } from "../store/FavouriteStore"
import { useVideoFavouriteStore } from "../store/videoFavouritestore"

const Favouriites = () => {
    const [activeTab, setActivetab] = useState<"photo" | "video">("photo")

    const { favourites: photoFavourites } = useFavouriteStore()
    const { favourites: videoFavourites } = useVideoFavouriteStore()
    return (
        <section className="container">
            <Title title="Favourites" subtitle="Your Favourite photos and videos all in one place" />
            <div className="mt-5 flex justify-between">
                <div className="flex gap-3 items-center">
                    <AppButton onClick={() => setActivetab("photo")} value="photos" btnText="Photos" className={activeTab === "photo" ? "text-(--green)" : "text-(--black)"} />
                    <AppButton onClick={() => setActivetab("video")} className={activeTab === "video" ? "text-(--green)" : "text-(--black)"} value="videos" btnText="Videos" />
                </div>
                <select className="text-(--black) px-2 border-2 border-(--black) rounded-xl">
                    <option >Recently Added</option>
                    <option >Recently Added</option>
                </select>
            </div>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-25">
                {activeTab === "photo" ? (
                    photoFavourites.map((photo) => (
                        <PhotoCard key={photo.id} image={photo.src.large} photo={photo} />
                    ))
                ) : (
                    videoFavourites.map((video) => (
                        <VideoCard key={video.id} video={video} />
                    ))
                )}

            </div>
        </section>
    )
}

export default Favouriites