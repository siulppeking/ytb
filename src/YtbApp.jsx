import { useState } from "react";
import VideoForm from "./components/VideoForm";
import QualitySelector from "./components/QualitySelector";

const YtbApp = () => {

    const [videoInfo, setVideoInfo] = useState(null);
    const [loading, setLoading] = useState(false);

    return (
        <div>
      <h1>Descargar YouTube</h1>

      {/* Pasamos setLoading a VideoForm */}
      <VideoForm setVideoInfo={setVideoInfo} setLoading={setLoading} />

      {loading && (
        <div style={{ marginTop: "20px" }}>
          <div className="spinner" />
          <p>Cargando información del video...</p>
        </div>
      )}

      {!loading && videoInfo && (
        <QualitySelector videoInfo={videoInfo} setLoading={setLoading} />
      )}
    </div>
    )
}

export default YtbApp