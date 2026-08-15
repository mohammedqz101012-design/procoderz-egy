import { useEffect, useState } from 'react'

export function useOnlineUsers() {
  const [count, setCount] = useState(12)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2
        return Math.max(8, Math.min(24, prev + delta))
      })
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  return count
}
