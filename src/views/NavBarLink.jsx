import { NavLink } from 'react-router'

function NavBarLink({text="Home", path="/"}) {
  return (
    <>
      <NavLink to={path}>
        {({ isActive }) => (
          <h2 className={`text-2xl font-bold ${isActive ? 'underline' : ''}`}>{text}</h2>
        )}
      </NavLink>
    </>
  )
}

export default NavBarLink


