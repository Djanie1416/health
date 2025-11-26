// Mock Digital Twin service used for the demo MVP
export type CheckinEvent = {
  id: string
  timestamp: string
  symptoms?: string[]
  mood?: number // 0..10
  sleepHours?: number
  weightKg?: number
  heartRate?: number
  stress?: number // 0..10
  dietSummary?: string
}

export type TwinSummary = {
  lastSeen: string
  recent: CheckinEvent[]
  scores: {
    cardioRisk: number // 0..1
    metabolicRisk: number // 0..1 (diabetes-like)
    mentalHealthRisk: number // 0..1
    nutritionRisk: number // 0..1
  }
}

function id() { return 'DT-' + Date.now().toString(36) + '-' + Math.floor(Math.random()*9000).toString(36) }

function getStorageKey(userId = 'me') { return `digitalTwin:${userId}:events` }

export function loadEvents(userId = 'me'): CheckinEvent[] {
  try {
    const raw = localStorage.getItem(getStorageKey(userId))
    if (!raw) return []
    const parsed = JSON.parse(raw) as CheckinEvent[]
    return parsed.sort((a,b)=> new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  } catch (e) {
    return []
  }
}

export function saveEvent(event: Omit<CheckinEvent, 'id'|'timestamp'>, userId = 'me') {
  const e: CheckinEvent = { id: id(), timestamp: new Date().toISOString(), ...event }
  const list = loadEvents(userId)
  list.unshift(e)
  localStorage.setItem(getStorageKey(userId), JSON.stringify(list.slice(0, 200)))
  return e
}

export function computeSummary(userId = 'me'): TwinSummary {
  const events = loadEvents(userId)
  const recent = events.slice(0, 30)
  const now = new Date().toISOString()

  // Simple heuristics for demo — replace with proper models later
  let cardio = 0.02
  let metabolic = 0.02
  let mental = 0.02
  let nutrition = 0.02

  if (recent.length > 0) {
    const avgHR = recent.reduce((s, e) => s + (e.heartRate ?? 60), 0) / recent.length
    const avgSleep = recent.reduce((s, e)=> s + (e.sleepHours ?? 7), 0) / recent.length
    const avgStress = recent.reduce((s, e)=> s + (e.stress ?? 3), 0) / recent.length
    const avgMood = recent.reduce((s, e)=> s + (e.mood ?? 6), 0) / recent.length

    // cardio: elevated HR and low sleep
    cardio = Math.min(1, Math.max(0, (avgHR - 60) / 60 + (7 - avgSleep) * 0.08 ))

    // metabolic: weight trends + tiredness (symptom 'fatigue') + sleep
    const weightVals = recent.map(r=> r.weightKg ?? NaN).filter(x=>!isNaN(x))
    let wTrend = 0
    if (weightVals.length >= 2) {
      wTrend = (weightVals[weightVals.length-1] - weightVals[0]) / Math.max(1, weightVals[0])
    }
    const fatigueCount = recent.reduce((s,e)=> s + (e.symptoms?.some(x=> x.toLowerCase().includes('fatigue') || x.toLowerCase().includes('tired')) ? 1 : 0), 0)
    metabolic = Math.min(1, Math.max(0, 0.1 + Math.abs(wTrend) * 0.8 + (fatigueCount / Math.max(1,recent.length)) * 0.3 ))

    // mental: stress & low mood
    mental = Math.min(1, Math.max(0, (avgStress / 10) * 0.9 + ((6 - avgMood) / 6) * 0.8 ))

    // nutrition: short sleep, repeated symptoms 'cramps' or 'pale' -> raise risk
    const suspectNutrition = recent.reduce((s,e)=> s + (e.symptoms?.some(x=> /cramp|pale|weakness|dizzy/i.test(x)) ? 1 : 0), 0)
    nutrition = Math.min(1, Math.max(0, 0.1 + (7 - avgSleep) * 0.06 + (suspectNutrition / Math.max(1,recent.length)) * 0.6 ))
  }

  return {
    lastSeen: now,
    recent,
    scores: { cardioRisk: Number(cardio.toFixed(3)), metabolicRisk: Number(metabolic.toFixed(3)), mentalHealthRisk: Number(mental.toFixed(3)), nutritionRisk: Number(nutrition.toFixed(3)) }
  }
}

export default { loadEvents, saveEvent, computeSummary }
