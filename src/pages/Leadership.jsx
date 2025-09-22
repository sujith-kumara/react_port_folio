import { motion } from 'framer-motion'
import Cards from '../components/sections/Cards'

const Leadership = () => {
  const leadershipData = [
    {
      title: "Interim Chairman",
      subtitle: "IEEE Computer Society Chapter, NIT Puducherry",
      description: "Led initiatives for forming IEEE chapters."
    },
    {
      title: "Founding Chairman",
      subtitle: "IEEE GRSS Chapter, NIT Puducherry",
      description: "Established and led first GRSS Chapter."
    },
    {
        title: "Chairman",
        subtitle: "IEEE Student Branch College of Engineering Adoor",
        description: "Led the IEEE Student Branch College of Engineering Adoor."
      }, 
      {
        title: "Volunteer",
        subtitle: "IEEE SSIT Global Team",
        description: "Global Outreach Ambassador, Asia Pacific Section."
      },
    {
      title: "Volunteer",
      subtitle: "IEEE SSIT Global Team",
      description: "Global Outreach Ambassador, Asia Pacific Section."
    }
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
              Leadership & Service
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Leadership roles and community contributions
            </p>
          </motion.div>
        </div>
      </section>
      
      <Cards items={leadershipData} />
    </main>
  )
}

export default Leadership
