import { Link } from 'react-router-dom'


const NotFound = () => {
    return (
        <div>
            <div className='top-container'>
                
            </div>
            <div className='bottom-container'>
                <h1 className='logo-name'> <i class="fa-solid fa-ban"></i> Not Found</h1>
                <Link to={'/home'}><button>Go to Home</button></Link>
            </div>
        </div>
    )
}
export default  NotFound
