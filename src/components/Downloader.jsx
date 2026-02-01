import { useEffect, useState, useRef } from 'react';
import reload from "../assets/images/rotate-left.png";
import loadingGif from "../assets/images/loading.gif";
import musicAlt from "../assets/images/music-alt.png";
import downLd from "../assets/images/download.png";

const GET_DOWNLOADS_URL = `${import.meta.env.VITE_VOICE_VAULT_URL}/download-url`;

export default function Downloader(props) {
    const [audios, setAudios] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!props.userId){
            return;
        }
        setLoading(true);
        const timer = setTimeout(fetchAudioFiles, 4000)
        return () => {
            clearTimeout(timer)
        }
    }, [props.uploaded])

    const fetchAudioFiles = async () => {
        setLoading(prev => prev ? prev : true);
        try {
            const response = await fetch(GET_DOWNLOADS_URL,{
                method: 'GET',
                headers: {'xUserId': `${props.userId}`}
            });
            const data = await response.json();

            if (response.ok) {
                setAudios(data.files || []);
            } else {
                throw new Error(data.error || 'Failed to fetch audio files');
            }
        } catch (error) {
            console.error('Fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async (file) => {
        try {
            // Open the presigned URL in a new tab to download
            window.open(file.downloadUrl, '_blank');
        } catch (error) {
            console.error('Download error:', error);
            alert('Failed to download file');
        }
    };
    return (
        <div className="downloader">
            <div style={{display: "flex", flexDirection: "row", justifyContent: "space-between"}}>
                <h4 style={{textAlign: "left", marginBottom: "20px"}}>Audio Files</h4>
                <img src={reload} alt="press-to-reload" title='Press to Reload' onClick={fetchAudioFiles} style={{height: "30px", cursor: "pointer"}}/>
            </div>
            {loading ? 
                (
                    <div style={{flex: 1, justifyContent: "center", alignContent: "center"}}>
                        <img src={loadingGif} alt="loading..." style={{height: "120px", width: "120px"}}/>
                    </div>
                ) :
                (
                    audios.length ?
                        (
                            <ul>
                                {audios.map((audio, index) => (
                                    <li style={{margin: "17px", display:"flex", width: "100%"}} key={index}>
                                        <p style={{flex: 1, textAlign: "left", color: "#F1F5F9"}}>{audio.filename}</p>
                                        <button onClick={() => {handleDownload(audio)}} style={{cursor: "pointer", padding: "7px", borderRadius: "7px", backgroundColor: "#3B82F6"}}>
                                            <img src={downLd} alt="download-button" style={{height: "20px"}}/>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div style={{flex: 1, justifyContent: "center", alignContent: "center", opacity: 0.7}}>
                                <img src={musicAlt} alt="music-alt-icon" style={{height: "100px", width: "100px", marginBottom: "20px"}}/>
                                <p><b>No audio files to display</b></p>
                                <p style={{fontSize: "smaller"}}><i>(Press reload if needed)</i></p>
                            </div>
                        )
                )
            }
        </div>
    )
}
