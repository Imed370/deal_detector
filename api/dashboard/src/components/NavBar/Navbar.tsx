import { useState } from "react";
import{
    Nav,
    NavLogo,
    NavLogoLink,
    NavMenu,
    NavItem,
    NavLinks,
    Hamburger
} from "./Navbar.elements"



const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <>
            <div className="navbar">
                <Nav>
                    <NavLogoLink className="link" to="/">
                        <NavLogo src="/NavLogo.png" />
                    </NavLogoLink>
                    <NavMenu open={menuOpen}>
                        <NavItem>
                            <NavLinks className="link" to="/" onClick={() => setMenuOpen(false)}>Dashboard</NavLinks>
                        </NavItem>
                        <NavItem>
                            <NavLinks className="link" to="/" onClick={() => setMenuOpen(false)}>Results</NavLinks>
                        </NavItem>
                        <NavItem>
                            <NavLinks className="link" to="/" onClick={() => setMenuOpen(false)}>Analytics</NavLinks>
                        </NavItem>
                        <NavItem>
                            <NavLinks className="link" to="/" onClick={() => setMenuOpen(false)}>Settings</NavLinks>
                        </NavItem>
                    </NavMenu>
                    <Hamburger onClick={() => setMenuOpen(!menuOpen)}>☰</Hamburger>
                </Nav>
            </div>
        </>
    )
}
export default Navbar