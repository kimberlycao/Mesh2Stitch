import { useEffect, useRef, useState } from 'react'
import './App.css'

const MIN_PHOTOS = 10
const MAX_PHOTOS = 20

type Photo = { file: File; url: string }

function App() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  // Free the preview URLs when photos are replaced or the page closes.
  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), [photos])

  function handleFiles(files: FileList | null) {
    if (!files) return
    const images = Array.from(files).filter((f) => f.type.startsWith('image/'))
    setPhotos(images.map((file) => ({ file, url: URL.createObjectURL(file) })))
    // Reset so choosing the same files again still triggers a change.
    if (inputRef.current) inputRef.current.value = ''
  }

  const count = photos.length
  let status = ''
  if (count > 0 && count < MIN_PHOTOS) {
    status = `You chose ${count} photo${count === 1 ? '' : 's'}. Please choose at least ${MIN_PHOTOS}.`
  } else if (count > MAX_PHOTOS) {
    status = `You chose ${count} photos. Please choose no more than ${MAX_PHOTOS}.`
  } else if (count > 0) {
    status = `${count} photos ready.`
  }
  const isValid = count >= MIN_PHOTOS && count <= MAX_PHOTOS

  return (
    <main className="app">
      <h1>Mesh-2-Stitch</h1>
      <p className="tagline">Upload photos of a 3D object and turn it into a crochet pattern!</p>

      <input
        ref={inputRef}
        id="photo-input"
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
      <button type="button" className="upload-button" onClick={() => inputRef.current?.click()}>
        Upload photos
      </button>
      <p className="hint">
        Choose {MIN_PHOTOS}–{MAX_PHOTOS} photos taken from all around the object.
      </p>

      {status && (
        <p className={isValid ? 'status ok' : 'status error'} role="status">
          {status}
        </p>
      )}

      {count > 0 && (
        <ul className="thumbnails">
          {photos.map((p) => (
            <li key={p.url}>
              <img src={p.url} alt={p.file.name} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
