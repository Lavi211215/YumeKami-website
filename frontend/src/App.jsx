import "./App.css";
import logo from "./assets/YumeKami.jpeg";

function App() {
return (
<> <div className="bg-glow"></div>
  <nav className="navbar">
    <div className="brand">
      <img src={logo} alt="YumeKami" />
      <h2>YUMEKAMI</h2>
    </div>
  </nav>

  <section className="hero">
    <div className="badge">
      PREMIUM 3D PRINTED COLLECTIBLES
    </div>

    <h1>
      The Future of
      <span> 3D Toys</span>
    </h1>

    <p>
      Unique anime figures, dragons, collectibles and custom
      3D printed creations crafted for dreamers and collectors.
    </p>

    <div className="buttons">
      <button className="primary">
        Coming Soon
      </button>

      <button className="secondary">
        Launching Soon
      </button>
    </div>

    <div className="launch-box">
      <div>
        <h3>🚀 Website Launch</h3>
        <p>Something extraordinary is being printed.</p>
      </div>
    </div>
  </section>

  <section className="features">
    <div className="card">
      <h3>Premium Quality</h3>
      <p>High quality 3D prints with stunning detail.</p>
    </div>

    <div className="card">
      <h3>Custom Designs</h3>
      <p>Unique models made for collectors.</p>
    </div>

    <div className="card">
      <h3>Fast Delivery</h3>
      <p>Safe packaging and reliable shipping.</p>
    </div>
  </section>

  <footer>
    © 2026 YUMEKAMI. All rights reserved.
  </footer>
</>
);
}

export default App;
