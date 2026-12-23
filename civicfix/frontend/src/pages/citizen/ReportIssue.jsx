import { useState, useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './style/ReportIssue.css'

const steps = ['Issue', 'Location', 'Details', 'Review']
const types = [['🚧', 'Road damage'], ['🗑️', 'Garbage'], ['💡', 'Streetlights'], ['💧', 'Water leakage'], ['🌊', 'Drainage'], ['🌳', 'Other issue']]
const hyderabad = [17.385, 78.4867]
const empty = { type: '', pos: null, address: '', title: '', text: '', urgency: 'Normal', photos: [] }

const ReportIssue = () => {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const box = useRef(null)
  const map = useRef(null)
  const pin = useRef(null)
  const posRef = useRef(form.pos)

  const update = (values) => { setForm((old) => ({ ...old, ...values })); setError('') }

  const place = (lat, lng, zoom) => {
    posRef.current = [lat, lng]
    pin.current.setLatLng([lat, lng]).addTo(map.current)
    if (zoom) map.current.setView([lat, lng], zoom)
    update({ pos: [lat, lng] })
  }

  // create the map on step 2
  useEffect(() => {
    if (step !== 1) return
    const start = posRef.current
    map.current = L.map(box.current).setView(start || hyderabad, start ? 16 : 12)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors' }).addTo(map.current)
    pin.current = L.marker(start || hyderabad, { draggable: true, icon: L.divIcon({ html: '📍', className: 'pin', iconSize: [36, 36], iconAnchor: [18, 34] }) })
    if (start) pin.current.addTo(map.current)
    map.current.on('click', (e) => place(e.latlng.lat, e.latlng.lng))
    pin.current.on('dragend', () => { const p = pin.current.getLatLng(); place(p.lat, p.lng) })
    return () => map.current.remove()
  }, [step])

  const locate = () => navigator.geolocation.getCurrentPosition(
    (p) => place(p.coords.latitude, p.coords.longitude, 17),
    () => setError('We could not get your location. Search or tap the map instead.')
  )

  const search = async () => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(form.address + ', Hyderabad')}`)
      const [found] = await res.json()
      if (found) place(Number(found.lat), Number(found.lon), 16)
      else setError('Area not found. Try another name or tap the map.')
    } catch {
      setError('Search is not working. Tap the map instead.')
    }
  }

  const addPhotos = (files) => {
    const images = [...files].filter((f) => f.type.startsWith('image/'))
    update({ photos: [...form.photos, ...images.map((f) => ({ name: f.name, url: URL.createObjectURL(f) }))] })
  }

  const next = () => {
    if (step === 0 && !form.type) return setError('Please choose a category.')
    if (step === 1 && !form.pos) return setError('Please mark the spot on the map.')
    if (step === 2 && (!form.title.trim() || !form.text.trim())) return setError('Please add a title and a description.')
    setError('')
    if (step === 3) return setDone(true)
    setStep(step + 1)
  }

  const previews = (
    <div className="previews">
      {form.photos.map((p) => <img key={p.url} src={p.url} alt={p.name} />)}
    </div>
  )

  if (done) return (
    <div className="report">
      <div className="report-card success">
        <h1>✅ Report submitted successfully!</h1>
        <p>You can track its progress from My Complaints.</p>
        <small>YOUR REPORT ID</small>
        <h2>CFX-2026-0001</h2>
        <p><small>Demo only: this report has not been sent to anyone yet.</small></p>
        <button className="main" onClick={() => { posRef.current = null; setForm(empty); setStep(0); setDone(false) }}>Report another issue</button>
      </div>
    </div>
  )

  return (
    <div className="report">
      <div className="report-card">
        <h1>Report a civic issue</h1>
        <p>Help us understand what's happening in your neighbourhood.</p>

        <div className="progress-bar">
          {steps.map((s, i) => <span key={s} className={i <= step ? 'on' : ''}>{s}</span>)}
        </div>

        {step === 0 && <>
          <h2>What is the problem?</h2>
          <div className="types">
            {types.map(([icon, name]) => (
              <button key={name} className={form.type === name ? 'picked' : ''} onClick={() => update({ type: name })}>
                <i>{icon}</i>{name}
              </button>
            ))}
          </div>
        </>}

        {step === 1 && <>
          <h2>Where is it happening?</h2>
          <div className="search">
            <input value={form.address} placeholder="Search area, e.g. Madhapur" onChange={(e) => update({ address: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && search()} />
            <button onClick={search}>Search</button>
          </div>
          <button className="locate" onClick={locate}>📍 Use my current location</button>
          <div ref={box} className="map" />
          <p>Tap the map or drag the pin to the exact spot.</p>
        </>}

        {step === 2 && <>
          <h2>Add details</h2>
          <label>Issue title<input value={form.title} onChange={(e) => update({ title: e.target.value })} /></label>
          <label>Describe the problem<textarea rows="4" value={form.text} onChange={(e) => update({ text: e.target.value })} /></label>
          <label>How urgent is it?
            <select value={form.urgency} onChange={(e) => update({ urgency: e.target.value })}>
              <option>Normal</option><option>Urgent</option><option>Dangerous</option>
            </select>
          </label>
          <label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addPhotos(e.dataTransfer.files) }}>
            📷 Drag photos here or click to upload
            <input type="file" accept="image/*" multiple hidden onChange={(e) => addPhotos(e.target.files)} />
          </label>
          {previews}
          {form.photos.length > 0 && <button className="locate" onClick={() => update({ photos: [] })}>Remove photos</button>}
        </>}

        {step === 3 && <>
          <h2>Review your report</h2>
          <dl>
            <dt>Category</dt><dd>{form.type}</dd>
            <dt>Location</dt><dd>{form.pos.map((n) => n.toFixed(5)).join(', ')}</dd>
            <dt>Title</dt><dd>{form.title}</dd>
            <dt>Description</dt><dd>{form.text}</dd>
            <dt>Urgency</dt><dd>{form.urgency}</dd>
          </dl>
          {previews}
        </>}

        {error && <p className="error" role="alert">{error}</p>}

        <div className="actions">
          {step > 0 && <button onClick={() => { setStep(step - 1); setError('') }}>← Back</button>}
          <button className="main" onClick={next}>{step === 3 ? 'Submit report' : 'Continue →'}</button>
        </div>
      </div>
    </div>
  )
}

export default ReportIssue