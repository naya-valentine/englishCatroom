import whiteLogo from '../images/whiteLogo.png'
export default function Footer() {
    return(
        <>
            <div className='w-full h-12 bg-linear-to-r from-(--pink) via-(--yellow) to-(--blue) flex flex-row justify-between items-center px-3 rounded-t-2xl mt-auto'>
                <img src={whiteLogo} className='h-10 w-auto'></img>
                <div className='flex flex-row space-x-1 text-white items-center'>
                    <p className='font-bold'>Contact us : </p>
                    <a className='hover:text-(--lig-gray)' href='https://www.instagram.com/allthesame_plg_br?jplx=MThwa2ZncHplY2N5cQ%3D%3D&utm_source=qr'>
                        <i className='fa-brands fa-instagram'></i>
                    </a>
                    <a className='hover:text-(--lig-gray)' href='mailto:naya.valentine.tiramisu@gmail.com'>
                        <i className='fa-regular fa-envelope'></i>
                    </a>
                </div>
            </div>
        </>
    )
}