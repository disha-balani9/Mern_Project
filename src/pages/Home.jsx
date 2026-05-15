import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
import Products from "../components/Products";
import Try from "../components/Try";
import Final from "../components/Final";
import Testimonial from "../components/Testimonial";
import Form from "../components/Form";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="main">
      <Navbar />
      <Hero />
      <Banner />
      <Products />
      <Try />
      <Final />
      <Testimonial />
      <Form/>
      <Footer/>
    </div>
  );
}