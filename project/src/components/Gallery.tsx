import React from 'react';

export default function Gallery() {
  // Using placeholder images for now - you can replace with actual project photos
  const galleryImages = [
    {
      src: "/api/placeholder/400/300",
      alt: "Lifted truck with LED light bar",
      title: "Complete Lift Kit Installation"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "Custom bull bar installation",
      title: "Heavy Duty Bull Bar"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "LED lighting setup",
      title: "Custom LED Lighting"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "Suspension work",
      title: "Performance Suspension"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "Custom fabrication work",
      title: "Custom Fabrication"
    },
    {
      src: "/api/placeholder/400/300",
      alt: "Complete truck transformation",
      title: "Full Transformation"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Work</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">See the quality and craftsmanship in every project we complete</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-semibold">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Want to see your truck transformed like these? Get in touch today!
          </p>
          <a 
            href="#contact" 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300 inline-block"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
