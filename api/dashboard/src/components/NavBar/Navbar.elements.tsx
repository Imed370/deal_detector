import styled from "styled-components"
import {Link} from "react-router-dom"


export const Nav = styled.nav`
    height: 80px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #010715;

    @media screen and (max-width:960px){
        height: 60px;
    }
`;

export const NavLogo = styled.img`
    width: 250px;
    @media screen and (max-width:960px){
        width: 200px;
    }
`;

export const NavLogoLink = styled(Link)`
    margin-left: 1rem;
`;

export const NavMenu = styled.ul<{ open?: boolean }>`
    display: flex;
    flex-direction: row;
    list-style: none;
    margin-right: 80px;
    margin-top: 0;
    margin-bottom: 0;

    @media screen and (max-width:960px){
        display: ${({ open }) => (open ? "flex" : "none")};
        flex-direction: column;
        position: absolute;
        top: 60px;
        right: 0px;
        background: #111;
        padding: 10px;
        width: 200px;
        margin-right: 0;
    }
`;

export const Hamburger = styled.div`
  display: none;
  margin-right: 20px;
  font-size: 24px;
  cursor: pointer;
  color: #ffffff;

  @media (max-width: 768px) {
    display: block;
  }
`;

export const NavItem = styled.li`
    margin: 1rem 1rem;
`;

export const NavLinks = styled(Link)`
    font-weight: bold;
`;