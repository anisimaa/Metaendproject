import "./Nav.css"

function Nav() {
  return (
    <nav>
        <div className="logo">
            <img src="./logolittlelemon.jpg" alt="logo"></img>
        </div>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#book">Book</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Nav;