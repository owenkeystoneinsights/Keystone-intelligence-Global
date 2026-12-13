import React, { useState, useRef, useEffect } from 'react';

interface KaitoIllustrationProps {
  className?: string;
  lang?: string;
}

export const KaitoIllustration: React.FC<KaitoIllustrationProps> = ({
  className = '',
  lang = 'EN',
}) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const getCaption = () => {
    switch (lang) {
      case 'CN':
        return 'Kaito 凯托 • Keystone 官方形象大使';
      case 'MY':
      case 'MS':
        return 'Kaito • Duta Rasmi Ekosistem Keystone';
      case 'JP':
      case 'JA':
        return 'Kaito • Keystone 公式アンバサダー';
      default:
        return 'Kaito • Official Keystone AI Ambassador';
    }
  };

  useEffect(() => {
    // Attempt smooth autoplay (muted + playsinline meets Google Chrome / iOS Safari policy)
    if (videoRef.current && !videoFailed) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser strictly restricts video autoplay (e.g. low-power mode), fallback to webp/gif
          setVideoFailed(true);
        });
      }
    }
  }, [videoFailed]);

  return (
    <div className={`w-full max-w-[280px] sm:max-w-[320px] mx-auto flex flex-col items-center ${className}`}>
      
      {/* Transparent Vertical Container - seamlessly blended into the page background */}
      <div className="relative w-full aspect-[133/240] max-h-[420px] bg-transparent overflow-hidden flex items-center justify-center">
        {!videoFailed ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/kaito_poster.webp"
            width={266}
            height={480}
            onError={() => setVideoFailed(true)}
            aria-label={getCaption()}
            className="w-full h-full object-contain select-none bg-transparent drop-shadow-md transition-transform duration-300 hover:scale-105 pointer-events-none"
          >
            {/* Google Web Standard: WebM (VP9) for modern Google/Chromium browsers */}
            <source src="/kaito.webm" type="video/webm" />
            {/* Universal H.264 MP4 for iOS / Safari / Edge */}
            <source src="/kaito.mp4" type="video/mp4" />

            {/* In-element fallback */}
            <picture>
              <source srcSet="/kaito.webp" type="image/webp" />
              <img
                src="/kaito.gif"
                alt={getCaption()}
                width={266}
                height={480}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain select-none bg-transparent"
              />
            </picture>
          </video>
        ) : !imgFailed ? (
          /* High-performance Animated WebP & local GIF fallback */
          <picture className="w-full h-full flex items-center justify-center">
            <source srcSet="/kaito.webp" type="image/webp" />
            <img
              src="/kaito.gif"
              alt={getCaption()}
              width={266}
              height={480}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain select-none bg-transparent drop-shadow-md transition-transform duration-300 hover:scale-105"
              loading="lazy"
              decoding="async"
            />
          </picture>
        ) : (
          /* Cloud Giphy CDN fallback if local media is unavailable */
          <img
            src="https://media.giphy.com/media/e6oVYVf8PhY7Amkfgc/giphy.gif"
            alt={getCaption()}
            width={266}
            height={480}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain select-none bg-transparent drop-shadow-md transition-transform duration-300 hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      {/* Subtle Transparent Metadata Label */}
      <div className="mt-3 text-center">
        <p className="text-xs font-semibold text-gray-800">
          {getCaption()}
        </p>
        <span className="text-[10px] text-gray-400 font-mono tracking-wide">
          Merdeka 118 Kuala Lumpur
        </span>
      </div>

    </div>
  );
};
