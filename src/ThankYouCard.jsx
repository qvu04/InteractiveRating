import React from 'react'
const ThankYouCard = ({ selectedNumber }) => {
    return (
        <div className='flex items-center justify-center flex-col w-[90%] xl:w-[30%] bg-gray-950 p-7 rounded-3xl'>
            <img src="/images/illustration-thank-you.svg" alt="thank-you" />
            <p className='mt-5 border-none text-center px-4 py-2 rounded-2xl bg-gray-900 text-sm text-orange-500'>You selected {selectedNumber} out of 5</p>
            <p className='mt-5 text-white text-2xl'>Thank you!</p>
            <p className='mt-5 text-gray-500 text-center'>We appreciate you talking the time to give a rating. If you ever need
                more support, don't hesiate to get it touch</p>
        </div>
    )
}

export default ThankYouCard