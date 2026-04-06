import { useState, useEffect, useRef } from 'react';

const images = [
  {
    src: "https://benchmarklandscape.com/wp-content/uploads/2015/04/Fotolia_70897371_Subscription_Monthly_M.jpg",
    link: "https://benchmarklandscape.com"
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpiBqld_eROnZkTPNVkzhoDpaGxK2Z4qMA05fhXAU97AzQqPblEUw_XHUmBvymIjAdgw0&usqp=CAU",
    link: "https://example.com/photo2"
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvm17G-_V3KObxlCQMInNi-hHi5SsAr3CqBQ&s",
    link: "https://example.com/photo3"
  },
  {
    src: "https://blog.invasive-species.org/wp-content/uploads/sites/6/2021/09/59074053_02.jpg",
    link: "https://example.com/photo4"
  },
  {
    src: "https://www.agrifarming.in/wp-content/uploads/2020/07/Comp2-5.jpg",
    link: "https://www.agrifarming.in"
  }
];

const ContinuousImageScroll = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);

  const totalSlides = images.length;
  const allImages = [...images, images[0]]; // Add first image at the end

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
      setIsAnimating(true);
    }, 2000);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleTransitionEnd = () => {
    if (currentIndex >= totalSlides) {
      setIsAnimating(false);
      setCurrentIndex(0);
    }
  };

  const imageWidth = containerRef.current?.clientWidth || 0;

  return (
    <div
      className="overflow-hidden relative bg-white rounded-lg shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={containerRef} className="w-full" style={{ overflow: 'hidden' }}>
        <div
          className={`flex ${isAnimating ? 'transition-transform duration-1000' : ''}`}
          style={{ transform: `translateX(-${currentIndex * imageWidth}px)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {allImages.map((item, idx) => (
            <div key={idx} className="flex-none w-full">
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.src}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-[400px] object-cover cursor-pointer"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContinuousImageScroll;
