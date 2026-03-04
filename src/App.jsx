import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RatingCard from './RatingCard'

function App() {
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = () => {
    setIsSubmitted(prev => !prev);
  }
  return (
    <>
      <div className='min-h-screen w-full flex items-center justify-center bg-black'>
        <RatingCard
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
          isSubmitted={isSubmitted}
          handleSubmit={handleSubmit}
        />
      </div>
    </>
  )
}
export default App
