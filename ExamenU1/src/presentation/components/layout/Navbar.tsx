import { useState } from "react";

export const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log(isMenuOpen);
  };

    return (
        <nav className="bg-blue-600 p-4 flex items-center justify-between">
            <span className="font-bold text-xl p-4 text-white">
                GameStore
            </span>
        </nav>
    )
}