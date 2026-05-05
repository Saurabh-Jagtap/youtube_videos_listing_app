import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [videos, setVideos] = useState([])

  async function fetchVideos() {
    const url = "https://api.freeapi.app/api/v1/public/youtube/videos";
    const options = { method: "GET", headers: { accept: "application/json" } }
    try {
      const response = await fetch(url, options)
      const data = await response.json()
      setVideos(data.data.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchVideos();
  }, [])

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo">
          <span className="play-icon">▶</span>
          <h1>Premium Video</h1>
        </div>
      </header>

      <main className="content">
        <div className="video-grid">
          {videos.map((video, index) => (
            <div key={index} className="video-card" style={{ "--delay": `${index * 0.1}s` }}>
              <div className="thumbnail-container">
                <img 
                  src={video.items.snippet.thumbnails.medium.url} 
                  alt={video.items.snippet.title} 
                  className="thumbnail"
                />
              </div>
              <div className="video-info">
                <h3 className="video-title">{video.items.snippet.title}</h3>
                <p className="video-description">{video.items.snippet.description}</p>
                <div className="video-stats">
                  <span>{parseInt(video.items.statistics.viewCount).toLocaleString()} views</span>
                  <span className="dot">•</span>
                  <span>{parseInt(video.items.statistics.likeCount).toLocaleString()} likes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App