import { Link } from 'react-router-dom'
import './NavBar.css'

export default function NavBar(){
    return(
    
    <nav class="navbar">
  <div class="logo">MyBrand</div>

  <ul class="nav-links">
    <li><Link to={'/addUser'}>ADD NEW USER</Link></li>
  </ul>
</nav>

    )
}