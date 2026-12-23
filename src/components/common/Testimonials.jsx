"use client";

import { motion } from "framer-motion";
import { FiStar, FiArrowUpRight, FiMessageSquare } from "react-icons/fi";
import Link from "next/link";

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Testimonials({
  title = "What Our Customers Say",
  subtitle = "CUSTOMER EXPERIENCES",
  description = "Every property project is different. Here's where genuine customer experiences can speak for themselves.",
  testimonials = [],
  badgeTitle = "Your experience matters",
  badgeText = "Thank you for choosing Property Treat",
  showButton = true,
  buttonText = "Start Your Project",
  buttonLink = "/contact",
  background = "white",
}) {
  const sectionBackground =
    background === "light" ? "bg-[#F7F6F3]" : "bg-white";

  // Never show placeholder reviews
  if (!testimonials.length) return null;

  return (
    <section
      className={`${sectionBackground} overflow-hidden px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40`}
    >
      <div className="mx-auto max-w-[1500px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">

            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E76425]">
              <span className="h-px w-8 bg-[#E76425]" />
              {subtitle}
            </p>

            <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.045em] text-[#1D1C1A] sm:text-4xl md:text-5xl">
              {title}
            </h2>

            <p className="mt-5 max-w-xl text-xs leading-7 text-[#77716C] md:text-sm">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
              <FiMessageSquare size={19} />
            </div>

            <div>
              <p className="text-[11px] font-semibold text-[#1D1C1A]">
                {badgeTitle}
              </p>
              <p className="mt-1 text-xs text-[#858078]">
                {badgeText}
              </p>
            </div>
          </div>
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((item) => (
            <motion.article
              key={item._id || item.id}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
              className="group flex h-full flex-col border border-[#ECE9E4] bg-white p-6 transition-colors duration-300 hover:border-[#E7B6AF] md:p-7"
            >

              {/* TOP */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex gap-1 text-[#E76425]">
                  {Array.from(
                    { length: Math.min(5, Math.max(0, item.rating || 0)) },
                    (_, index) => (
                      <FiStar
                        key={index}
                        size={13}
                        fill="currentColor"
                      />
                    )
                  )}
                </div>

                <span className="text-[9px] font-semibold tracking-[0.15em] text-[#B5B0A8]">
                  REVIEW
                </span>
              </div>

              {/* REVIEW */}
              <div className="flex-1">
                <span className="mb-3 block text-4xl font-serif leading-none text-[#E8C7C2]">
                  “
                </span>

                <p className="text-sm leading-7 text-[#625E58]">
                  {item.review}
                </p>
              </div>

              {/* SERVICE TAG */}
              {item.service && (
                <div className="mt-7 border-t border-[#EEEAE5] pt-5">
                  <span className="inline-block bg-[#F8F2F0] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#E76425]">
                    {item.service}
                  </span>
                </div>
              )}

              {/* CUSTOMER */}
              <div className="mt-5 flex items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1EFEB] text-sm font-semibold text-[#E76425]">
                  {item.name?.charAt(0)?.toUpperCase() || "C"}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[#1D1C1A]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#89847E]">
                    {item.role}
                  </p>
                </div>

                <FiArrowUpRight className="ml-auto shrink-0 text-lg text-[#E76425] opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
              </div>

            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}



// "use client";

// import { motion } from "framer-motion";
// import { FiStar, FiArrowUpRight, FiMessageSquare } from "react-icons/fi";
// import Link from "next/link";

// // ==========================================
// // TESTIMONIAL DATA
// // Replace these example entries with verified
// // customer reviews before publishing.
// // ==========================================

// const defaultTestimonials = [
//   {
//     id: 1,
//     name: "Customer Name",
//     role: "Residential Customer",
//     service: "Smart Security & Access",
//     rating: 5,
//     review:
//       "Add your customer's actual feedback here. Share what they appreciated about the installation, communication and overall experience.",
//   },
//   {
//     id: 2,
//     name: "Customer Name",
//     role: "Homeowner",
//     service: "Window Films & Glass Protection",
//     rating: 5,
//     review:
//       "Add a genuine review describing the customer's experience with your window film, privacy or glass protection service.",
//   },
//   {
//     id: 3,
//     name: "Customer Name",
//     role: "Business Owner",
//     service: "Commercial Property Solutions",
//     rating: 5,
//     review:
//       "Add verified feedback from a commercial customer about their project, service experience and finished space.",
//   },
//   {
//     id: 4,
//     name: "Customer Name",
//     role: "Residential Customer",
//     service: "Smart Home & Connectivity",
//     rating: 5,
//     review:
//       "Add a real customer review about their smart home setup, connected devices or property improvement.",
//   },
//   {
//     id: 5,
//     name: "Customer Name",
//     role: "Commercial Customer",
//     service: "Signs & Custom Branding",
//     rating: 5,
//     review:
//       "Add genuine feedback about signage, graphics, branding or another completed commercial project.",
//   },
//   {
//     id: 6,
//     name: "Customer Name",
//     role: "Homeowner",
//     service: "Wraps & Surface Customization",
//     rating: 5,
//     review:
//       "Add the customer's own words about their customization project and experience with Property Treat.",
//   },
// ];

// // ==========================================
// // ANIMATION SETTINGS
// // ==========================================

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.12,
//     },
//   },
// };

// const cardVariants = {
//   hidden: {
//     opacity: 0,
//     y: 35,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.65,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// // ==========================================
// // MAIN COMPONENT
// // ==========================================

// export default function Testimonials({
//   title = "What Our Customers Say",
//   subtitle = "CUSTOMER EXPERIENCES",
//   description = "Every property project is different. Here's where genuine customer experiences can speak for themselves.",
//   testimonials = defaultTestimonials,
//   showButton = true,
//   buttonText = "Start Your Project",
//   buttonLink = "/contact",
//   background = "white",
// }) {
//   const sectionBackground =
//     background === "light" ? "bg-[#F7F6F3]" : "bg-white";

//   return (
//     <section
//       className={`${sectionBackground} overflow-hidden px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40`}
//     >
//       <div className="mx-auto max-w-[1500px]">

//         {/* SECTION HEADER */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.7 }}
//           className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end"
//         >
//           <div className="max-w-2xl">

//             <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E76425]">
//               <span className="h-px w-8 bg-[#E76425]" />
//               {subtitle}
//             </p>

//             <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.045em] text-[#1D1C1A] sm:text-4xl md:text-5xl">
//               {title}
//             </h2>

//             <p className="mt-5 max-w-xl text-xs leading-7 text-[#77716C] md:text-sm">
//               {description}
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
//               <FiMessageSquare size={19} />
//             </div>

//             <div>
//               <p className="text-[11px] font-semibold text-[#1D1C1A]">
//                 Your experience matters
//               </p>
//               <p className="mt-1 text-xs text-[#858078]">
//                 Thank you for choosing Property Treat
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         {/* TESTIMONIAL CARDS */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.08 }}
//           className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
//         >
//           {testimonials.map((item) => (
//             <motion.article
//               key={item.id}
//               variants={cardVariants}
//               whileHover={{ y: -7 }}
//               transition={{ duration: 0.3 }}
//               className="group flex h-full flex-col border border-[#ECE9E4] bg-white p-6 transition-colors duration-300 hover:border-[#E7B6AF] md:p-7"
//             >

//               {/* TOP */}
//               <div className="mb-7 flex items-center justify-between">
//                 <div className="flex gap-1 text-[#E76425]">
//                   {Array.from(
//                     { length: Math.min(5, Math.max(0, item.rating || 0)) },
//                     (_, index) => (
//                       <FiStar
//                         key={index}
//                         size={13}
//                         fill="currentColor"
//                       />
//                     )
//                   )}
//                 </div>

//                 <span className="text-[9px] font-semibold tracking-[0.15em] text-[#B5B0A8]">
//                   REVIEW
//                 </span>
//               </div>

//               {/* REVIEW */}
//               <div className="flex-1">
//                 <span className="mb-3 block text-4xl font-serif leading-none text-[#E8C7C2]">
//                   “
//                 </span>

//                 <p className="text-sm leading-7 text-[#625E58]">
//                   {item.review}
//                 </p>
//               </div>

//               {/* SERVICE TAG */}
//               {item.service && (
//                 <div className="mt-7 border-t border-[#EEEAE5] pt-5">
//                   <span className="inline-block bg-[#F8F2F0] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#E76425]">
//                     {item.service}
//                   </span>
//                 </div>
//               )}

//               {/* CUSTOMER */}
//               <div className="mt-5 flex items-center gap-3">

//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1EFEB] text-sm font-semibold text-[#E76425]">
//                   {item.name?.charAt(0)?.toUpperCase() || "C"}
//                 </div>

//                 <div className="min-w-0">
//                   <h3 className="truncate text-sm font-semibold text-[#1D1C1A]">
//                     {item.name}
//                   </h3>

//                   <p className="mt-1 text-xs text-[#89847E]">
//                     {item.role}
//                   </p>
//                 </div>

//                 <FiArrowUpRight className="ml-auto shrink-0 text-lg text-[#E76425] opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
//               </div>

//             </motion.article>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }
