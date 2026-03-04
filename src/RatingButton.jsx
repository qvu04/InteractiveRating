import React from 'react'
const RatingButton = ({ buttons, isSelected, setSelectedNumber }) => {
    const dynamicStyle = isSelected ? "bg-white text-black" : "text-gray-500 hover:bg-orange-500 hover:text-black"
    return (
        <div>
            <button onClick={() => { setSelectedNumber(buttons) }} className={`border-none bg-gray-900 rounded-3xl w-10 h-10 xl:w-12 xl:h-12 text-sm flex items-center transition duration-300 justify-center cursor-pointer ${dynamicStyle}`}>{buttons}</button>
        </div>
    )
}

export default RatingButton