import { useRef, useState } from 'react'
import './deployment-game.css'

const size = 5
const start = 20
const exit = 4
const walls = new Set([6, 7, 11, 13, 16, 18])
const tokens = new Map([[10, 'AI workflow'], [2, 'API integration'], [14, 'Release pipeline']])
const directions = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
}

const initialGame = { position: start, collected: [], message: 'Collect all three modules, then reach the exit.' }

function moveTo(game, target) {
  if (game.position === exit && game.collected.length === tokens.size) return game
  if (target < 0 || target >= size * size) return game
  const distance = Math.abs(Math.floor(target / size) - Math.floor(game.position / size))
    + Math.abs(target % size - game.position % size)
  if (distance !== 1) return game
  if (walls.has(target)) return { ...game, message: 'That path is blocked. Try another direction.' }
  if (target === exit && game.collected.length < tokens.size) {
    return { ...game, message: 'The exit unlocks after you collect all three modules.' }
  }
  if (target === exit) return { ...game, position: target, message: 'Deployment complete. All three modules are online.' }
  if (tokens.has(target) && !game.collected.includes(target)) {
    const collected = [...game.collected, target]
    const next = collected.length === tokens.size ? 'The exit is open.' : `${collected.length} of ${tokens.size} modules collected.`
    return { position: target, collected, message: `${tokens.get(target)} collected. ${next}` }
  }
  return { ...game, position: target }
}

export default function DeploymentGame() {
  const [game, setGame] = useState(initialGame)
  const board = useRef(null)
  const complete = game.position === exit

  function move(direction) {
    setGame(current => {
      const [vertical, horizontal] = directions[direction]
      const row = Math.floor(current.position / size) + vertical
      const column = current.position % size + horizontal
      if (row < 0 || row >= size || column < 0 || column >= size) return current
      return moveTo(current, row * size + column)
    })
  }

  function onKeyDown(event) {
    if (!Object.hasOwn(directions, event.key)) return
    event.preventDefault()
    move(event.key)
  }

  function reset() {
    setGame(initialGame)
    board.current.focus()
  }

  return (
    <section className="reality" aria-labelledby="game-title" onKeyDown={onKeyDown}>
      <div>
        <h2 id="game-title">Deployment Run<span>.</span></h2>
        <p className="reality-intro" id="game-instructions">Play as Monisha. Use the arrow keys, the direction buttons, or tap an adjacent tile. Collect all three modules to unlock the exit.</p>
        <ul className="reality-modules" aria-label="Deployment modules">
          {[...tokens].map(([tile, token]) => <li key={tile} data-collected={game.collected.includes(tile)}>
            <span aria-hidden="true">{game.collected.includes(tile) ? '✓' : '◇'}</span> {token}
            <span className="sr-only">{game.collected.includes(tile) ? ' collected' : ' pending'}</span>
          </li>)}
        </ul>
      </div>

      <section className="reality-panel" aria-label="Deployment Run game">
        <div className="reality-toolbar"><strong>{game.collected.length}/{tokens.size} modules</strong><button className="button" type="button" onClick={reset}>{complete ? 'Play again' : 'Restart'}</button></div>
        <div className="reality-board" ref={board} tabIndex={0} aria-label="Game board" aria-describedby="game-instructions">
          {Array.from({ length: size * size }, (_, tile) => {
            const occupied = game.position === tile
            const token = !game.collected.includes(tile) && tokens.get(tile)
            const kind = walls.has(tile) ? 'wall' : tile === exit ? 'exit' : 'floor'
            const locked = tile === exit && game.collected.length < tokens.size
            return (
              <button key={tile} type="button" tabIndex={-1} className={`reality-tile reality-tile--${kind}`} onClick={() => { setGame(current => moveTo(current, tile)); board.current.focus({ preventScroll: true }) }} aria-label={[occupied ? 'Monisha' : '', token, locked ? 'Locked exit' : tile === exit ? 'Exit' : '', `Row ${Math.floor(tile / size) + 1}, column ${tile % size + 1}`].filter(Boolean).join(', ')}>
                {occupied ? <span className="avatar" aria-hidden="true"><i /><b /></span> : token ? <span className="reality-token" aria-hidden="true">✦</span> : tile === exit ? <span aria-hidden="true">{locked ? '▣' : '↗'}</span> : null}
              </button>
            )
          })}
        </div>
        <p className="reality-status" aria-live="polite">{game.message}</p>
        <div className="reality-directions" aria-label="Directional controls">
          {Object.keys(directions).map(key => <button className="button" key={key} type="button" aria-label={`Move ${key.slice(5).toLowerCase()}`} onClick={() => move(key)}>{{ ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' }[key]}</button>)}
        </div>
      </section>
      </section>
  )
}
