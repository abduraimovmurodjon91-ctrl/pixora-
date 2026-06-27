import Title from "../components/features/title/title"
import PhotoCard from "../components/features/photos/photoCard"
import { useSearchStore } from "../store/searchStore"
import { useQuery } from "@tanstack/react-query"
import AppButton from "../components/features/button/AppButton"
import { type Photo } from "../types/photo.types"
import useDebounce from "../hook/useDebounce"
import { useCallback } from "react"

const categories = [
    { label: "All", value: "", },
    { label: "Cars", value: "cars", },
    { label: "Nature", value: "nature", },
    { label: "Architecture", value: "architecture", },
    { label: "Technology", value: "technology", },
    { label: "Space", value: "space", },
    { label: "Animal", value: "animal", },
]

const Photos = () => {
    const { query } = useSearchStore()
    const { setQuery } = useSearchStore()
    const debounseSearch = useDebounce(query, 500)

    const searchPhotos = async (query: string, perPage: number = 20): Promise<Photo[]> => {
        const res = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=${perPage}`, {
            headers: {
                Authorization: import.meta.env.VITE_PEXELS_API_KEY
            }
        })
        const data = await res.json()
        return data.photos
    }
    const { data, isLoading, error } = useQuery<Photo[]>({
        queryKey: ["photos", debounseSearch],
        queryFn: () => searchPhotos(debounseSearch, 20)
    })
    if (error) return <h1>error</h1>

    const handleCategoryClick = useCallback((value: string) => {
        setQuery(value)
    }, [setQuery])

    return (
        <section className="container overflow-hidden relative">
            <Title title="Photos" subtitle="Discovery and dowload high quality photos" />
            <div className="flex justify-between mt-5 ">
                <div className="hidden lg:flex gap-3">
                    {categories.map((cat) => (
                        <AppButton className={`${query === cat.value ? "text-(--white) bg-(--green)" : "text-(--black)"}`} value={cat.value} onClick={handleCategoryClick} key={cat.value} btnText={cat.label} />
                    ))}
                </div>
                <select value={query} onChange={(e) => setQuery(e.target.value)} className="rounded-xl lg:hidden absolute text-(--black) border-2 border-(--black) px-2 py-2 shadow-xl">
                    {categories.map((cat) => (
                        <option className="text-black" value={cat.value}>{cat.label}</option>
                    ))}
                </select>
            </div>
            <div className="mt-15 lg:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 flex-wrap">
                {isLoading ? (
                    Array.from({ length: 30 }).map((_, i) => (
                        <div key={i} className="animate-pulse bg-gray-300 roundex-xl h-100 w-80  lg:aspect-square lg:h-full lg:w-full"></div>
                    ))
                ) : (
                    data?.map((photo: Photo) => (
                        <PhotoCard key={photo.id} image={photo.src.large} photo={photo} />
                    ))
                )}
            </div>
        </section>
    )
}

export default Photos