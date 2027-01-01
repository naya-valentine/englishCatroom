import Menu from './Menu'
import Home from './Home'
import colorLogo from '../images/colorLogo.png'
export default function Header() {
    
    return(
        <>
            <div className='bg-white w-full h-12 flex flex-row justify-between border-b border-gray-200'>
                <Menu />
                <div className='h-full flex items-center'>
                    <img src={colorLogo} className='h-10 w-auto'/>
                </div>
                <Home />
            </div>
        </>
    )
}