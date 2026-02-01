import { useState } from "react";
import txtDoc from "../assets/images/document.png";

// TODO: Add try-catch for error cases => Done
// TODO: Add checking function and alert for when users try to upload non-".txt" files => Done
// TODO: Test the functions after connecting to AWS API Gateway => Done

// TODO: Understand key concepts
// TODO: Clean code

const UPLOAD_URL = `${import.meta.env.VITE_VOICE_VAULT_URL}/upload-url`;

function Uploader(props) {
    const [files, setFiles] = useState([]);
    const [nonTextFilesAlert, setNonTextFilesAlert] = useState(false);

    const handleDrop = (e) => {
        e.preventDefault();
        setFiles(prevArray => [...prevArray,...Array.from(e.dataTransfer.files)]);
        setNonTextFilesAlert(prev => prev ? false : prev);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleFileChange = (e) => {
        if (!e.target.files) return;
        setFiles(prevArray => [...prevArray,...Array.from(e.target.files)]);
        setNonTextFilesAlert(prev => prev ? false : prev);
    };

    const handleUpload = async () => {
        props.setUploaded(prev => !prev)
        try {
            // Check files' type before fetching
            for (const file of files) {
                if (!file.name.endsWith(".txt")) {
                    setNonTextFilesAlert(true);
                    setFiles([]);
                    return;
                }
            }
            // Get presigned URLs from Lambda
            const response = await fetch(UPLOAD_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    files: files.map(f => ({
                        filename: `${props.userId}/${f.name}`,
                        contentType: f.type || 'text/plain'
                    }))
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to get upload URLs');
            }

            // Upload each file directly to S3
            const uploadPromises = data.uploads.map(async (upload, index) => {
                try {
                    const file = files[index];
                    const s3Response = await fetch(upload.uploadUrl, {
                        method: 'PUT',
                        body: file,
                        headers: {
                            'Content-Type': file.type || 'text/plain'
                        }
                    });

                    if (!s3Response.ok) {
                        throw new Error('S3 upload failed');
                    }
                } catch (error) {
                    console.log("Upload Promise Error:", error)
                }
            });

            await Promise.all(uploadPromises);

            // Clear files and refresh audio list after a delay
            setTimeout(() => {
                setFiles([]);
            }, 4500);

        } catch (error) {
            console.error('Upload error:', error);
            alert(`Upload failed: ${error.message}`);
        }
    };

    return (
        <div className="uploader">
            <h4 style={{marginBottom: "10px", textAlign: "left"}}>Text Files</h4>
            <label 
                htmlFor="addFiles" 
                className="addFiles"
                style={{width: "fit-content", alignSelf: "center"}}
            >
                {files.length ? "Add more files" : "Choose file"}
            </label>
            <input
                id="addFiles"
                style={{display: "none"}}
                type="file"
                multiple
                onChange={handleFileChange}
                className="addFiles"
            />
            {nonTextFilesAlert && <b style={{fontStyle: "italic", fontSize: "20px", marginTop: "15px", color: "#DC2626"}}>Please upload text files (.txt) only.</b>}
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",   
                    justifyContent: "center",
                    alignItems: "center",
                    border: "2px dashed #CBD5E1",
                    borderRadius: "10px",
                    margin: "20px 0 20px 0",
                    textAlign: "center",
                    cursor: "pointer",
                }}
            >
                {files.length ? 
                    <>
                        <ul style={{flex: 1, margin: "40px 0 40px 0",width: "100%", maxHeight: "400px", overflowY: "scroll",}}>
                            {files.map((file, idx) => (
                                <li key={idx} style={{color: "#F1F5F9"}}>{file.name}</li>
                            ))}
                        </ul>
                        <p style={{marginBottom: "5px", fontSize: "20px", fontStyle: "italic", opacity: 0.7}}>Continue dragging & dropping to add more files</p>
                    </> : 
                    <div style={{flex: 1, justifyContent: "center", alignContent: "center", opacity: 0.7}}>
                        <img src={txtDoc} alt="loading..." style={{height: "100px", width: "100px", marginBottom: "20px"}}/>
                        <p><b>Drag & drop files here</b></p>
                    </div>
                }
            </div>
            
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "20px",
                justifyContent: "center"
            }}>
                <button 
                    onClick={() => setFiles([])} 
                    disabled={files.length === 0} 
                    style={{
                        backgroundColor: "#A78BFA",
                        padding: "15px", 
                        borderRadius: "5px", 
                        fontSize: "15px",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                    }}
                >
                    Clear
                </button>
                <button 
                    onClick={handleUpload} 
                    disabled={files.length === 0}
                    style={{
                        backgroundColor: "#A78BFA",
                        padding: "15px", 
                        borderRadius: "5px", 
                        fontSize: "15px",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                    }}
                >
                    Upload Files
                </button>
            </div>
        </div>
    );
}

export default Uploader;
