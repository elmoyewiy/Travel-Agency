import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      message:
        "TravVoyage made our honeymoon absolutely magical. Every detail was perfect, from the hotel to the guided tours. Highly recommend!",
    },
    {
      name: "Michael Chen",
      rating: 5,
      message:
        "Best travel agency I've ever worked with. They understood exactly what we wanted and delivered beyond expectations. Will book again!",
    },
    {
      name: "Emma Rodriguez",
      rating: 5,
      message:
        "Professional, responsive, and truly care about creating unforgettable experiences. Our family trip to Europe was seamless thanks to them.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-gray-600 text-lg">
            Real experiences from real adventurers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-orange-500 text-orange-500"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  &quot;{testimonial.message}&quot;
                </p>
                <p className="font-semibold text-gray-800">
                  {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
