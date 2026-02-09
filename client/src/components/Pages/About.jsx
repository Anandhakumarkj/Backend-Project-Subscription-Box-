import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Boxify</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We're passionate about bringing joy and discovery to your doorstep every month through carefully curated subscription boxes.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2020, Boxify was born from a simple idea: everyone deserves to discover amazing products 
                that bring joy and excitement to their lives. What started as a small team of passionate curators 
                has grown into a community of thousands of happy subscribers.
              </p>
              <p className="text-gray-600 mb-4">
                We believe that the best discoveries happen when you least expect them. That's why we carefully 
                select each item in our subscription boxes, ensuring that every unboxing experience is filled 
                with wonder and delight.
              </p>
              <p className="text-gray-600">
                From gourmet treats to tech gadgets, beauty essentials to fitness gear, we're committed to 
                bringing you the highest quality products from around the world, delivered right to your doorstep.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl p-8 text-white text-center">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold mb-2">10,000+</h3>
              <p className="text-purple-100">Happy Subscribers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To create moments of joy and discovery through thoughtfully curated subscription boxes that bring 
              the world's best products to your doorstep.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Curated Excellence</h3>
              <p className="text-gray-600">
                Every product is handpicked by our expert curators to ensure the highest quality and relevance.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Global Discovery</h3>
              <p className="text-gray-600">
                We source products from around the world to bring you unique and exciting discoveries.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">💝</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Joyful Experience</h3>
              <p className="text-gray-600">
                We believe in creating moments of happiness and surprise with every box we deliver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                👨‍💼
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Alex Johnson</h3>
              <p className="text-gray-600 mb-2">Founder & CEO</p>
              <p className="text-sm text-gray-500">
                Passionate about creating amazing experiences and building a community of discovery.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                👩‍💼
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Sarah Chen</h3>
              <p className="text-gray-600 mb-2">Head of Curation</p>
              <p className="text-sm text-gray-500">
                Expert in finding the most unique and exciting products from around the world.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                👨‍💻
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Mike Rodriguez</h3>
              <p className="text-gray-600 mb-2">Tech Lead</p>
              <p className="text-sm text-gray-500">
                Building the technology that makes discovery seamless and enjoyable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="text-3xl">✨</div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Quality First</h3>
                <p className="text-gray-600">
                  We never compromise on quality. Every product in our boxes meets our high standards.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">🤝</div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Customer Focus</h3>
                <p className="text-gray-600">
                  Our customers are at the heart of everything we do. Your satisfaction is our priority.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">🌱</div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Sustainability</h3>
                <p className="text-gray-600">
                  We're committed to eco-friendly practices and sustainable packaging solutions.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">🎉</div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Joy & Discovery</h3>
                <p className="text-gray-600">
                  We believe in creating moments of happiness and wonder with every delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 