import { FaGithub, FaLinkedin } from "react-icons/fa";
import 'boxicons/css/boxicons.min.css';
import { useState } from "react";

const Header = () => {
  const [activeSection, setActiveSection] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const toggleMobileMenu = () => {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
    }
  };

  const handleMenuItemClick = (sectionName) => {
    setActiveSection(sectionName);
    setIsOpen(false);

    // scroll to that section
    const element = document.getElementById(sectionName);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full flex justify-between items-center py-4 px-4 lg:px-20 bg-black bg-opacity-70 backdrop-blur-md z-50">

      {/* Logo */}
      <div className="text-lg font-semibold cursor-pointer">
        <span className="text-[#e99b63]">&lt;</span>
        <span className="text-white">Vedika</span>
        <span className="text-white">Singh</span>
        <span className="text-[#e99b63]">/</span>
        <span className="text-[#e99b63]">&gt;</span>
      </div>

      {/* Desktop Navbar */}
      <nav className="hidden md:flex items-center gap-12">
        {["About", "Skills", "Projects", "Experience", "Education"].map((item) => (
          <a
            key={item}
            onClick={() => handleMenuItemClick(item)}
            className={`text-base tracking-wider z-50 hover:text-[#e99b63] ${
              activeSection === item ? "text-[#e99b63]" : "text-gray-300"
            }`}
          >
            {item}
          </a>
        ))}

        {/* Social Media */}
        <div className="hidden md:flex space-x-4">
          <a
            href="https://github.com/vedikasiiingh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#e99b63]"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/vedika-singh-a6947b217/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#e99b63]"
          >
            <FaLinkedin size={24} />
          </a>
        </div>
      </nav>

      {/* Mobile Menu Button */}
      <button onClick={toggleMobileMenu} className="md:hidden text-3xl p-2 z-50">
        <li className="bx bx-menu"></li>
      </button>

      {/* Mobile Menu */}
      <div
        id="mobileMenu"
        className="hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur-md"
      >
        <nav className="flex flex-col gap-6 item-center">
          {["About", "Skills", "Projects", "Experience", "Education"].map((item) => (
            <a
              key={item}
              onClick={() => handleMenuItemClick(item)}
              className={`text-base tracking-wider z-50 hover:text-[#e99b63] ${
                activeSection === item ? "text-[#e99b63]" : "text-gray-300"
              }`}
            >
              {item}
            </a>
          ))}

          {/* Social Media */}
          <div className="flex space-x-4">
            <a
              href="https://github.com/vedikasiiingh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#e99b63]"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/vedika-singh-a6947b217/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#e99b63]"
            >
              <FaLinkedin size={24} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
