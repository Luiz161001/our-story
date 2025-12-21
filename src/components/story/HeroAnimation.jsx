import { motion } from "framer-motion";
import { blobPaths } from "../../assets/blobPaths";
// import { wavePaths } from "../../assets/wavePaths";

export default function HeroAnimation() {
  return (
    <svg
      viewBox="-300 -300 600 600"
      className="morph-blob"
      aria-hidden="true"
    >
      <motion.path
        fill="rgb(109 31 42)"      // burgundy
        opacity="1"
        animate={{ d: blobPaths }}
        transition={{
          duration: 14,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}


// import { motion } from "framer-motion";
// import { wavePaths } from "../../assets/wavePaths";

// export default function HeroAnimation() {
//   return (
//     <div className="wave-bg" aria-hidden="true">
//       <svg viewBox="0 0 900 600" className="wave-svg" preserveAspectRatio="none">
        
//         <rect x="0" y="510" width="900" height="120" fill="rgb(109 31 42)" opacity="1" />
        
//         {/* Layer 1 */}
//         <motion.path
//           d={wavePaths[0]}
//           fill="rgb(109 31 42)"
//           opacity="1"
//           animate={{ x: [0, -30, 0], y: [0, 8, 0] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         />

//         {/* Layer 2 */}
//         <motion.path
//           d={wavePaths[3]}
//           fill="rgb(109 31 42)"
//           opacity="0.8"
//           animate={{ x: [0, 26, 0], y: [0, -6, 0] }}
//           transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
//         />

//         {/* Layer 3 */}
//         {/* <motion.path
//           d={wavePaths[4]}
//           fill="rgb(109 31 42)"
//           opacity="0.7"
//           animate={{ x: [0, -18, 0], y: [0, 4, 0] }}
//           transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
//         /> */}
//       </svg>
//     </div>
//   );
// }
