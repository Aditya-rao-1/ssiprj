import { Link as LinkScroll } from "react-scroll";
import { useEffect, useState } from "react";
import clsx from "clsx";

const Header = () => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const NavLink = ({ title }) => (
    <LinkScroll
      onClick={() => setIsOpen(false)}
      to={title}
      offset={-100}
      spy
      smooth
      activeClass="nav-active"
      className="base-bold text-white uppercase transition-colors duration-500 cursor-pointer hover:text-[#e8b962] max-lg:my-4 max-lg:h5"
    >
      {title}
    </LinkScroll>
  );

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 z-50 w-full transition-all duration-500 max-lg:py-4",
        "py-10",
        hasScrolled && "py-2 bg-black-100 backdrop-blur-[8px]"
      )}
    >
      <div className="container flex h-14 items-center justify-between max-lg:px-5">

        <div className="flex items-center z-20 gap-4">
          <LinkScroll
            to="Home"
            offset={-250}
            spy
            smooth
            className={clsx("transition-transform duration-500 cursor-pointer flex items-center")}
          >
            <img
              src="/logo.png"
              alt="logo"
              className={clsx(
                "block transition-all duration-300",
                // make logo responsive on small screens without changing desktop size
                isOpen ? "w-[120px] max-lg:w-[110px] max-sm:w-[90px]" : "w-[200px] max-lg:w-[140px] max-sm:w-[110px]"
              )}
            />

          </LinkScroll>
          <h1 className="uppercase font-bold leading-none select-none whitespace-nowrap text-[26px] md:text-[32px] text-gray-300 max-lg:text-[18px]">
            SSI PREDICTOR
          </h1>

        </div>

        <div
          className={clsx(
            // keep the original intention but ensure overlay styles behave on mobile
            "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-[#000000]",
            // start hidden on mobile, visible when open
            "max-lg:opacity-0 max-lg:pointer-events-none",
            isOpen && "max-lg:opacity-100 max-lg:pointer-events-auto"
          )}
        >
          <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-auto sidebar-before max-md:px-4">

            <nav className="max-lg:relative max-lg:z-20 max-lg:my-auto">
              <ul className="flex max-lg:block max-lg:px-8 max-lg:space-y-3 items-center">

                <li className="nav-li flex items-center gap-3">
                  <NavLink title="Home" />
                  <div className="dot" />
                  <NavLink title="How to use" />
                  <div className="dot" />
                  <NavLink title="FAQ" />
                  <div className="dot" />
                  <NavLink title="About Us" />

                </li>

              </ul>
            </nav>
          </div>
        </div>

        <button
          className="lg:hidden z-20 size-10 border-2 border-[#1959AD]/25 rounded-full flex justify-center items-center"
          onClick={() => setIsOpen((prevState) => !prevState)}
        >
          <img
            src={`/${isOpen ? "close" : "magic"}.svg`}
            alt="magic"
            className="size-1/2 object-contain"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
