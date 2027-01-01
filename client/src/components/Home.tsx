import { useNavigate } from 'react-router-dom'
export default function Home() {
    const navigate = useNavigate()
    function handleClick() {
        navigate('/')
    }
    return(
        <>
            <button className='w-12 bg-(--pink) flex justify-center items-center text-white hover:cursor-pointer hover:bg-(--med-pink) active:bg-(--dar-pink)' onClick={()=>handleClick()}>
                <i className='fa-solid fa-house'></i>
            </button>
        </>
    )
}