import { GameStatus as GameStatusType, Player } from '@/types/game'

interface GameStatusProps {
  status: GameStatusType
  currentPlayer: Player
  winner: Player | null
}

const GameStatus: React.FC<GameStatusProps> = ({ status, currentPlayer, winner }) => {
  const getStatusMessage = () => {
    switch (status) {
      case 'won':
        return `🎉 Player ${winner} wins!`
      case 'draw':
        return "🤝 It's a draw!"
      case 'playing':
        return `Player ${currentPlayer}'s turn`
      default:
        return ''
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'won':
        return 'text-green-600'
      case 'draw':
        return 'text-yellow-600'
      case 'playing':
        return currentPlayer === 'X' ? 'text-blue-600' : 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="text-center mb-6">
      <p className={`text-xl font-semibold ${getStatusColor()}`}>
        {getStatusMessage()}
      </p>
      {status === 'playing' && (
        <p className="text-sm text-gray-500 mt-1">
          Click on an empty cell to make your move
        </p>
      )}
    </div>
  )
}

export default GameStatus