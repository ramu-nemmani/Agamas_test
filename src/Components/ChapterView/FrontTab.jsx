import { useEffect, useRef, useState } from 'react';
import Book3D from '../common/Book3D';
import { getBookCoverConfig } from '../../utils/bookCovers';

export default function FrontTab({ lesson, onReachBottom, onCoverClick }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const triggeredRef = useRef(false);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    const scrollContainer = document.getElementById('main-scroll-container');
    if (!scrollContainer || !onReachBottom) return;

    const triggerSwitch = () => {
      if (triggeredRef.current) return;
      triggeredRef.current = true;
      setIsTransitioning(true);
      setTimeout(() => {
        onReachBottom();
      }, 300);
    };

    const isAtBottom = () =>
      scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 4;

    const handleScroll = () => {
      if (scrollContainer.scrollTop > 0 && isAtBottom()) {
        triggerSwitch();
      }
    };

    const handleWheel = (e) => {
      if (e.deltaY > 0 && isAtBottom()) {
        triggerSwitch();
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - currentY;
      if (deltaY > 20 && isAtBottom()) {
        triggerSwitch();
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    scrollContainer.addEventListener('wheel', handleWheel, { passive: true });
    scrollContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
    scrollContainer.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
      scrollContainer.removeEventListener('wheel', handleWheel);
      scrollContainer.removeEventListener('touchstart', handleTouchStart);
      scrollContainer.removeEventListener('touchmove', handleTouchMove);
    };
  }, [onReachBottom]);

  const coverConfig = getBookCoverConfig(lesson?.name, lesson?.imageUrl || lesson?.image);

  return (
    <div
      className={`mt-6 mb-24 flex flex-col items-center justify-center text-center px-4 transition-all duration-300 ease-out ${isTransitioning ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
    >
      {coverConfig.front && (
        <div className="w-48 sm:w-60 md:w-64 mb-12">
          <Book3D
            coverUrl={coverConfig.front}
            backUrl={coverConfig.back}
            title={lesson?.name || "Book Cover"}
            spineColor={coverConfig.spineColor}
            spineLabel={coverConfig.label}
            variant="showcase"
            onClick={() => {
              if (!onCoverClick || triggeredRef.current) return;
              triggeredRef.current = true;
              setIsTransitioning(true);
              setTimeout(() => {
                onCoverClick();
              }, 300);
            }}
          />
        </div>
      )}
      <div className="w-16 h-[1px] bg-[#63001e]/35 mb-6" />
      <span
        className="text-[12px] text-[#63001e]/70 uppercase tracking-[0.18em] mb-3"
        style={{ fontFamily: "Questrial, Arial, sans-serif" }}
      >
        Reading Room
      </span>
      <h2
        className="text-4xl md:text-[52px] font-normal leading-tight text-[#63001e] mb-8 max-w-2xl"
        style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
      >
        {lesson?.name}
      </h2>
      <div className="w-16 h-[1px] bg-[#63001e]/35 mt-2" />
    </div>
  );
}
