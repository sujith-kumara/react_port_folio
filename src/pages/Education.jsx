import { motion } from 'framer-motion'
import Timeline from '../components/sections/Timeline'

const Education = () => {
  const educationData = [
    {
      title: "M.Tech in Computer Science and Engineering",
      subtitle: "NIT Puducherry",
      date: "2023 – 2025",
      description: "CGPA: 9.83 | Research in Remote Sensing, Deep Learning, and AI"
    },
    {
      title: "B.Tech in Computer Science and Engineering",
      subtitle: "College of Engineering Adoor",
      date: "2019 – 2023",
      description: "CGPA: 9.03"
    },
    {
      title: "Higher Secondary ",
      subtitle: "G.H.S.S Vechuchira Colony",
      date: "Completed",
      description: "Higher Secondary: 93.91%"
    },
    {
        title: "High School",
        subtitle: "G.H.S.S Vechuchira Colony",
        date: "Completed",
        description: "High School: 98%"
      }
  ]

  return (
    <main>
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-6"
            >
              <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent">
                Education
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              My academic journey in Computer Science and Engineering
            </p>
          </motion.div>
        </div>
      </section>
      
      <Timeline items={educationData} />
    </main>
  )
}

export default Education
