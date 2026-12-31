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
            <div className=''>
                <button onClick={()=>setOpen((prev)=>!prev)} className='fa-solid fa-bars'></button>
                {open && 
                    <div>
                        <button className='' onClick={()=>handleClick('quizzes')}>Quizzes</button>
                        <button className='' onClick={()=>handleClick('reviews')}>Reviews</button>
                        <button className='' onClick={()=>handleClick('vocabs')}>Vocabs</button>
                    </div>
                }
            </div>
            
        </>
    )
}