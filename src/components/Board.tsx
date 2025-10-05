import Cell from './Cell'
import { Board as BoardType } from '@/types/game'

interface BoardProps {
  board: BoardType
  onCellClick: (index: number) => void
  disabled?: boolean
}

const Board: React.FC<BoardProps> = ({ board, onCellClick, disabled = false }) => {
  return (
    <div className="grid grid-cols-3 gap-2 bg-gray-300 p-2 rounded-lg">
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          disabled={disabled}
        />
      ))}
    </div>
  )
}

export default Board