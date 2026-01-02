import About from "./components/About";
import AnimatedTestimonials from "./components/ui/AnimatedTestimonials";
import { HoverEffect } from "./components/ui/HoverEffect";
import { testimonials } from "./helpers/mockData/common/common";
import HeroSection from "./components/HeroSection";

// Define the hoverItems array
const hoverItems = [
  {
    title: "Web Design",
    description: "We specialize in modern, responsive web design.",
    link: "https://www.kaericature.com/wp-content/uploads/2023/05/custom_avatar3_3d.jpg",
  },
  {
    title: "Mobile App Development",
    description: "Creating user-friendly and powerful mobile apps.",
    link: "https://img.freepik.com/free-psd/3d-render-avatar-character_23-2150611731.jpg?w=996&t=st=1691321776~exp=1691322376~hmac=a1331c275e8b6d0049d4bf2c7a004d7ffdc48589e7a53836b43536aec0a783be",
  },
  {
    title: "Branding & Identity",
    description: "Helping brands create strong identities.",
    link: "https://tse1.mm.bing.net/th?id=OIP.83urcMkKxIhVZ3N4yQFZAAHaHa&w=740&h=740&rs=1&pid=ImgDetMain",
  },
  {
    title: "E-commerce Solutions",
    description: "Providing e-commerce solutions to help businesses grow.",
    link: "https://tse4.mm.bing.net/th?id=OIP.Nm3rFo7qz8uXiI1rmAQ1GQHaHa&w=900&h=900&rs=1&pid=ImgDetMain",
  },
];



const Home = () => {
  return (
    <div className="bg-black text-white">
      <main className="flex items-center justify-center min-h-screen  ">
          <HeroSection />
          {/* <div className="text-center text-white grid">
            <h3 className=" font-bold ">{dashboardMockData.heroTitle}</h3>
            <p className=" text-subTitle mt-28 max-w-2xl mx-auto text-3xl">
              Driven by creativity, fueled by purpose, and inspired by connection, we craft work
              that’s beautiful inside and out—just like the stories we bring to life.
            </p>
             <div className="min-w-2 relative top-20">
             <button className="bg-green-400 text-white font-bold py-2 px-4 rounded">Work With Us</button>
             </div>
          </div> */}
          
      </main>
      <About />

      {/* Pass hoverItems to HoverEffect */}
      <HoverEffect items={hoverItems} />

      {/* Animated Testimonials with testimonials prop */}
      <AnimatedTestimonials testimonials={testimonials} autoplay={true} />

     
    </div>
  );
};

export default Home;
