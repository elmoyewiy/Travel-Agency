import { PlaneTakeoff } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 bg-teal-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Explore?
        </h2>
        <p className="text-xl text-teal-100 mb-8">
          Start planning your next adventure today with personalized travel
          experiences.
        </p>
        <button className="bg-white text-teal-600 px-10 py-4 rounded-full hover:bg-gray-100 transition flex items-center space-x-2 mx-auto text-lg font-semibold">
          <span>Get Started</span>
          <PlaneTakeoff className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
