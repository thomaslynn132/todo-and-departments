"use client"

import { useCallback, useEffect, useReducer, useRef, useState } from "react"
import { AUTO_RETURN_MS, createInitialState, todoReducer } from "@/lib/todo"

export function useTodoBoard() {
  const [state, dispatch] = useReducer(todoReducer, undefined, createInitialState)
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())
  const [now, setNow] = useState(() => Date.now())
  const deadlines = useRef(new Map<string, number>())

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 100)
    return () => {
      clearInterval(interval)
      timers.current.forEach(clearTimeout)
      timers.current.clear()
      deadlines.current.clear()
    }
  }, [])

  const select = useCallback((id: string) => {
    if (timers.current.has(id)) return
    deadlines.current.set(id, Date.now() + AUTO_RETURN_MS)
    const timer = setTimeout(() => {
      timers.current.delete(id)
      deadlines.current.delete(id)
      dispatch({ type: "return", id })
    }, AUTO_RETURN_MS)
    timers.current.set(id, timer)
    dispatch({ type: "select", id })
  }, [])

  const returnNow = useCallback((id: string) => {
    const timer = timers.current.get(id)
    if (!timer) return
    clearTimeout(timer)
    timers.current.delete(id)
    deadlines.current.delete(id)
    dispatch({ type: "return", id })
  }, [])

  const remaining = useCallback((id: string) => {
    const deadline = deadlines.current.get(id)
    return deadline ? Math.max(0, deadline - now) : 0
  }, [now])

  return { ...state, select, returnNow, remaining }
}
