function Navbar() {
  return (
    <header
      style={{
        backgroundColor: "#0f172a",
        padding: "20px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: "0",
      }}
    >
      {/* Logo */}

      <h1
        style={{
          color: "#38bdf8",
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        GAURAV
      </h1>

      {/* Navigation */}

      <nav
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <a href="#" style={navStyle}>Home</a>
        <a href="#about" style={navStyle}>About</a>
        <a href="#skills" style={navStyle}>Skills</a>
        <a href="#projects" style={navStyle}>Projects</a>
        <a href="#contact" style={navStyle}>Contact</a>
      </nav>
    </header>
  )
}

const navStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
}

export default Navbar