import logo from "../../images/ttitulo.svg";

function Header() {
  return (
    <header className="header page__section">
      <img
        src={logo}
        alt="Around The U.S. logo"
        className="logo header__logo"
      />
      <div className="header__line"></div>
    </header>
  );
}

export default Header;
