import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import videoBanner from '@/assets/videos/video_banner.mp4';

const HeroParallax: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative h-auto md:h-screen w-full overflow-hidden pt-24 md:pt-0"
    >
      <motion.div
        style={isMobile ? {} : { y, opacity }}
        className="relative w-full h-auto md:absolute md:inset-0 md:h-full"
      >
        <div className="absolute inset-0 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="relative z-0 w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover"
        >
          <source src={videoBanner} type="video/mp4" />
          متصفحك لا يدعم تشغيل الفيديو.
        </video>
      </motion.div>

      <div className="relative z-20 h-full flex flex-col justify-end pb-0">
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center gap-2"
          >
            <div className="w-6 h-10 border-2 border-white/30 flex justify-center p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 bg-white"
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default HeroParallax;
