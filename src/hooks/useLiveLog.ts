import { useEffect, useRef, useState } from 'react'
import { type LogEntry, type LogLevel, logTemplates } from '../mock/logs'

const MAX_LOGS = 20

function generateLogId(): string {
  return `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function currentTimestamp(): string {
  return new Date().toTimeString().slice(0, 8)
}

export function useLiveLog(initialLogs: LogEntry[], enabled = true) {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs)
  const caseIdRef = useRef(1248)
  const templateIndexRef = useRef(0)

  useEffect(() => {
    if (!enabled) return

    // Each log entry arrives with a random delay (3–8 seconds)
    const scheduleNext = () => {
      const delay = 3000 + Math.random() * 5000
      return setTimeout(() => {
        const templateIndex = templateIndexRef.current % logTemplates.length
        const { level, template } = logTemplates[templateIndex]

        // Advance case id only on completion or start-of-sequence
        if (templateIndex === 0) {
          caseIdRef.current += 1
        }

        const newEntry: LogEntry = {
          id: generateLogId(),
          timestamp: currentTimestamp(),
          level: level as LogLevel,
          message: template(caseIdRef.current),
        }

        templateIndexRef.current += 1

        setLogs((prev) => [newEntry, ...prev].slice(0, MAX_LOGS))
        timerId = scheduleNext()
      }, delay)
    }

    let timerId = scheduleNext()
    return () => clearTimeout(timerId)
  }, [enabled])

  return logs
}
