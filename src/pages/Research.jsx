// import { motion } from 'framer-motion'
// import Cards from '../components/sections/Cards'

// const Research = () => {
//   const researchData = [
//     {
//       title: "Point-KAN: Reliable 3D Point Cloud Completion",
//       subtitle: "IEEE IoT Journal",
//       description: "Proposed a trustworthy AI framework for 6G-IoT applications."
//     },
//     {
//       title: "Unsupervised Remote Sensing Change Detection",
//       subtitle: "IConSCEPT 2024",
//       description: "Best Paper Award – introduced a two-stage change detection method."
//     },
//     {
//       title: "RS-SCD-BiT",
//       subtitle: "RCAAI 2024",
//       description: "Bi-temporal transformer for land use change. Best Paper Award."
//     }
//   ]

//   return (
//     <main>
//       <section className="pt-20 pb-12 bg-white">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-center"
//           >
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//               Research & Publications
//             </h1>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Highlighted research work and academic contributions
//             </p>
//           </motion.div>
//         </div>
//       </section>
      
//       <Cards title="Highlighted Research" items={researchData} />
//     </main>
//   )
// }

// export default Research



import { motion } from 'framer-motion'
import Cards from '../components/sections/Cards'

const Research = () => {
  const researchData = [
    {
      title: "Point-KAN: Reliable 3D Point Cloud Completion",
      subtitle: "IEEE IoT Journal",
      description: "Proposed a trustworthy AI framework for 6G-IoT applications.",
      link: "https://doi.org/10.1109/jiot.2025.3576434"
    },
    {
      title: "Unsupervised Remote Sensing Change Detection",
      subtitle: "IConSCEPT 2024",
      description: "Best Paper Award – introduced a two-stage change detection method.",
      link: "https://doi.org/10.1109/IConSCEPT61884.2024.10627810"
    },
    {
      title: "RS-SCD-BiT",
      subtitle: "RCAAI 2024",
      description: "Bi-temporal transformer for land use change. Best Paper Award.",
      link: "https://www.amazon.com/dp/981952900X?ref=cm_sw_r_ffobk_cso_wa_mwn_dp_JH5J0BN81A9QT0CP38MH"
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
              Research & Publications
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Highlighted research work and academic contributions
            </p>
          </motion.div>
        </div>
      </section>
      
      <Cards title="Highlighted Research" items={researchData} />
    </main>
  )
}

export default Research
