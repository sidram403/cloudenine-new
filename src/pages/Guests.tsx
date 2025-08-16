import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Car, Coffee, Utensils, Shield, Clock, Phone, MapPin } from 'lucide-react';

export const Guests: React.FC = () => {
  const guestInfo = [
    {
      icon: Clock,
      title: "Check-in/Check-out",
      description: "Check-in: 4:00 PM | Check-out: 11:00 AM",
      details: "Early check-in and late check-out available upon request."
    },
    {
      icon: Car,
      title: "Parking",
      description: "Free parking available for all guests",
      details: "Each cottage includes designated parking spaces for your convenience."
    },
    {
      icon: Wifi,
      title: "WiFi & Technology",
      description: "High-speed internet throughout all cottages",
      details: "Stay connected with complimentary high-speed WiFi and Smart TV access."
    },
    {
      icon: Utensils,
      title: "Kitchen Facilities",
      description: "Fully equipped kitchens in every cottage",
      details: "Complete with modern appliances, cookware, and dining essentials."
    }
  ];

  const policies = [
    {
      title: "Cancellation Policy",
      content: "Free cancellation up to 48 hours before your stay. Cancellations within 48 hours are subject to a one-night charge."
    },
    {
      title: "Pet Policy",
      content: "Well-behaved pets are welcome with prior approval. A $50 pet cleaning fee applies per stay."
    },
    {
      title: "Smoking Policy",
      content: "All cottages are smoke-free. Smoking is permitted in designated outdoor areas only."
    },
    {
      title: "Quiet Hours",
      content: "We ask that guests observe quiet hours from 10 PM to 8 AM out of respect for neighbors."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white max-w-4xl mx-auto px-4"
          >
            <h1 className="text-5xl font-bold mb-6">Guest Information</h1>
            <p className="text-xl">Everything you need to know for a perfect stay at Cloud Nine Cottages</p>
          </motion.div>
        </div>
      </section>

      {/* Guest Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Essential Information</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Here's what you need to know to make the most of your stay with us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {guestInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <info.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                    <p className="text-blue-600 font-semibold mb-2">{info.description}</p>
                    <p className="text-gray-600">{info.details}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Policies & Guidelines</h2>
            <p className="text-xl text-gray-600">
              Please review our policies to ensure a smooth and enjoyable stay.
            </p>
          </motion.div>

          <div className="space-y-6">
            {policies.map((policy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{policy.title}</h3>
                <p className="text-gray-600 leading-relaxed">{policy.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Need Assistance?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Our team is here to help make your stay perfect. Don't hesitate to reach out.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-blue-50 rounded-xl p-8 text-center"
            >
              <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Available 24/7 for emergencies</p>
              <p className="text-2xl font-bold text-blue-600">(906) 492-LAKE</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-blue-50 rounded-xl p-8 text-center"
            >
              <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-4">Located in beautiful Paradise, MI</p>
              <p className="text-lg font-semibold text-gray-900">Paradise, Michigan 49768</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};