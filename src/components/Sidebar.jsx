import'./Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'

export default function Sidebar({links, close}){
    return(
        <div className="sidebar" onClick={close}>
             {links.map(link =>( <Link className="sidebar-link " key={link.name} to={link.path} onClick={close}><FontAwesomeIcon icon={link.icon}/>{link.name}</Link>))}
        </div>
    )
}