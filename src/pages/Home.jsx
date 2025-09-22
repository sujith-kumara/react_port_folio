import Hero from '../components/sections/Hero'
import About from '../components/sections/About'

const Home = () => {
  const heroData = {
    title: "Sujith Kumar A",
    subtitle: "Assistant Professor | AI & Remote Sensing Researcher",
    actions: [
      { label: "View CV", href: "https://drive.google.com/file/d/16SAFSsFUyUNh-JsKFQsfBDIFZmLV7dlz/view?usp=drive_link", variant: "primary" },
      { label: "Contact Me", href: "/contact", variant: "secondary" }
    ]
  }

  const aboutData = {
    title: "About Me",
    content: "I am an Assistant Professor and M.Tech Research Scholar at NIT Puducherry with expertise in Remote Sensing, Computer Vision, Deep Learning, and Generative AI. Passionate about research, teaching, and building AI-driven solutions."
  }

  return (
    <main>
      <Hero {...heroData} />
      <About {...aboutData} />
    </main>
  )
}

export default Home
