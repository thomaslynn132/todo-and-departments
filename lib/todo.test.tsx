// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { AUTO_RETURN_MS, createInitialState, todoReducer } from "@/lib/todo"
import { useTodoBoard } from "@/hooks/use-todo-board"

describe("todo state transitions", () => {
  it("moves an item once and appends returned items to the bottom", () => {
    const initial = createInitialState()
    const selected = todoReducer(initial, { type: "select", id: "apple" })
    expect(selected.available).toHaveLength(initial.available.length - 1)
    expect(selected.selected.map((item) => item.id)).toEqual(["apple"])
    const returned = todoReducer(selected, { type: "return", id: "apple" })
    expect(returned.available.at(-1)?.id).toBe("apple")
    expect(returned.selected).toHaveLength(0)
  })

  it("ignores duplicate and unknown transitions without duplicating or losing items", () => {
    let state = createInitialState()
    state = todoReducer(state, { type: "select", id: "apple" })
    state = todoReducer(state, { type: "select", id: "apple" })
    state = todoReducer(state, { type: "return", id: "unknown" })
    const returned = todoReducer(state, { type: "return", id: "apple" })
    expect(returned.available).toHaveLength(11)
    expect(new Set(returned.available.map((item) => item.id)).size).toBe(11)
    expect(returned.selected).toHaveLength(0)
  })
})

describe("independent auto-return timers", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it("returns each item on its own five-second deadline", () => {
    const { result } = renderHook(() => useTodoBoard())
    act(() => result.current.select("apple"))
    act(() => vi.advanceTimersByTime(2_000))
    act(() => result.current.select("banana"))
    act(() => vi.advanceTimersByTime(3_000))
    expect(result.current.available.some((item) => item.id === "apple")).toBe(true)
    expect(result.current.available.some((item) => item.id === "banana")).toBe(false)
    act(() => vi.advanceTimersByTime(2_000))
    expect(result.current.available.some((item) => item.id === "banana")).toBe(true)
  })

  it("manually returns an item and cancels its timer without affecting another", () => {
    const { result } = renderHook(() => useTodoBoard())
    act(() => { result.current.select("apple"); result.current.select("banana") })
    act(() => vi.advanceTimersByTime(1_000))
    act(() => result.current.returnNow("apple"))
    expect(result.current.available.at(-1)?.id).toBe("apple")
    act(() => vi.advanceTimersByTime(AUTO_RETURN_MS))
    expect(result.current.available.at(-1)?.id).toBe("banana")
    expect(result.current.selected).toHaveLength(0)
  })
})
