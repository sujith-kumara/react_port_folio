import { motion } from 'framer-motion'
import Grid from '../components/sections/Grid'

const Skills = () => {
  const skillsData = [
    {
      title: "Technical",
      items: ["Remote Sensing", "Computer Vision", "Deep Learning", "Generative AI", "Cybersecurity"]
    },
    {
      title: "Programming",
      items: ["Python", "C", "HTML", "Bootstrap"]
    },
    {
      title: "Frameworks/Tools",
      items: ["Flask", "MySQL", "TensorFlow", "PyTorch"]
    },
    {
      title: "Soft Skills",
      items: ["Leadership", "Communication", "Teamwork", "Problem Solving"]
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
              Skills
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Technical expertise and professional competencies
            </p>
          </motion.div>
        </div>
      </section>
      
      <Grid categories={skillsData} />
    </main>
  )
}

export default Skills
