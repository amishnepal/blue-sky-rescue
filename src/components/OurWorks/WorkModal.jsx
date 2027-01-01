import { useEffect, useRef, useState } from 'react';

function WorkModal({ work, onClose }) {
  const overlayRef = useRef(null);
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImg) setLightboxImg(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, lightboxImg]);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const { gallery } = work;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
    >
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Header image */}
        <img
          src={work.image}
          alt={work.imageAlt}
          className="w-full h-72 object-cover rounded-t-2xl"
        />

        <div className="p-8 max-sm:p-5">
          {/* Date + location */}
          <div className="flex items-center gap-3 flex-wrap mb-3">
            <time dateTime={work.dateTime} className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8F0FE] text-navy text-[13px] font-semibold font-body">
              {work.date}
            </time>
            <span className="text-gray-nav text-sm font-body">{work.location}</span>
          </div>

          <h2 className="font-heading text-3xl max-sm:text-2xl font-bold text-navy mb-4">{work.title}</h2>
          <p className="font-body text-base text-gray-600 leading-relaxed mb-6">{gallery.details}</p>

          {/* Services */}
          <div className="flex flex-wrap gap-3 mb-8">
            {work.services.map((s) => (
              <span key={s.label} className="px-3 py-1.5 rounded-full bg-[#E8F0FE] text-navy text-sm font-medium font-body">
                {s.label}
              </span>
            ))}
          </div>

          {/* Gallery */}
          <h3 className="font-heading text-xl font-bold text-navy mb-4">Gallery</h3>
          <div className="columns-2 max-sm:columns-1 gap-3 mb-6">
            {gallery.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${work.title} photo ${i + 1}`}
                loading="lazy"
                onClick={() => setLightboxImg(img)}
                className="w-full rounded-lg cursor-pointer hover:opacity-90 transition-opacity mb-3"
              />
            ))}
          </div>

          {/* Videos */}
          {gallery.videos.length > 0 && (
            <>
              <h3 className="font-heading text-xl font-bold text-navy mb-4">Videos</h3>
              <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-3">
                {gallery.videos.map((vid, i) => (
                  <video
                    key={i}
                    controls
                    playsInline
                    className="w-full rounded-lg"
                    preload="metadata"
                  >
                    <source src={vid} type="video/mp4" />
                  </video>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 cursor-zoom-out"
        >
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors cursor-pointer"
            aria-label="Close image"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img
            src={lightboxImg}
            alt="Full size"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default WorkModal;
