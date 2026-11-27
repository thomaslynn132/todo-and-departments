export type TodoType = "Fruit" | "Vegetable"

export interface TodoItem {
  id: string
  type: TodoType
  name: string
}

export interface TodoState {
  available: TodoItem[]
  selected: TodoItem[]
}

export const AUTO_RETURN_MS = 5_000

export const initialItems: TodoItem[] = [
  { id: "apple", type: "Fruit", name: "Apple" },
  { id: "broccoli", type: "Vegetable", name: "Broccoli" },
  { id: "mushroom", type: "Vegetable", name: "Mushroom" },
  { id: "banana", type: "Fruit", name: "Banana" },
  { id: "tomato", type: "Vegetable", name: "Tomato" },
  { id: "orange", type: "Fruit", name: "Orange" },
  { id: "mango", type: "Fruit", name: "Mango" },
  { id: "pineapple", type: "Fruit", name: "Pineapple" },
  { id: "cucumber", type: "Vegetable", name: "Cucumber" },
  { id: "watermelon", type: "Fruit", name: "Watermelon" },
  { id: "carrot", type: "Vegetable", name: "Carrot" },
]

export function createInitialState(): TodoState {
  return { available: initialItems, selected: [] }
}

export function selectItem(state: TodoState, id: string): TodoState {
  const item = state.available.find((candidate) => candidate.id === id)
  if (!item) return state
  return {
    available: state.available.filter((candidate) => candidate.id !== id),
    selected: [...state.selected, item],
  }
}

export function returnItem(state: TodoState, id: string): TodoState {
  const item = state.selected.find((candidate) => candidate.id === id)
  if (!item) return state
  return {
    available: [...state.available, item],
    selected: state.selected.filter((candidate) => candidate.id !== id),
  }
}

export function todoReducer(
  state: TodoState,
  action: { type: "select" | "return"; id: string },
): TodoState {
  return action.type === "select" ? selectItem(state, action.id) : returnItem(state, action.id)
}
