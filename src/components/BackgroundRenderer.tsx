import { motion, AnimatePresence } from 'framer-motion';

export const bgMap: Record<string, string> = {
  'food': 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=100&w=3840&auto=format&fit=crop', // Aesthetically pleasing dark mood food
  'cafe': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=100&w=3840&auto=format&fit=crop', // Cozy moody cafe
  'nature': 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=100&w=3840&auto=format&fit=crop', // Epic mountains
  'ocean': 'https://images.unsplash.com/photo-1471922694854-ff1b63b20054?q=100&w=3840&auto=format&fit=crop', // Crystal clear beach
  'travel': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=100&w=3840&auto=format&fit=crop', // Paris Eiffel Tower sunset
  'cars': 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=100&w=3840&auto=format&fit=crop', // Super sleek Porsche
  'cinema': 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=100&w=3840&auto=format&fit=crop', // Vintage cinematic projector/film
  'rain': 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=100&w=3840&auto=format&fit=crop', // Rain on glass
  'romance': 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=100&w=3840&auto=format&fit=crop', // Hearts / Romance
  'spiritual': 'https://images.unsplash.com/photo-1507692049790-de58290a4334?q=100&w=3840&auto=format&fit=crop', // Spiritual/meditation vibe
  'vinyl': 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=100&w=3840&auto=format&fit=crop', // Record player
  'abstract': 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=100&w=3840&auto=format&fit=crop', // Abstract lines
  'cosmic': 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=100&w=3840&auto=format&fit=crop', // Space/Nebula
  'sunrise': 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=100&w=3840&auto=format&fit=crop', // Sunrise
  'sky': 'https://images.unsplash.com/photo-1531642765602-5cae8bbbf285?q=100&w=3840&auto=format&fit=crop', // Aesthetic night sky
  'landing': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=100&w=3840&auto=format&fit=crop', // Abstract dark liquid
};

export const BackgroundRenderer = ({ theme }: { theme: string }) => {
  const bgUrl = bgMap[theme];

  if (!bgUrl) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="black-bg"
          className="absolute inset-0 z-0 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
        />
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={bgUrl}
        className="absolute inset-0 z-0 overflow-hidden bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.0, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgUrl})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        />
        {/* Cinematic dark overlay to make text pop without blurring the image */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      </motion.div>
    </AnimatePresence>
  );
};
