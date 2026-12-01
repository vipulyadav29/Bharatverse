import React, { useEffect } from 'react';
import { X, MapPin, Calendar, Compass, ExternalLink } from 'lucide-react';

const LightboxModal = ({ image, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title || 'Image Preview'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full max-h-[90vh] bg-[#071322] border border-[#F5B942]/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(245,185,66,0.2)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Lightbox"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-[#F5B942] text-gray-300 hover:text-[#050D18] border border-white/20 transition-all cursor-pointer shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Display */}
        <div className="relative w-full bg-black/40 flex items-center justify-center min-h-[300px] max-h-[60vh] overflow-hidden">
          <img
            src={image.url}
            alt={image.caption || image.title || 'Historical Artifact'}
            className="w-full h-full max-h-[60vh] object-contain"
            onError={(e) => {
              e.currentTarget.src = '/assets/topics/indus-valley-civilization.jpg';
            }}
          />
        </div>

        {/* Image Details Caption Bar */}
        <div className="p-5 sm:p-6 bg-gradient-to-t from-[#050D18] to-[#0a1829] border-t border-white/10 text-left">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F5B942]/15 text-[#F5B942] border border-[#F5B942]/30 flex items-center gap-1">
              <Compass className="w-3 h-3" />
              {image.category || 'Archaeological Artifact'}
            </span>
            {image.site && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/10 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#F5B942]" />
                {image.site}
              </span>
            )}
            {image.dating && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/10 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-cyan-400" />
                {image.dating}
              </span>
            )}
          </div>

          <h3 className="text-xl font-serif font-bold text-white mb-1">
            {image.title || 'Archaeological Discovery'}
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            {image.caption || image.description || 'Authentic specimen recovered from excavations across the Indus basin.'}
          </p>

          {image.source && (
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              Repository / Source: <span className="text-gray-300 font-mono">{image.source}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;