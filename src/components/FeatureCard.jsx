import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({
  title,
  description,
  icon: IconComponent,
  accentColor = '#F5B942',
  borderColor = 'rgba(245, 185, 66, 0.3)',
  hoverBorderColor = '#F5B942',
  glowColor = 'rgba(245, 185, 66, 0.35)',
  bgImage,
  route,
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={() => navigate(route)}
      className="group relative flex flex-col justify-between min-h-[270px] sm:min-h-[285px] lg:min-h-[290px] xl:min-h-[300px] w-full rounded-2xl overflow-hidden cursor-pointer select-none border transition-all duration-300"
      style={{
        borderColor: borderColor,
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.4)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = hoverBorderColor;
        e.currentTarget.style.boxShadow = `0 10px 28px ${glowColor}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = borderColor;
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
      }}
    >
      {/* Background Image with Zoom on Hover */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Dark Glassmorphism Gradient Overlay for Text Contrast */}
        <div className="feature-card-overlay absolute inset-0 bg-gradient-to-b from-[#0B1725]/90 via-[#0B1725]/50 to-transparent" />
      </div>

      {/* TOP SECTION: Colored Icon, Heading & Description */}
      <div className="relative z-10 p-4 sm:p-5 flex flex-col items-start text-left w-full">
        <div className="flex items-center gap-3 mb-2.5 w-full">
          {/* Distinctive Themed Icon */}
          <div
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{
              backgroundColor: 'rgba(5, 13, 24, 0.75)',
              border: `1.5px solid ${accentColor}`,
              boxShadow: `0 0 14px ${glowColor}`,
            }}
          >
            <IconComponent
              className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300"
              style={{ color: accentColor }}
            />
          </div>

          {/* Heading - Not truncated */}
          <h3 className="font-serif-title font-bold text-base sm:text-lg xl:text-xl text-white tracking-wide leading-tight group-hover:text-[#F5B942] transition-colors">
            {title}
          </h3>
        </div>

        {/* Description - Not truncated */}
        <p className="text-xs sm:text-[13px] text-[#D1D5DB] leading-relaxed font-normal pr-1">
          {description}
        </p>
      </div>

      {/* BOTTOM SECTION: Exactly ONE Golden Circular Arrow Button */}
      <div className="relative z-10 p-4 sm:p-5 flex justify-end items-end w-full">
        <div
          className="feature-card-btn w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg shrink-0"
          style={{
            backgroundColor: '#050D18',
            border: '1.5px solid #F5B942',
            boxShadow: '0 0 12px rgba(245, 185, 66, 0.35)',
          }}
        >
          <ArrowRight className="w-4 h-4 text-[#F5B942] group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

export default FeatureCard;

