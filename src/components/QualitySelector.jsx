import { downloadVideo } from "../api";

const QualitySelector = ({ videoInfo, setLoading }) => {

    const { title, videoOptions, audioItag, url } = videoInfo;

    const handleDownload = async (itag) => {
        setLoading(true); // 👈 SPINNER AL INICIAR DESCARGA
        try {
            await downloadVideo(url, itag);
        } finally {
            setLoading(false); // 👈 QUITAR SPINNER DESPUÉS
        }
    };


    return (
        <div>
            <h3>{title}</h3>
            <select id="calidad">
                {videoOptions.map((opt) => (
                    <option key={opt.itag} value={opt.itag}>
                        Video {opt.qualityLabel}
                    </option>
                ))}
                {audioItag && <option value={audioItag}>Solo Audio (MP3)</option>}
            </select>
            <button
                onClick={() =>
                    handleDownload(document.getElementById("calidad").value)
                }
            >
                Descargar
            </button>
        </div>
    )
}

export default QualitySelector