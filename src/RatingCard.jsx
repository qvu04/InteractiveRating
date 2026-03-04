import React from 'react'
import RatingButton from './RatingButton';
import ThankYouCard from './ThankYouCard';
const RatingCard = ({ selectedNumber, setSelectedNumber, isSubmitted, handleSubmit }) => {
    const number = [1, 2, 3, 4, 5];
    const handleCheck = () => {
        if (selectedNumber) {
            handleSubmit();
        } else {
            alert("Bạn vui lòng chọn số sao cần đánh giá!");
        }
    }
    return (
        <>
            {isSubmitted ? (
                <ThankYouCard selectedNumber={selectedNumber} />
            ) : (
                <div className='flex flex-col w-[90%] xl:w-[30%] bg-gray-950 p-7 xl:p-9 rounded-2xl'>
                    <div className='border-none bg-gray-900 rounded-3xl w-10 h-10 items-center justify-center flex mb-5 xl:mb-8'>
                        <img src="/images/icon-star.svg" alt="star" />
                    </div>
                    <p className='text-white text-2xl mb-5'>How did we do?</p>
                    <p className='text-gray-500'>Please let us know how we did with your support request. All feedback
                        is appreciated to help us improve our offering!
                    </p>
                    <div className='flex gap-5 xl:gap-7 mt-5 mb-5'>
                        {number.map(item => (
                            <RatingButton isSelected={selectedNumber === item} buttons={item} setSelectedNumber={setSelectedNumber} />
                        ))}
                    </div>
                    <button onClick={handleCheck} className='border-none w-70 text-sm xl:w-90 hover:bg-white transition duration-300 cursor-pointer bg-orange-500 p-2 rounded-3xl font-bold'>SUBMIT</button>
                </div>
            )}
        </>
    )
}
export default RatingCard