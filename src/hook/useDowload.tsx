import { useState } from "react";
export const usedownload = () => {
    const [downloading, setDowload] = useState<boolean>(false)
    const download = async (url: string, filename: string) => {
        setDowload(true)
        try {
            const res = await fetch(url);
            const blob = await res.blob();
            const blobUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = filename;
            link.click();

            URL.revokeObjectURL(blobUrl);
        } catch (err) {
            console.log(err);
        }
        finally {
            setDowload(false)
        }
    };

    return { downloading, download }
}