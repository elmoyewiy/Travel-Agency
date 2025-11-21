import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Compass, MapPin, Package } from "lucide-react";

export function OfferSection() {
  const offers = [
    {
      icon: <MapPin className="h-10 w-10 text-teal-600" />,
      title: "Guided Tours",
      description:
        "Experience destinations with expert local guides who bring stories to life.",
    },
    {
      icon: <Calendar className="h-10 w-10 text-teal-600" />,
      title: "Trip Planning",
      description:
        "Personalized itineraries crafted to match your interests and schedule.",
    },
    {
      icon: <Package className="h-10 w-10 text-teal-600" />,
      title: "Custom Packages",
      description:
        "Tailored travel packages designed specifically for your unique preferences.",
    },
    {
      icon: <Compass className="h-10 w-10 text-teal-600" />,
      title: "Adventure Deals",
      description:
        "Exclusive offers on thrilling adventures and off-the-beaten-path experiences.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            What We Offer
          </h2>
          <p className="text-gray-600 text-lg">
            Comprehensive travel solutions for every journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-shadow duration-300 border-none shadow-md"
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{offer.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {offer.title}
                </h3>
                <p className="text-gray-600">{offer.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
