import './App.css'
import Downloader from './components/Downloader'
import Uploader from './components/Uploader'
import { useEffect, useState } from "react";
import { getOrCreateUserId } from "./utils/userId";
import cutout_thumbnail from "./assets/images/voicevault_tn_cutout.png"

function App() {
    const [uploaded, setUploaded] = useState(true)
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const id = getOrCreateUserId();
        setUserId(id);
    }, []);

// TODO: Create the Downloader page or component -> Done
// TODO: Connect the app to AWS using API Gateway -> Done
// TODO: Test its functionality -> Done
// TODO: Fix the Lambda code header for Uploader -> Done
// TODO: New plan: generate the files into each user's folder, so that multiple users can use the web app at the same time -> Done
// TODO: Add time out so that after a period of time not using the web app, the function will automatically delete the users' resource -> Done

// TODO: Fix the frontend so that the Downloader won't fetch on mount, but fetch when there are files. -> Done
// TODO: Clean the code
// TODO: Clean the code
// TODO: Clean the code

    return (
        <div className="background">
            <div style={{height: "230px"}}>
                <img src={cutout_thumbnail} alt="web-app-title" style={{height: "100%", width: "100%", objectFit: "cover"}}/>
            </div>
            <h4 style={{margin: "15px 0 30px 0", color: "#CBD5E1"}}>Turn your text files into audio</h4>
            <Uploader setUploaded={setUploaded} userId={userId}/>
            <Downloader uploaded={uploaded} userId={userId}/>
            <div></div>
        </div>
    )
}

export default App
