import { Link } from 'react-router-dom'
import Home from '../../pages/Home'

function Navbar() {
    return (
        <>
            <ul className='flex justify-between text-5xl'>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/users'>Users</Link></li>
            </ul>
        </>
    )
}

export default Navbar