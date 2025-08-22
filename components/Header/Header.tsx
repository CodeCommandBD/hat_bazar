import React from "react";
import Container from "../Common/Container";
import Logo from "../Common/Logo";
import SearchBar from "./SearchBar";
import Offer from "./Offer";
import Deal from "./Deal";
import Account from "./Account";
import CartIcon from "./CartIcon";
import MobileMenu from "./MobileMenu";

const Header = () => {
  return (
    <header className="py-5 bg-black z-50 text-white/80 sticky top-0">
      <Container className="flex items-center justify-between gap-5">
        <div className="flex items-center gap-2 lg:gap-0">
          {/* Mobile Menu */}
          <MobileMenu></MobileMenu>
          {/* LOGO */}
          <Logo></Logo>
        </div>
        <div className="flex items-center gap-5 lg:flex-1">
          {/* SearchBar */}
          <SearchBar></SearchBar>
          {/* Offer */}
          <Offer></Offer>
          {/* Deal */}
          <Deal></Deal>
          {/* CartIcon */}
          <CartIcon></CartIcon>
          {/* Account */}
          <Account></Account>
        </div>
      </Container>
    </header>
  );
};

export default Header;
