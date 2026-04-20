import { NavLink } from 'react-router';
import { useState } from 'react';
import DeskTopMenu from './DeskTopMenu';
import Icons from './Icons';
import { RxHamburgerMenu } from 'react-icons/rx';
import { GiTireIronCross } from 'react-icons/gi';
import MobileMenu from './MobileMenu';

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* LEFT (Desktop Menu) */}

        {/* LOGO */}
        <NavLink to="/" className="text-2xl font-bold mx-auto md:mx-0">
          Bloom Heaven
        </NavLink>
        <div className="hidden md:flex">
          <DeskTopMenu />
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          {/* Icons (only desktop) */}
          <div className="hidden md:flex">
            <Icons className="flex gap-4 text-xl" />
          </div>

          {/* Hamburger (only mobile) */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
            {open ? <GiTireIronCross /> : <RxHamburgerMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && <MobileMenu setOpen={setOpen} />}
    </header>
  );
}

export default Header;
