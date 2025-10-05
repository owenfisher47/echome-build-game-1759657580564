import TicTacToe from '@/components/TicTacToe'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Tic Tac Toe
        </h1>
        <TicTacToe />
      </div>
    </main>
  )
}