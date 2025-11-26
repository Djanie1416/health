// Mock Fake Medicine Detection service (FMDS) for prototype
export type FMDSResult = {
  resultId: string
  isFakeScore: number // 0..1 (higher -> more likely fake)
  isFake: boolean | 'unknown'
  expiryDetected?: string | null
  expiryValid?: boolean | null
  imprint?: string | null
  product?: { id: string, name: string, matchScore: number } | null
  sideEffects?: Array<{ name: string, likelihood?: 'common'|'possible'|'rare' }>
  drugInteractions?: Array<{ drugName: string, severity: 'low'|'medium'|'high' }>
  explanations?: { reason?: string, confidenceBreakdown?: Record<string, number>, heatmapUrl?: string }
  recommendedAction?: string
  reviewNeeded?: boolean
}

function sadDelay(ms = 700) { return new Promise(res => setTimeout(res, ms)) }

// Small heuristic/mock detection to simulate a pipeline.
export async function detectFakeMedicine(fileData: { name?: string, size?: number, type?: string, file?: File | null }): Promise<FMDSResult> {
  // Simulate processing latency
  await sadDelay(Math.min(1200 + Math.random() * 1200, 2500))

  // Simple heuristics to produce varied responses for demo purposes
  const name = (fileData && fileData.name) || 'unknown.jpg'
  const lower = name.toLowerCase()

  let isFakeScore = 0.12
  let imprint: string | null = null
  let expiryDetected: string | null = null
  let expiryValid: boolean | null = null
  let product = null
  let sideEffects = [] as FMDSResult['sideEffects']
  let drugInteractions = [] as FMDSResult['drugInteractions']
  let reason = ''

  if (lower.includes('fake') || lower.includes('counter')) {
    isFakeScore = 0.92
    reason = 'Print mismatch and unusual packaging texture (simulated).'
  } else if (lower.includes('expired')) {
    isFakeScore = 0.7
    expiryDetected = '2023-07-01'
    expiryValid = false
    reason = 'Detected expiry date which has passed.'
  } else if (lower.includes('paracetamol') || lower.includes('panadol')) {
    product = { id: 'PRC-500', name: 'Paracetamol 500mg', matchScore: 0.92 }
    isFakeScore = 0.05
    imprint = 'PARA500'
    expiryDetected = new Date(Date.now()+1000*60*60*24*365).toISOString().slice(0,10)
    expiryValid = true
    sideEffects = [{ name: 'Nausea', likelihood: 'possible' }, { name: 'Liver toxicity with overdose', likelihood: 'rare' }]
    drugInteractions = [{ drugName: 'Warfarin', severity: 'high' }]
    reason = 'Packaging & imprint matched with product database (simulated match).'
  } else if (lower.includes('amoxicillin')) {
    product = { id: 'AMX-500', name: 'Amoxicillin 500mg', matchScore: 0.87 }
    isFakeScore = 0.22
    imprint = 'AMX500'
    expiryDetected = new Date(Date.now()+1000*60*60*24*180).toISOString().slice(0,10)
    expiryValid = true
    sideEffects = [{ name: 'Diarrhoea', likelihood: 'common' }, { name: 'Allergic reaction', likelihood: 'possible' }]
    drugInteractions = [{ drugName: 'Methotrexate', severity: 'medium' }]
    reason = 'Image & barcode partially matched against known product images and imprint.'
  } else {
    // randomize a little for demos
    isFakeScore = Math.random() * 0.4
    expiryDetected = Math.random() < 0.25 ? (new Date(Date.now()-1000*60*60*24*365).toISOString().slice(0,10)) : null
    expiryValid = expiryDetected ? (Math.random() > 0.6) : null
    imprint = Math.random() > 0.6 ? 'X1D7' : null
    reason = 'Low confidence; not enough visual matches in demo dataset.'
  }

  const score = Math.max(0, Math.min(1, isFakeScore))

  return {
    resultId: `FMDS-${Date.now()}-${Math.floor(Math.random()*1000)}`,
    isFakeScore: score,
    isFake: score > 0.75 ? true : (score < 0.35 ? false : 'unknown'),
    expiryDetected,
    expiryValid,
    imprint,
    product,
    sideEffects,
    drugInteractions,
    explanations: { reason, confidenceBreakdown: { visual: score, imprint: imprint ? 0.8 : 0.2 } },
    recommendedAction: score > 0.75 ? 'Do NOT use. Contact a pharmacist or return to vendor and request verification.' : 'Likely genuine, but confirm expiry and packaging.' ,
    reviewNeeded: score > 0.5
  }
}

export default { detectFakeMedicine }
