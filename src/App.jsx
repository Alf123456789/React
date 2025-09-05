import { useState, useEffect } from 'react'
import './App.css'

function App() {
  9m84FqaiKZzyRD6JStol3lecW4fD0ENJnMLNWvuNiaiMEoqcrZCon4UN
  const API_KEY = '9m84FqaiKZzyRD6JStol3lecW4fD0ENJnMLNWvuNiaiMEoqcrZCon4UN_QU'
  const [images, setImages] = useState([])
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState('nature')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchImages(searchQuery)
  }, [searchQuery])

  const fetchImages = async (query) => {
    setIsLoading(true)
    try {
      const response = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=10`, {
        headers: {
          'Authorization': API_KEY
        }
      })
      
      const data = await response.json()
      setImages(data.photos || [])
      setSelectedImageIndex(0)
    } catch (error) {
      console.error('Error fetching images:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSidebarClick = (index) => {
    setSelectedImageIndex(index)
  }

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const query = e.target.search.value
    if (query) {
      setSearchQuery(query)
    }
  }

  if (isLoading) {
    return <div className="loading">Caricamento immagini...</div>
  }

  if (images.length === 0) {
    return (
      <div>
        <div className="search-container">
          <form onSubmit={handleSearchSubmit}>
            <input 
              type="text" 
              name="search" 
              placeholder="Cerca immagini..." 
              defaultValue={searchQuery}
            />
            <button type="submit">Cerca</button>
          </form>
        </div>
        <div className="no-images">Nessuna immagine trovata. Prova un'altra ricerca.</div>
      </div>
    )
  }

  const selectedImage = images[selectedImageIndex]

  return (
    <div className="app">
      <div className="search-container">
        <form onSubmit={handleSearchSubmit}>
          <input 
            type="text" 
            name="search" 
            placeholder="Cerca immagini..." 
            defaultValue={searchQuery}
          />
          <button type="submit">Cerca</button>
        </form>
      </div>
      
      <div className="gallery-container">
        <div className="sidebar">
          {images.map((image, index) => (
            <button
              key={image.id}
              className={index === selectedImageIndex ? 'active' : ''}
              onClick={() => handleSidebarClick(index)}
            >
              Image {index + 1}
            </button>
          ))}
        </div>

        <div className="main-content">
          <div className="main-image-container">
            <div className="photographer-info">
              Foto di <a href={selectedImage.photographer_url} target="_blank">{selectedImage.photographer}</a>
            </div>
            <img 
              src={selectedImage.src.large} 
              alt={selectedImage.photographer}
              className="main-image"
            />
          </div>

          <div className="thumbnails">
            {images.map((image, index) => (
              <img
                key={image.id}
                src={image.src.tiny}
                alt={`Thumbnail ${index + 1}`}
                className={index === selectedImageIndex ? 'active' : ''}
                onClick={() => handleThumbnailClick(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App