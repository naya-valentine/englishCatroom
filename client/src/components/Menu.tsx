import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Menu() {
    const [open, setOpen] = useState<boolean>(false)
    const navigate = useNavigate()
    function handleClick(path: string) {
        navigate(`/${path}`)
    }
    return(
        <>
            <div className='w-12 bg-(--pink) relative'>
                <button onClick={()=>setOpen((prev)=>!prev)} className='text-white flex justify-center items-center w-full h-full hover:cursor-pointer hover:bg-(--med-pink) active:bg-(--dar-pink)'>
                    <i className='fa-solid fa-bars'></i>
                </button>
                {open && 
                    <div className='absolute top-full w-40 border border-(--med-gray) z-20 left-0'>
                        <button className='hover:cursor-pointer active:bg-(--med-gray) hover:bg-(--lig-gray) text-(--pink) font-bold w-full h-10 border-b border-(--med-gray)' onClick={()=>handleClick('quizzes')}>Quizzes</button>
                        <button className='hover:cursor-pointer active:bg-(--med-gray) hover:bg-(--lig-gray) text-(--yellow) font-bold w-full h-10 border-b border-(--med-gray)' onClick={()=>handleClick('reviews')}>Reviews</button>
                        <button className='hover:cursor-pointer active:bg-(--med-gray) hover:bg-(--lig-gray) text-(--blue) font-bold w-full h-10' onClick={()=>handleClick('vocabs')}>Vocabs</button>
                    </div>
                }
            </div>
            
        </>
    )
}