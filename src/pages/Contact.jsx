import { motion } from 'framer-motion'
import ContactForm from '../components/sections/ContactForm'
import ContactLinks from '../components/sections/ContactLinks'

const Contact = () => {
  const formFields = [
    { name: "name", type: "text", placeholder: "Your Name" },
    { name: "email", type: "email", placeholder: "Your Email" },
    { name: "message", type: "textarea", placeholder: "Your Message" }
  ]

  const contactLinks = [
    { label: "Email", href: "mailto:sujithkumara1729@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sujithkumara/" }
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
              Contact
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Let's connect and discuss opportunities
            </p>
          </motion.div>
        </div>
      </section>
      
      <ContactForm fields={formFields} submitLabel="Send Message" />
      <ContactLinks items={contactLinks} />
    </main>
  )
}

export default Contact
