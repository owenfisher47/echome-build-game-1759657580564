'use client'

import { useState } from 'react'
import Board from './Board'
import GameStatus from './GameStatus'
import { GameState, Player } from '@/types/game'
import { createEmptyBoard, makeMove, getGameStatus, getNextPlayer } from '@/utils/gameLogic'

const TicTacToe: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPlayer: 'X',
    status: 'playing',
    winner: null
  })

  const handleCellClick = (index: number) => {
    // Prevent moves if game is over or cell is occupied
    if (gameState.status !== 'playing' || gameState.board[index] !== null) {
      return
    }

    try {
      // Make the move
      const newBoard = makeMove(gameState.board, index, gameState.currentPlayer)
      
      // Check game status
      const { status, winner } = getGameStatus(newBoard)
      
      // Update game state
      setGameState({
        board: newBoard,
        currentPlayer: status === 'playing' ? getNextPlayer(gameState.currentPlayer) : gameState.currentPlayer,
        status,
        winner
      })
    } catch (error) {
      console.error('Invalid move:', error)
    }
  }

  const resetGame = () => {
    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 'X',
      status: 'playing',
      winner: null
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <GameStatus 
        status={gameState.status}
        currentPlayer={gameState.currentPlayer}
        winner={gameState.winner}
      />
      
      <Board 
        board={gameState.board}
        onCellClick={handleCellClick}
        disabled={gameState.status !== 'playing'}
      />
      
      <button
        onClick={resetGame}
        className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        New Game
      </button>
    </div>
  )
}

export default TicTacToe