import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Heart, Shield, Leaf, Award, Waves, Mountain, TreePine, Anchor, Flower2, Sun, Snowflake, LucideIcon } from 'lucide-react';
import { Hero } from '../components/Hero';
import { CottageCard } from '../components/CottageCard';
import { ContactForm } from '../components/ContactForm';
import { cottages, testimonials, activities } from '../data/cottages';

const Icons = {
  Star,
  MapPin,
  Heart,
  Shield,
  Leaf,
  Award,
  Waves,
  Mountain,
  TreePine,
  Anchor,
  Flower2,
  Sun,
  Snowflake
};

export const Home: React.FC = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <Hero />

      {/* Featured Cottages */}
      <section className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Featured Cottages</h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Discover our handpicked selection of luxury cottages, each offering unique charm and breathtaking views of Lake Superior.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {cottages.map((cottage, index) => (
              <CottageCard key={cottage.id} cottage={cottage} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Why Choose Cloud Nine Cottages?</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the perfect blend of luxury, comfort, and natural beauty that sets us apart.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "Award",
                title: "Premium Quality",
                description: "Each cottage is meticulously maintained to the highest standards with luxury amenities and modern comforts."
              },
              {
                icon: "MapPin",
                title: "Prime Location",
                description: "Situated in Paradise, Michigan, offering direct access to Lake Superior's pristine shores and natural wonders."
              },
              {
                icon: "Heart",
                title: "Personalized Service",
                description: "Our dedicated team ensures every detail of your stay is perfect, from arrival to departure."
              },
              {
                icon: "Shield",
                title: "Safety & Security",
                description: "Your peace of mind is our priority with 24/7 support and comprehensive safety measures."
              },
              {
                icon: "Leaf",
                title: "Eco-Friendly",
                description: "Committed to sustainable practices while preserving the natural beauty of our surroundings."
              },
              {
                icon: "Star",
                title: "5-Star Experience",
                description: "Consistently rated as the top vacation rental destination in Michigan's Upper Peninsula."
              }
            ].map((feature, index) => {
              const IconComponent = Icons[feature.icon as keyof typeof Icons] as LucideIcon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                    {IconComponent && <IconComponent className="h-8 w-8 text-blue-600 mx-auto" />}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{feature.title}</h3>
                  <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Paradise, Michigan Awaits</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the natural wonders and unique attractions that make our location truly special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {[
                {
                  icon: "Waves",
                  title: "Lake Superior Shoreline",
                  description: "Miles of pristine sandy beaches and crystal-clear waters perfect for swimming, kayaking, and peaceful walks."
                },
                {
                  icon: "Mountain",
                  title: "Tahquamenon Falls",
                  description: "Just 20 minutes away, witness one of Michigan's most spectacular waterfalls in all its natural glory."
                },
                {
                  icon: "TreePine",
                  title: "Hiawatha National Forest",
                  description: "Explore thousands of acres of pristine wilderness with hiking trails, wildlife viewing, and camping opportunities."
                },
                {
                  icon: "Anchor",
                  title: "Great Lakes Shipwreck Museum",
                  description: "Discover maritime history and the stories of ships that sailed these legendary waters."
                }
              ].map((highlight, index) => {
                const IconComponent = Icons[highlight.icon as keyof typeof Icons] as LucideIcon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      {IconComponent && <IconComponent className="h-6 w-6 text-blue-600" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{highlight.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Paradise Michigan Landscape"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Discover Things to Do in the Area
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Paradise, Michigan offers endless opportunities for adventure and relaxation. Explore the natural wonders that make this destination truly special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{activity.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{activity.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Experiences */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Year-Round Paradise</h2>
            <p className="text-lg sm:text-xl opacity-90 max-w-3xl mx-auto">
              Every season brings its own magic to Paradise, Michigan. Discover what makes each time of year special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                season: "Spring",
                icon: "Flower2",
                description: "Wildflower blooms and migrating birds return to the pristine wilderness.",
                activities: ["Bird Watching", "Hiking", "Photography"]
              },
              {
                season: "Summer",
                icon: "Sun",
                description: "Perfect weather for lake activities and outdoor adventures.",
                activities: ["Swimming", "Kayaking", "Beach Days"]
              },
              {
                season: "Fall",
                icon: "Leaf",
                description: "Spectacular fall foliage transforms the landscape into a colorful masterpiece.",
                activities: ["Leaf Peeping", "Hiking", "Cozy Evenings"]
              },
              {
                season: "Winter",
                icon: "Snowflake",
                description: "Winter wonderland with snow-covered forests and frozen lake views.",
                activities: ["Snowshoeing", "Ice Fishing", "Fireside Relaxation"]
              }
            ].map((season, index) => {
              const IconComponent = Icons[season.icon as keyof typeof Icons] as LucideIcon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="bg-white/10 p-4 rounded-full w-20 h-20 mx-auto mb-6 backdrop-blur-sm">
                    {IconComponent && <IconComponent className="h-12 w-12 mx-auto text-white" />}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{season.season}</h3>
                  <p className="text-white/90 mb-6 leading-relaxed">{season.description}</p>
                  <div className="space-y-2">
                    {season.activities.map((activity, idx) => (
                      <div key={idx} className="bg-white/10 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        {activity}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stay Tuned Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center relative z-10"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6">
              Stay Tuned for an Extraordinary Experience Launching Soon!
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
              We're putting the finishing touches on something amazing. Get ready for new amenities, exclusive experiences, and unparalleled luxury that will make your stay even more memorable.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-xl">
                Notify Me When Available
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">What Our Guests Say</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our valued guests have to say about their experiences at Cloud Nine Cottages.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 group"
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed text-lg italic">"{testimonial.comment}"</p>
                <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />
    </div>
  );
};