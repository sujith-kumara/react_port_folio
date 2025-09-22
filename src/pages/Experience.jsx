import { motion } from 'framer-motion'
import Timeline from '../components/sections/Timeline'

const Experience = () => {
  const experienceData = [
    {
      title: "Assistant Professor",
      subtitle: "REVA University",
      date: "2025 – Present",
      description: "Teaching and mentoring undergraduates in CS; research in AI & Remote Sensing."
    },
    {
      title: "Research Intern (LiDAR Point Cloud Completion)",
      subtitle: "International Internship Pilot Program (IIPP) YunTech, Taiwan",
      date: "2024 – 2025",
      description: "Worked on LiDAR point cloud data processing and analysis."
    },
    {
      title: "Web Reporter",
      subtitle: "IEEE Kerala Section",
      date: "2022",
      description: "Managed content updates and contributed to events."
    },
    {
      title: "Marketing Intern",
      subtitle: "Revertech IT Solutions",
      date: "2021",
      description: "Handled digital marketing strategies and built web interfaces."
    },
    {
      title: "Web Development Intern",
      subtitle: "Industrus Tech",
      date: "2020",
      description: "Developed front-end web apps and improved UI/UX."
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
              Work Experience
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional journey and career milestones
            </p>
          </motion.div>
        </div>
      </section>
      
      <Timeline items={experienceData} />
    </main>
  )
}

export default Experience
