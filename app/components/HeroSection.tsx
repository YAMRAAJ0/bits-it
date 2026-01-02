export default function HeroSection() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="flex flex-col justify-center items-center text-center flex-grow w-50vh h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/10/82/6e/10826eccb2ff33cbd08c7e460dcd73c9.gif')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full h-full flex flex-col justify-center items-center">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold mb-4 text-white leading-tight">
            DISTINCT BY
            <br />
            DESIGN
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl tracking-widest text-gray-200">
            YOUR WEBSITE AWAITS
          </p>

          {/* Button */}
          <div className="mt-8">
            <button className="border border-white rounded-full px-6 py-3 text-sm sm:text-lg font-bold hover:bg-white hover:text-black transition">
              SCROLL
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
