import ProductDetails from '../pages/ProductDetails'
import './sidebar.css'
import { Link } from 'react-router-dom'


function SideBar() {
    return (
        <div className='sidebar-content'>
            <ul className='list-unstyled'>
                <li>
                    <Link to={'/products'}>Get all products</Link>
                </li>
                <li>
                    <Link to={"./categories"}>Get all categories</Link>
                </li>
            </ul>
        </div>
    );
}

export default SideBar
