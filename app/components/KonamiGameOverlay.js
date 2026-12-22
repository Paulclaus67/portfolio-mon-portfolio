"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Modal from "./Modal";

const labels = ["var", "let", "const", "if", "else", "for", "while", "function", "class", "async", "AI"];
const arrows = { left: ["←", "Gauche"], up: ["↑", "Haut"], down: ["↓", "Bas"], right: ["→", "Droite"] };

export default function KonamiGameOverlay({ onClose, en }) {
  const pointerStartRef = useRef(null);

  const getValueAt = useCallback((tiles, id) => {
    if (!id) return 0;
    return tiles[id]?.value ?? 0;
  }, []);

  const pickEmptyCell = useCallback((grid) => {
    const empties = [];
    for (let i = 0; i < grid.length; i++) if (grid[i] == null) empties.push(i);
    if (!empties.length) return null;
    return empties[Math.floor(Math.random() * empties.length)];
  }, []);

  const isGameOver = useCallback(
    (grid, tiles) => {
      for (let i = 0; i < 16; i++) if (grid[i] == null) return false;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const i = r * 4 + c;
          const v = getValueAt(tiles, grid[i]);
          if (c < 3 && v === getValueAt(tiles, grid[i + 1])) return false;
          if (r < 3 && v === getValueAt(tiles, grid[i + 4])) return false;
        }
      }
      return true;
    },
    [getValueAt]
  );

  const spawnRandomTile = useCallback(
    ({ grid, tiles, tick, nextId }) => {
      const cell = pickEmptyCell(grid);
      if (cell == null) return { grid, tiles, nextId };

      const id = nextId;
      const value = Math.random() < 0.9 ? 2 : 4;
      const nextGrid = grid.slice();
      nextGrid[cell] = id;
      const nextTiles = {
        ...tiles,
        [id]: { id, value, spawnTick: tick, mergeTick: -1 },
      };
      return { grid: nextGrid, tiles: nextTiles, nextId: nextId + 1 };
    },
    [pickEmptyCell]
  );

  const buildInitialGame = useCallback(() => {
    let base = {
      grid: Array(16).fill(null),
      tiles: {},
      score: 0,
      won: false,
      over: false,
      tick: 1,
      nextId: 1,
    };
    base = { ...base, ...spawnRandomTile(base) };
    base = { ...base, ...spawnRandomTile(base) };
    return base;
  }, [spawnRandomTile]);

  const [game, setGame] = useState(() => {
    let storedBest = 0;
    try {
      const v = Number(window.localStorage.getItem("konami2048_best") ?? "0");
      if (Number.isFinite(v)) storedBest = v;
    } catch {
      // ignore
    }
    const base = buildInitialGame();
    return { ...base, best: storedBest };
  });

  const moveGrid = useCallback(
    (grid, tiles, dir, nextTick) => {
      const nextGrid = Array(16).fill(null);
      const nextTiles = { ...tiles };
      const mergedThisMove = new Set();
      let gained = 0;
      let moved = false;

      const readLine = (index) => {
        if (dir === "left" || dir === "right") {
          const row = index;
          const base = row * 4;
          const line = [grid[base], grid[base + 1], grid[base + 2], grid[base + 3]];
          return dir === "right" ? line.reverse() : line;
        }
        const col = index;
        const line = [grid[col], grid[col + 4], grid[col + 8], grid[col + 12]];
        return dir === "down" ? line.reverse() : line;
      };

      const writeLine = (index, line) => {
        const out = dir === "right" || dir === "down" ? line.slice().reverse() : line;
        if (dir === "left" || dir === "right") {
          const row = index;
          const base = row * 4;
          nextGrid[base] = out[0];
          nextGrid[base + 1] = out[1];
          nextGrid[base + 2] = out[2];
          nextGrid[base + 3] = out[3];
          return;
        }
        const col = index;
        nextGrid[col] = out[0];
        nextGrid[col + 4] = out[1];
        nextGrid[col + 8] = out[2];
        nextGrid[col + 12] = out[3];
      };

      const compressAndMerge = (line) => {
        const ids = line.filter((id) => id != null);
        const out = [];

        for (let i = 0; i < ids.length; i++) {
          const id = ids[i];
          const nextId = ids[i + 1];
          const v = getValueAt(tiles, id);
          const nv = getValueAt(tiles, nextId);

          if (nextId && v === nv && !mergedThisMove.has(id) && !mergedThisMove.has(nextId)) {
            mergedThisMove.add(id);
            mergedThisMove.add(nextId);
            const mergedId = id;
            const newValue = v * 2;
            gained += newValue;

            nextTiles[mergedId] = {
              ...nextTiles[mergedId],
              value: newValue,
              mergeTick: nextTick,
            };
            delete nextTiles[nextId];
            out.push(mergedId);
            i++;
          } else {
            out.push(id);
          }
        }

        while (out.length < 4) out.push(null);
        return out;
      };

      for (let i = 0; i < 4; i++) {
        const line = readLine(i);
        const merged = compressAndMerge(line);
        writeLine(i, merged);
        if (!moved) {
          for (let j = 0; j < 4; j++) if (line[j] !== merged[j]) moved = true;
        }
      }

      return { grid: nextGrid, tiles: nextTiles, moved, gained };
    },
    [getValueAt]
  );

  const resetGame = useCallback(() => {
    setGame((prev) => ({ ...buildInitialGame(), best: prev.best ?? 0 }));
  }, [buildInitialGame]);

  const applyMove = useCallback(
    (dir) => {
      setGame((prev) => {
        if (prev.over) return prev;

        const nextTick = prev.tick + 1;
        const moved = moveGrid(prev.grid, prev.tiles, dir, nextTick);
        if (!moved.moved) {
          return prev;
        }

        let next = {
          ...prev,
          grid: moved.grid,
          tiles: moved.tiles,
          score: prev.score + moved.gained,
          tick: nextTick,
        };

        next = { ...next, ...spawnRandomTile(next) };
        next.best = Math.max(prev.best ?? 0, next.score);

        const maxValue = Math.max(
          0,
          ...Object.values(next.tiles).map((t) => (typeof t.value === "number" ? t.value : 0))
        );
        const won = prev.won || maxValue >= 2048;
        const over = isGameOver(next.grid, next.tiles);
        return { ...next, won, over };
      });
    },
    [isGameOver, moveGrid, spawnRandomTile]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem("konami2048_best", String(game.best ?? 0));
    } catch {
      // ignore
    }
  }, [game.best]);

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key;
      const lower = typeof key === "string" ? key.toLowerCase() : "";
      const dir =
        key === "ArrowLeft" || lower === "q"
          ? "left"
          : key === "ArrowRight" || lower === "d"
            ? "right"
            : key === "ArrowUp" || lower === "z"
              ? "up"
              : key === "ArrowDown" || lower === "s"
                ? "down"
                : null;

      if (dir) {
        e.preventDefault();
        applyMove(dir);
        return;
      }

      if (lower === "r") {
        e.preventDefault();
        resetGame();
        return;
      }
    };

    window.addEventListener("keydown", handler, { passive: false });
    return () => window.removeEventListener("keydown", handler);
  }, [applyMove, resetGame]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    if (!pointerStartRef.current) return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (Math.max(absX, absY) < 28) return;
    applyMove(absX > absY ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
  };

  return (
    <Modal en={en} title="2048" className="game" onClose={onClose}>
      <p>{en ? "Swipe or use the arrow keys to merge matching numbers." : "Fais glisser les tuiles ou utilise les flèches pour fusionner les nombres identiques."}</p>
      <div className="score" role="status">
        <span>Score {game.score}</span>
        <span>{en ? "Best" : "Record"} {game.best}</span>
      </div>
      <div className="board" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStartRef.current = null; }}>
        {game.grid.map((id, i) => {
          const value = getValueAt(game.tiles, id);
          return (
            <div className="tile" key={i} data-value={value}>
              {value > 0 && <>
                <strong>{value}</strong>
                <span>{labels[Math.log2(value) - 1] ?? "∞"}</span>
              </>}
            </div>
          );
        })}
      </div>
      {(game.over || game.won) && <p role="status">{game.over ? (en ? "Game over." : "Partie terminée.") : (en ? "You reached 2048!" : "2048 atteint !")}</p>}
      <div className="directions">
        {Object.entries(arrows).map(([dir, [symbol, label]]) => (
          <button key={dir} aria-label={en ? dir : label} onClick={() => applyMove(dir)} disabled={game.over}>{symbol}</button>
        ))}
        <button className="line-link" onClick={resetGame}>{en ? "Play again" : "Rejouer"}</button>
      </div>
    </Modal>
  );
}
