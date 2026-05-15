import "./Navbar.css";
export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
        quirky <br /> -fruity
      </h2>

      <ul>
        <li className="active">Home</li>
        <li>Beverages</li>
        <li>Stores</li>
        <li>About</li>
      </ul>
    </nav>
  );
}