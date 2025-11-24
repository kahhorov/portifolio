const navItems = ["About", "Skills", "Projects", "Experience", "Contact"];

function Navbar() {
  function handleMenu() {}

  return (
    <nav className="bg-[#111121] text-white py-4 w-full">
      <div className="contain lg:flex lg:items-center lg:justify-between w-full">
        <div className="flex justify-between items-center">
          <a href="/">Sherjahon</a>
          <button
            className="border border-white py-2 px-5 rounded-md text-white-10 lg:hidden"
            onClick={handleMenu}
          >
            Menu
          </button>
        </div>
        <ul className="list-none hidden lg:flex flex-col lg:flex-row gap-3 lg:gap-8">
          {navItems.map((item, i) => {
            return (
              <li key={i + 1}>
                <a href="#">{item}</a>
              </li>
            );
          })}
        </ul>
        <button className="bg-nav-btn rounded-[14px] py-2 px-6 lg:mt-0 mt-3 hidden lg:block">
          Hire Me
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
