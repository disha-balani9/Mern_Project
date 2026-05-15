import "./Hero.css";
export default function Hero() {
  return (
    <section className="hero">

      <div className="fruit left">
        <img src="/1.png" alt="burst" className="best" />
        <img src="/2.png" alt="fruit" className="character" />

      </div>

      <div className="hero-content">
        <h1>
          Treat yourself <br />
          with something <br />
          <span>fresh & tasty!</span>
        </h1>

        <button className="btn">LEARN MORE</button>

        <p className="time" >
          open from <span>8 am - 10 pm</span>
        </p>


      </div>

      <div className="fruit right">
       <img src="/3.png" alt="fruit" />
        <img src="/4.png" alt="fruit" />
        <div className="heading">
        <p><b>Treat yourself</b></p>
        <p><b>with something fresh</b></p>
        <p><b>and tasty!</b></p>
        </div>
      </div>

    </section>
  );
}