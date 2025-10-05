import { Board, Player, GameStatus } from '@/types/game'

/**
 * Creates an empty 3x3 board
 */
export const createEmptyBoard = (): Board => {
  return Array(9).fill(null)
}

/**
 * Converts 2D coordinates to 1D array index
 */
export const getIndex = (row: number, col: number): number => {
  return row * 3 + col
}

/**
 * Converts 1D array index to 2D coordinates
 */
export const getPosition = (index: number): { row: number; col: number } => {
  return {
    row: Math.floor(index / 3),
    col: index % 3
  }
}

/**
 * Checks if there's a winner on the board
 */
export const checkWinner = (board: Board): Player | null => {
  const winningCombinations = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6]
  ]

  for (const combination of winningCombinations) {
    const [a, b, c] = combination
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] as Player
    }
  }

  return null
}

/**
 * Checks if the board is full (draw condition)
 */
export const isBoardFull = (board: Board): boolean => {
  return board.every(cell => cell !== null)
}

/**
 * Determines the current game status
 */
export const getGameStatus = (board: Board): { status: GameStatus; winner: Player | null } => {
  const winner = checkWinner(board)
  
  if (winner) {
    return { status: 'won', winner }
  }
  
  if (isBoardFull(board)) {
    return { status: 'draw', winner: null }
  }
  
  return { status: 'playing', winner: null }
}

/**
 * Makes a move on the board
 */
export const makeMove = (board: Board, index: number, player: Player): Board => {
  if (board[index] !== null) {
    throw new Error('Cell is already occupied')
  }
  
  const newBoard = [...board]
  newBoard[index] = player
  return newBoard
}

/**
 * Gets the next player
 */
export const getNextPlayer = (currentPlayer: Player): Player => {
  return currentPlayer === 'X' ? 'O' : 'X'
}