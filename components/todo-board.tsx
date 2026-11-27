"use client"

import { useTodoBoard } from "@/hooks/use-todo-board"
import { AUTO_RETURN_MS, type TodoItem, type TodoType } from "@/lib/todo"
import { AnimatePresence, LayoutGroup, motion } from "framer-motion"
import { ArrowDownLeft, ArrowUpRight, Check, Leaf, RotateCcw, Sprout } from "lucide-react"

function ItemButton({ item, onClick, selected, remaining }: {
  item: TodoItem
  onClick: () => void
  selected?: boolean
  remaining?: number
}) {
  const seconds = remaining === undefined ? undefined : Math.min(5, Math.ceil(remaining / 1000))
  return (
    <motion.button
      layout
      layoutId={`todo-${item.id}`}
      initial={{ opacity: 0, y: 9, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ layout: { type: "spring", stiffness: 480, damping: 36 }, opacity: { duration: 0.18 }, y: { duration: 0.2 }, scale: { duration: 0.18 } }}
      onClick={onClick}
      className={`item-button group ${selected ? "item-selected" : ""}`}
      aria-label={selected ? `Return ${item.name} to main list, ${seconds} seconds remaining` : `Move ${item.name} to ${item.type}`}
    >
      <span className="item-name">{item.name}</span>
      {selected ? <span className="item-trailing"><span className="countdown"><span className="countdown-dot" />{seconds}s</span><ArrowDownLeft aria-hidden="true" /></span> : <span className="item-trailing"><ArrowUpRight aria-hidden="true" /></span>}
      {selected && <span className="timer-track" aria-hidden="true"><span style={{ width: `${Math.max(0, remaining! / AUTO_RETURN_MS * 100)}%` }} /></span>}
    </motion.button>
  )
}

function BoardColumn({ title, type, items, onSelect, onReturn, remaining, count, icon }: {
  title: string
  type?: TodoType
  items: TodoItem[]
  onSelect?: (id: string) => void
  onReturn?: (id: string) => void
  remaining?: (id: string) => number
  count: number
  icon: React.ReactNode
}) {
  return (
    <section className={`board-column ${type === "Fruit" ? "fruit-column" : type === "Vegetable" ? "vegetable-column" : "main-column"}`} aria-labelledby={`heading-${title.toLowerCase().replace(" ", "-")}`}>
      <header className="column-header">
        <div className="column-title-wrap"><span className="column-icon">{icon}</span><div><h2 id={`heading-${title.toLowerCase().replace(" ", "-")}`}>{title}</h2><p>{type ? `Tap to return · auto-return in 5 sec` : "Tap an item to sort it"}</p></div></div>
        <motion.span key={count} className="count-pill" aria-label={`${count} items`} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 24 }}>{String(count).padStart(2, "0")}</motion.span>
      </header>
      <div className="column-items" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.length ? items.map((item) => <ItemButton key={item.id} item={item} onClick={() => type ? onReturn?.(item.id) : onSelect?.(item.id)} selected={Boolean(type)} remaining={remaining?.(item.id)} />) : <motion.div key="empty" className="empty-column" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18 }}><span className="empty-mark"><Check aria-hidden="true" /></span><p>{type ? "Nothing here yet" : "All sorted for now"}</p><span>{type ? `Move an item into ${title.toLowerCase()} to begin` : "Your list is clear"}</span></motion.div>}
        </AnimatePresence>
      </div>
    </section>
  )
}

export function TodoBoard() {
  const { available, selected, select, returnNow, remaining } = useTodoBoard()
  const fruits = selected.filter((item) => item.type === "Fruit")
  const vegetables = selected.filter((item) => item.type === "Vegetable")
  return (
    <div className="board-shell">
      <div className="board-topline"><div className="board-label"><span className="live-dot" /> LIVE BOARD</div><div className="board-instruction"><RotateCcw aria-hidden="true" /> Items return automatically after 5 seconds</div></div>
      <LayoutGroup>
        <div className="board-grid">
          <BoardColumn title="Main list" items={available} onSelect={select} count={available.length} icon={<Leaf aria-hidden="true" />} />
          <BoardColumn title="Fruit" type="Fruit" items={fruits} onReturn={returnNow} remaining={remaining} count={fruits.length} icon={<span className="fruit-glyph" aria-hidden="true">●</span>} />
          <BoardColumn title="Vegetable" type="Vegetable" items={vegetables} onReturn={returnNow} remaining={remaining} count={vegetables.length} icon={<Sprout aria-hidden="true" />} />
        </div>
      </LayoutGroup>
    </div>
  )
}
