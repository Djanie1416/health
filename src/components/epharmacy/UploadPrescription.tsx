import React, { useState, useEffect } from 'react'
import type { Prescription } from '../PrescriptionManager'

type Props = {
  open: boolean
  onClose: () => void
  onUpload: (presc: Omit<Prescription, 'id'>) => void
}

const UploadPrescription: React.FC<Props> = ({ open, onClose, onUpload }) => {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [drugName, setDrugName] = useState('')
  const [dosage, setDosage] = useState('')
  const [frequency, setFrequency] = useState('')
  const [refillDate, setRefillDate] = useState('')
  const [reminder, setReminder] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!file) { setPreview(null); return }
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      setPreview(url)
      return () => URL.revokeObjectURL(url)
    }
    setPreview(null)
  }, [file])

  if (!open) return null

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0]
    if (f) {
      setFile(f)
      // try to extract name as default drug name
      if (!drugName) setDrugName(f.name.split(/[._-]/)[0])
    }
  }

  const doUpload = () => {
    if (!file) { setMessage('Please select a prescription file (photo or pdf).'); return }
    // For mock flow we accept upload and create a prescription record
    onUpload({
      drugName: drugName || file.name,
      dosage: dosage || 'As directed',
      frequency: frequency || 'As recommended',
      refillDate: refillDate ? new Date(refillDate) : new Date(Date.now()+1000*60*60*24*30),
      reminderSet: reminder
    })

    setMessage('Uploaded — prescription saved')
    // reset UI after a short delay and close
    setTimeout(()=>{
      setFile(null)
      setPreview(null)
      setDrugName('')
      setDosage('')
      setFrequency('')
      setRefillDate('')
      setReminder(false)
      setMessage(null)
      onClose()
    }, 700)
  }

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3000 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => onClose()} />
      <div style={{ width: 540, background: 'white', borderRadius: 12, padding: 18, boxShadow: '0 12px 30px rgba(0,0,0,0.25)', zIndex: 3001 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Upload Prescription</h3>
          <div style={{ color: '#6b7280' }}>Upload a photo or PDF (optional fields to help us process)</div>
        </div>

        <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
          <input onChange={handleFile} type="file" accept="image/*,.pdf" />
          {preview && <div style={{ maxHeight: 240, overflow: 'hidden', borderRadius: 8 }}><img src={preview} style={{ width: '100%', objectFit: 'cover' }} alt="preview"/></div>}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input value={drugName} onChange={(e)=>setDrugName(e.target.value)} placeholder="Drug name (optional)" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
            <input value={dosage} onChange={(e)=>setDosage(e.target.value)} placeholder="Dosage (e.g., 500mg)" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
            <input value={frequency} onChange={(e)=>setFrequency(e.target.value)} placeholder="Frequency (e.g., twice daily)" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
            <input value={refillDate} onChange={(e)=>setRefillDate(e.target.value)} type="date" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input checked={reminder} onChange={e=>setReminder(e.target.checked)} type="checkbox" /> <span style={{ fontSize: '.95rem' }}>Set refill reminder</span>
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={onClose} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white' }}>Cancel</button>
              <button onClick={doUpload} style={{ padding: '8px 10px', borderRadius: 8, border: 'none', background: '#ef4444', color: 'white' }}>{file ? 'Upload & Save' : 'Upload (Empty)'} </button>
            </div>
          </div>

          {message && <div style={{ color: '#10b981', marginTop: 6 }}>{message}</div>}
        </div>
      </div>
    </div>
  )
}

export default UploadPrescription
