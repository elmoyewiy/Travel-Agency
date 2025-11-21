export function Destinations() {
  const destinations = [
    {
      name: "Tokyo, Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    },
    {
      name: "Swiss Alps, Switzerland",
      image:
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
    },
    {
      name: "Venice, Italy",
      image:
        "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800",
    },
    {
      name: "Ubud, Bali",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    },
  ];

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Destination Highlights
          </h2>
          <p className="text-gray-600 text-lg">
            Discover breathtaking locations around the globe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, index) => (
            <div
              key={index}
              className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold">{dest.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
