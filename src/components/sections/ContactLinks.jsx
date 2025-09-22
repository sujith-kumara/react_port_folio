import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, ExternalLink, GraduationCap, Facebook, Instagram, BookOpen, User } from 'lucide-react'
import Button from '../ui/Button'

const ContactLinks = ({ items = [] }) => {
  const getIcon = (label) => {
    switch (label.toLowerCase()) {
      case 'email':
        return <Mail className="h-5 w-5" />
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />
      case 'github':
        return <Github className="h-5 w-5" />
      case 'college profile':
        return <GraduationCap className="h-5 w-5" />
      case 'facebook':
        return <Facebook className="h-5 w-5" />
      case 'instagram':
        return <Instagram className="h-5 w-5" />
      case 'google scholar':
        return <BookOpen className="h-5 w-5" />
      case 'orcid':
        return <User className="h-5 w-5" />
      case 'x':
        return <ExternalLink className="h-5 w-5" />
      default:
        return <ExternalLink className="h-5 w-5" />
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Connect With Me
            </h2>
            <p className="text-gray-600">
              Feel free to reach out through any of these channels
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full px-4 py-3 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300"
                  asChild
                >
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : '_self'}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {getIcon(item.label)}
                    <span className="ml-2 text-sm">{item.label}</span>
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactLinks
