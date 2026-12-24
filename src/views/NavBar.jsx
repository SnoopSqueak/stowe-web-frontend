import NavBarLink from "./NavBarLink.jsx"

function NavBar() {
  return (
    <header>
        <nav className="flex flex-row justify-evenly bg-[#172391] p-5 mb-5">
            <NavBarLink text="Home" path="/"/>
            <NavBarLink text="About" path="/about"/>
            <NavBarLink text="Contact" path="/contact"/>
        </nav>
    </header>
  )
}

export default NavBar
