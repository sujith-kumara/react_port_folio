import { motion } from 'framer-motion'
import List from '../components/sections/List'

const Awards = () => {
  const awardsData = [
    "IEEE Richard E. Merwin Scholarship (Spring 2023)",
    "Best Paper Award at IConSCEPT 2024 & RCAAI 2024",
    "Best Volunteer Special Mention – IEEE Kerala Section",
    "Best Overall Performer – College of Engineering Adoor (2023)",
    "National Means Cum Merit Scholarship (2016)"
  ]

  return (
    <main>
      <section className="pt-20 pb-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Academic achievements and professional recognition
            </p>
          </motion.div>
        </div>
      </section>
      
      <List items={awardsData} />
    </main>
  )
}

export default Awards
