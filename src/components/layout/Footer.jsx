import { Github, Linkedin, Mail, GraduationCap, BookOpen, User } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Sujith Kumar A</h3>
            <p className="text-muted-foreground">
              Assistant Professor | AI & Remote Sensing Researcher
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/research" className="hover:text-primary">Research</a></li>
              <li><a href="/publications" className="hover:text-primary">Publications</a></li>
              <li><a href="/contact" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4">Connect</h4>
            <div className="grid grid-cols-3 gap-4">
              <a
                href="mailto:sujithkumara1729@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                title="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sujithkumara/"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/sujith-kumara"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.reva.edu.in/school-member/sujith-kumar-a"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="College Profile"
              >
                <GraduationCap className="h-5 w-5" />
              </a>
              <a
                href="https://scholar.google.com/citations?hl=en&user=NOGcVksAAAAJ"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="Google Scholar"
              >
                <BookOpen className="h-5 w-5" />
              </a>
              <a
                href="https://orcid.org/0009-0009-6776-3428"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                title="ORCID"
              >
                <User className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Sujith Kumar A. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
