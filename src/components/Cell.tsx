import { CellValue } from '@/types/game'

interface CellProps {
  value: CellValue
  onClick: () => void
  disabled?: boolean
}

const Cell: React.FC<CellProps> = ({ value, onClick, disabled = false }) => {
  const getCellContent = () => {
    if (!value) return ''
    return value
  }

  const getCellStyles = () => {
    const baseStyles = "w-16 h-16 bg-white rounded-md flex items-center justify-center text-2xl font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
    
    if (disabled) {
      return `${baseStyles} cursor-not-allowed`
    }
    
    if (value) {
      return `${baseStyles} cursor-default ${value === 'X' ? 'text-blue-600' : 'text-red-600'}`
    }
    
    return `${baseStyles} cursor-pointer hover:bg-gray-50 hover:scale-105`
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || value !== null}
      className={getCellStyles()}
      aria-label={value ? `Cell filled with ${value}` : 'Empty cell'}
    >
      {getCellContent()}
    </button>
  )
}

export default Cell