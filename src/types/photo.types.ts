export interface Photo {
    id: number
    src: {
        large: string
        medium: string
        small: string
        original: string
        value:string
    }
    alt: string
    photographer: string
}
