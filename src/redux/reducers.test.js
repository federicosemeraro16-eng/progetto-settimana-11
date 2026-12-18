import { describe, it, expect } from "vitest"
import likedReducer, { toggleLike } from "./likedSlice"
import playerReducer, { playQueue, nextSong } from "./playerSlice"
import recentReducer from "./recentSlice"

const songA = { id: 1, title: "Brano A" }
const songB = { id: 2, title: "Brano B" }

describe("likedSlice", () => {
  it("toggleLike aggiunge un brano e al secondo clic lo toglie", () => {
    const afterAdd = likedReducer([], toggleLike(songA))
    expect(afterAdd).toEqual([songA])

    const afterRemove = likedReducer(afterAdd, toggleLike(songA))
    expect(afterRemove).toEqual([])
  })
})

describe("playerSlice", () => {
  it("nextSong passa al brano successivo della coda", () => {
    const started = playerReducer(undefined, playQueue({ queue: [songA, songB], index: 0 }))
    const next = playerReducer(started, nextSong())
    expect(next.currentIndex).toBe(1)
  })
})

describe("recentSlice", () => {
  it("playQueue mette il brano avviato in cima agli ascoltati di recente", () => {
    const recent = recentReducer([songA], playQueue({ queue: [songA, songB], index: 1 }))
    expect(recent).toEqual([songB, songA])
  })
})