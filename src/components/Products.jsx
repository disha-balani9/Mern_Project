import "./Products.css";

export default function Product() {
  return (
    <section className="products">

      <div className="card">
        <div className="img-container">
          <img src="10.png" className="bg-img" />
          <img src="11.png" className="top-img" />
        </div>
        <h3>Orange Juice</h3>
        <p>$3.20</p>
        <button>ADD TO CART</button>
      </div>

      <div className="card">
        <div className="img-container">
          <img src="10.png" className="bg-img" />
          <img src="7.png" className="top-img" />
        </div>
        <h3>Pineapple Juice</h3>
        <p>$3.20</p>
        <button>ADD TO CART</button>
      </div>

      <div className="card">
        <div className="img-container">
          <img src="10.png" className="bg-img" />
          <img src="6.png" className="top-img" />
        </div>
        <h3>Papaya Juice</h3>
        <p>$3.20</p>
        <button>ADD TO CART</button>
      </div>

    </section>
  );
}