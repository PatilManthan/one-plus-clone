import { motion } from 'framer-motion';
import { Heart, Users, Zap, Globe } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Never Settle',
    description:
      'We challenge convention and push boundaries to deliver exceptional products that exceed expectations.',
  },
  {
    icon: Users,
    title: 'Community First',
    description:
      'Our community is at the heart of everything we do. We listen, we learn, and we build together.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description:
      'We pioneer new technologies and experiences that make life faster, smoother, and more burdenless.',
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description:
      'From our roots in Shenzhen to users worldwide, we bring premium flagship experiences to everyone.',
  },
];

const milestones = [
  { year: '2013', event: 'OnePlus founded with a vision to Never Settle' },
  { year: '2014', event: 'OnePlus One launches, redefining flagship expectations' },
  { year: '2017', event: '1 million community members strong' },
  { year: '2019', event: 'First 5G smartphone launched' },
  { year: '2021', event: 'Merged with OPPO to accelerate innovation' },
  { year: '2024', event: 'OnePlus 15 series breaks performance records' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 lg:py-32 bg-[#1C1C1C] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.h1
            className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Never Settle.
          </motion.h1>
          <motion.p
            className="text-xl lg:text-2xl text-gray-300 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We're a community-driven technology brand on a mission to bring exceptional
            user experiences to everyone.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-5xl font-bold text-[#1C1C1C] mb-6">
                The OnePlus Story
              </h2>
              <div className="space-y-4 text-lg text-[#666666]">
                <p>
                  Founded in December 2013, OnePlus was born from a simple belief: users
                  deserve better. Better devices, better experiences, and better value.
                </p>
                <p>
                  What started as a small startup in Shenzhen has grown into a global
                  community of millions who share our passion for innovation and excellence.
                </p>
                <p>
                  Today, we continue to push the boundaries of what's possible, guided by
                  our founding principle: Never Settle.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="bg-[#F7F7F7] rounded-lg aspect-video flex items-center justify-center"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center p-12">
                <div className="text-6xl font-bold text-[#FF3E30] mb-2">11+</div>
                <p className="text-[#666666]">Years of Innovation</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-[#F7F7F7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.h2
            className="text-3xl lg:text-5xl font-bold text-[#1C1C1C] mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  className="bg-white rounded-lg p-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Icon className="w-12 h-12 text-[#FF3E30] mb-4" />
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-3">{value.title}</h3>
                  <p className="text-sm text-[#666666]">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.h2
            className="text-3xl lg:text-5xl font-bold text-[#1C1C1C] mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Journey
          </motion.h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                className="flex gap-8 items-start"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-20">
                  <p className="text-2xl font-bold text-[#FF3E30]">{milestone.year}</p>
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-lg text-[#1C1C1C]">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section className="py-20 lg:py-32 bg-[#1C1C1C] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            className="text-3xl lg:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Join the OnePlus Community
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Connect with millions of users worldwide who Never Settle.
          </motion.p>
        </div>
      </section>
    </div>
  );
}
