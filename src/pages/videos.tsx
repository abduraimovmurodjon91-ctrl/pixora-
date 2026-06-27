import { useQuery } from "@tanstack/react-query"
import AppButton from "../components/features/button/AppButton"
import Title from "../components/features/title/title"
import VideoCard from "../components/features/video/videoCard"
import { useSearchStore } from "../store/searchStore"
import { type VideoAPI } from "../types/video.types"
import useDebounce from "../hook/useDebounce"
import { useCallback } from "react"
const Videos = () => {
    const { query } = useSearchStore()
    const { setQuery } = useSearchStore()
    const debounceSearch = useDebounce(query, 500)
    const categories = [
        { label: "All", value: "all" },
        { label: "Nature", value: "nature" },
        { label: "Travel", value: "travel" },
        { label: "Technology", value: "technology" },
        { label: "Cars", value: "cars" },
        { label: "People", value: "people" },
        { label: "Cinematic", value: "cinematic" },
        { label: "4k", value: "4k" },
        { label: "Drone", value: "drone" }
    ]

    const fetchVideos = async (): Promise<VideoAPI[]> => {
        const res = await fetch(`https://api.pexels.com/videos/search?query=${query}&per_page=20`, {
            headers: {
                Authorization: import.meta.env.VITE_PEXELS_API_KEY
            }
        })
        const data = await res.json()
        return data.videos
    }

    const { data: videos, isLoading, error } = useQuery<VideoAPI[]>({
        queryKey: ["videos", debounceSearch],
        queryFn: fetchVideos,
        staleTime: 1000 * 60 * 5,
        retry: 2
    })
    if (error) return <h1 className="text-red-500">error</h1>

    const handleCallBack = useCallback((value: string) => {
        setQuery(value)
    }, [setQuery])

    return (
        <section className="container relative">
            <Title title="Videos" subtitle="Discover and dowload high quality videos" />
            <div className="mt-5 flex justify-between">
                <div className="gap-4 hidden lg:flex overflow-x-auto scrollbar-hide horizontal-scroll">
                    {categories.map((cat) => (
                        <AppButton value={cat.value} key={cat.value} onClick={handleCallBack} className={`${query === cat.value ? "bg-(--green) text-(--white)" : "text-(--black)"}`} btnText={cat.label} />
                    ))}
                </div>
                <div className="absolute lg:hidden">
                    <select onChange={(e) => setQuery(e.target.value)} value={query} className="rounded-xl text-(--black) px-2 py-2 border-2 border-(--black) shadow-xl">
                        {categories.map((cat) => (
                            <option className="text-black" value={cat.value}>{cat.label}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 mt-15 lg:mt-10 gap-25 ">
                {isLoading ? (
                    Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="animate-pulse h-100 w-80  xl:aspect-square xl:w-full xl:h-full bg-gray-300"></div>
                    ))
                ) : (
                    videos?.map((vid: VideoAPI) => (
                        <VideoCard key={vid.id} video={vid}  />
                    ))
                )}
            </div>
        </section>
    )
}

export default Videos