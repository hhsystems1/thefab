import React from 'react';
import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Mike Johnson",
      location: "Victoria, TX",
      rating: 5,
      review: "Absolutely amazing work! They transformed my F-150 with a lift kit and LED lights. Professional service and fair pricing."
    },
    {
      name: "Sarah Davis",
      location: "Cuero, TX", 
      rating: 5,
      review: "The team at THE FAB did an incredible job on my husband's truck. Custom bull bar looks fantastic and the installation was perfect."
    },
    {
      name: "Carlos Rodriguez",
      location: "Port Lavaca, TX",
      rating: 5,
      review: "Best truck shop in the area! They installed my suspension setup and the ride quality is amazing. Highly recommend!"
    },
    {
      name: "Jennifer Smith",
      location: "Goliad, TX",
      rating: 5,
      review: "Great experience from start to finish. They listened to what I wanted and delivered exactly that. Will definitely be back!"
    },
    {
      name: "David Wilson",
      location: "Victoria, TX",
      rating: 5,
      review: "Professional, knowledgeable, and fair pricing. My truck has never looked better. THE FAB is the real deal!"
    },
    {
      name: "Lisa Martinez",
      location: "Yoakum, TX",
      rating: 5,
      review: "Outstanding custom work! They fabricated exactly what I needed for my truck. Quality craftsmanship you can trust."
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Customers Say</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Real reviews from satisfied truck owners across Victoria, Texas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <div className="flex items-center mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">"{review.review}"</p>
              <div className="border-t border-gray-600 pt-4">
                <p className="font-semibold text-white">{review.name}</p>
                <p className="text-sm text-gray-400">{review.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-red-600 bg-opacity-20 backdrop-blur-sm p-8 rounded-lg border border-red-500">
            <h3 className="text-2xl font-bold mb-4">Join Our Satisfied Customers</h3>
            <p className="text-lg text-gray-300 mb-6">
              Experience the quality and service that keeps our customers coming back. 
              Your truck deserves the best!
            </p>
            <a 
              href="#contact" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300 inline-block"
            >
              Get Your Quote Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
