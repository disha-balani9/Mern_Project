import "./Banner.css";
export default function Banner() {
  return (
    <>
      {/* EXISTING BANNER (TOP GREEN SECTION) */}
      <section className="banner">
        <div className="banner-left">
          <p> <b>Lorem ipsum dolor sit amet</b>
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
          <button className="btn-dark">SEE MENU</button>
        </div> <div className="banner-centre"> <img src="/5.png" />
          <h2 className="burst1"> Deliciously Fresh!</h2> </div>
        <div className="banner-right">
          <img src="/6.png" alt="character" />
         
        </div>
      </section>

      {/* 🔥 NEW SECTION: FAVORITES */}
      <section className="favorites">

        <h1 className="fav-title">All time Favorites</h1>

        <div className="fav-content">

          {/* LEFT IMAGE */}
          <img src="/13.png" className="fav-img" />

          {/* RIGHT MENU */}
          <div className="menu">

            <div className="menu-box">
              <h3>SMOOTHIES</h3>
              <ul>
                <li>Papaya Smoothie <span>$2.30</span></li>
                <li>Apple Smoothie <span>$2.30</span></li>
                <li>Pineapple Smoothie <span>$2.30</span></li>
                <li>Cherry Smoothie <span>$2.30</span></li>
              </ul>
            </div>

            <div className="menu-box">
              <h3>FRESH JUICE</h3>
              <ul>
                <li>Papaya Fresh Juice <span>$2.30</span></li>
                <li>Apple Fresh Juice <span>$2.30</span></li>
                <li>Pineapple Fresh Juice <span>$2.30</span></li>
                <li>Cherry Fresh Juice <span>$2.30</span></li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 🔥 NEW SECTION: SUMMER */}
      <section className="summer">

        <div className="summer-left">
          <h1>
            Beat summer <br />
            heat with <br />
            <span>quirky fruity!</span>
          </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <button className="btn-dark">SEE MORE</button>
        </div>
<div className="summer-right">
  <div className="image-stack">
    <img src="/8.png" alt="summer" className="img-base" />
    <img src="/9.png" alt="summer" className="img-top" />
  </div>
</div>
      </section>
  
    
    
  
  

    </>
    
  );
}