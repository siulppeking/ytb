import { useState } from "react";
import { getVideoInfo } from "../api";

const VideoForm = ({ setVideoInfo, setLoading }) => {

    const [url, setUrl] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!url) return alert("Ingresa un enlace válido de YouTube");

        try {
            setLoading(true); // 👈 ACTIVAMOS SPINNER
            const info = await getVideoInfo(url);
            setVideoInfo({ ...info, url });
        } catch (err) {
            alert("No se pudo obtener la información del video");
        } finally {
            setLoading(false); // 👈 DESACTIVAMOS SPINNER
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Pega el enlace de YouTube"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />
            <button type="submit">Obtener calidades</button>
        </form>
    )
}

export default VideoForm