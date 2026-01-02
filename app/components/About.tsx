import { aboutUsMockData } from "../helpers/mockData/about-us/aboutUsMockData";

const About = () => {
  return (
    <>
      {/* About Section */}
      <div className="hero bg-black bg-base-200 h-auto mt-10 w-full px-4 md:px-10 ">
        <div className="hero-content flex flex-row-reverse items-center justify-between">
          <img
            src="/img/working-1.webp"
            alt="Box Office News"
            className="max-w-sm rounded-lg shadow-2xl"
          />
          <div className="flex-col">
            <h1 className="text-5xl text-slate-50 font-bold py-10 px-4">{aboutUsMockData.title}</h1>
            <p className="py-8 text-stone-50 px-4">{aboutUsMockData.shortDescription}
            </p>
            
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
