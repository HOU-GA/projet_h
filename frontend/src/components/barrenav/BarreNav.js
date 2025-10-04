import React, { useState, useEffect } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../logo/Logo'
import './BarreNav.css'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../JS/actions/AuthAction'

const BarreNav = () => {
  const dispatch = useDispatch()
  const [activeItem, setActiveItem] = useState('/')
  const location = useLocation()

  useEffect(() => {
    setActiveItem(location.pathname)
  }, [location.pathname])

  const navigate = useNavigate()
  const isAuth = useSelector((state) => state.authReducer.isAuth)
  const user = useSelector((state) => state.authReducer.user)

  // CORRECTION ICI : Utiliser role au lieu de isAdmin
  const isAdmin = user && user.role === 'admin'

  // Pour debugger
  //console.log('User object:', user)
  //console.log('User role:', user?.role)
  //console.log('isAdmin calculated:', isAdmin)

  return (
    <div>
      <Navbar className="navbar-modern" data-bs-theme="dark" expand="lg">
        <Container>
          <Logo />
          <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
            Minerva Link
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link 
                as={Link} 
                to="/" 
                className={`nav-link-custom ${activeItem === '/' ? 'active' : ''}`}
                onClick={() => setActiveItem('/')}
              >
                Home
              </Nav.Link>

              {/* Dashboard - condition corrigée avec role */}
              {isAdmin && (
                <Nav.Link 
                as={Link} 
                to="/admin"  // Maintenant pointe vers le layout admin
                className={`nav-link-custom ${activeItem.startsWith('/admin') ? 'active' : ''}`}
                onClick={() => setActiveItem('/admin')}
                >
                  Dashboard
                  </Nav.Link>)}
              
              {isAuth ? (
                <>
                  <Nav.Link 
                    as={Link} 
                    to="/profile" 
                    className={`nav-link-custom ${activeItem === '/profile' ? 'active' : ''}`}
                    onClick={() => setActiveItem('/profile')}
                  >
                    Profile
                  </Nav.Link>
                  <Nav.Link 
                    href="#" 
                    className="nav-link-custom"
                    onClick={() => dispatch(logout(navigate))}
                  >
                    LogOut
                  </Nav.Link>
                </>
              ) : (
                <>
                  <Nav.Link 
                    as={Link} 
                    to="/register" 
                    className={`nav-link-custom ${activeItem === '/register' ? 'active' : ''}`}
                    onClick={() => setActiveItem('/register')}
                  >
                    Register
                  </Nav.Link>
                  <Nav.Link 
                    as={Link} 
                    to="/login" 
                    className={`nav-link-custom ${activeItem === '/login' ? 'active' : ''}`}
                    onClick={() => setActiveItem('/login')}
                  >
                    Login
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default BarreNav