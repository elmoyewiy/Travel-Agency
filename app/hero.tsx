import { ArrowRight } from "lucide-react";

export function  Hero  ()  {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Explore the World with Confidence
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Plan your dream trip effortlessly with expert guidance and real-time support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-teal-600 text-white px-8 py-3 rounded-full hover:bg-teal-700 transition flex items-center justify-center space-x-2">
            <span>Start Booking</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button className="bg-white text-gray-800 px-8 py-3 rounded-full hover:bg-gray-100 transition flex items-center justify-center space-x-2">
            <span>View Packages</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
