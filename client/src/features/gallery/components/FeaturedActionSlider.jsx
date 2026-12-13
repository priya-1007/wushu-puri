import { useEffect, useState } from 'react';

const FEATURED_SLIDES = [
  {
    albumId: 'competitions',
    photoIndex: 0,
    tag: 'Competitions',
    title: 'Taolu Aerial Kick',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD19RrvOmdMX_Fp7hrt6k-4zOENxApDEPpfShSrOZ1dtywnuV0nT6rRR5UAOV9lx16qUD2llFb8yuVDcl8yrYKwcSJ3DeTHvHspvQ0YqPVOIuexjKQL7fQBBYQCE7v6_nWooqhXKb8dzDnHL4xlVWAmoQqeoFNpweCvncxFV4aah1XYg0vDZAg0LYKOjUZ64CPD4xYfstkK6nmGCD2acXy6dVpK6dTVWcGARlVwhAJtJVNobUp1gEjhfxU',
    alt: 'Wushu athlete executing high-flying aerial kick',
  },
  {
    albumId: 'competitions',
    photoIndex: 3,
    tag: 'Taolu Sword',
    title: 'Jianshu Form Leap',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB_DQO2WK7g7GfwssQv6OljTyiaFxKNFB9reGSzhSf7Y7cXt1EI_bTFsBDquynPn_ff16dsBWo66QK-tzJvEWP5K5y94LAeLNp6tNGp2__wI9gicO0Kz200sLAHay8e6rIkGHvfHX0OsjVkCCT78u7FsbirZrm0T_CErpVyQcF0p2hVq7VyzF1SPGApkVAwJ9uriRuKaTH5s4liwdJCBiVlaS87i3q5g5GRnmdRpjWXDizwEx_WWKLL_1Gt00tAmZmk',
    alt: 'Taolu competition sword leap',
  },
  {
    albumId: 'competitions',
    photoIndex: 4,
    tag: 'Sanda Finals',
    title: 'Sanda Championship Exchange',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBeUZqO_Fj4YgotcWKLtmiYj_hlzpNluHLmXWr-mCncfQCa7XVE5P7fO53xbJ6P09xUV7VWIuMe6p6o9S_6-f6WnoNiUJ-_bdcMbdyJHyP9jDXGHl8VPswWJyJHRWjRwTSsa_HqHwC2GW0nvw4kcaXCJ3gnhil4ZXZOJGNsfZLbz8-A1cu4UdltLxApxU0H2otvFS1976mYToydqiTHkBgmlinrnZEPHCohmJ2ZTNzS9qe6lOdqZLeTYxSJkmDYLa4',
    alt: 'Sanda championship bout exchange',
  },
  {
    albumId: 'achievements',
    photoIndex: 1,
    tag: 'Podium',
    title: 'State Medal Presentation',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCFS136IWtKhvvHXP-4zKMsl4qvNvpd55zbvcXLg-qizhsxpInIR-zNrApg0YmqF5ptxBRH8jW5vvVmxMK2GqDUQADDCAnblBbXSCgpfbhCAXohrWDdAq5u1oo72ZKlss2s7kahoKXmdq96ZicnGIynaK9Q2UKv0exq5GVm_NwMzY6qSKuLP-XSVdTMsNbw9dpXi_FPpZYIX9loUG_QEgBcX2rEetjCgrV4SwRrt8sKh2IWisZyXIUR02w3KR8qkdM',
    alt: 'State championship medal presentation',
  },
];

/**
 * Large vertical featured action photo slider inside the masonry gallery grid.
 */
export default function FeaturedActionSlider({ onOpenAlbum }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = FEATURED_SLIDES[slideIdx];

  useEffect(() => {
    if (FEATURED_SLIDES.length <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % FEATURED_SLIDES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  const handleStep = (e, delta) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + delta + FEATURED_SLIDES.length) % FEATURED_SLIDES.length);
  };

  return (
    <figure
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="md:col-span-5 md:row-span-2 relative rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark cine-gold-border group h-96 md:h-full"
    >
      <button
        type="button"
        onClick={() => onOpenAlbum?.(current.albumId, current.photoIndex)}
        aria-label={`Open ${current.title} in gallery lightbox`}
        className="w-full h-full block text-left"
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${slideIdx * 100}%)` }}
        >
          {FEATURED_SLIDES.map((slide) => (
            <div key={slide.title} className="cine-frame cine-sweep cine-sweep-auto w-full h-full shrink-0 relative">
              <img src={slide.src} alt={slide.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </button>

      <button
        type="button"
        onClick={(e) => handleStep(e, -1)}
        aria-label="Previous featured photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-dark-teal/80 text-on-deep-dark-teal border border-temple-gold/50 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-temple-gold hover:text-on-temple-gold transition-all"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chevron_left
        </span>
      </button>
      <button
        type="button"
        onClick={(e) => handleStep(e, 1)}
        aria-label="Next featured photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-dark-teal/80 text-on-deep-dark-teal border border-temple-gold/50 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-temple-gold hover:text-on-temple-gold transition-all"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chevron_right
        </span>
      </button>

      <figcaption className="absolute inset-x-0 bottom-0 px-gutter-lg py-gutter-md bg-deep-dark-teal/95 text-on-deep-dark-teal flex items-end justify-between gap-gutter-sm">
        <div>
          <span className="font-mono text-mono-sm text-temple-gold uppercase">{current.tag}</span>
          <p className="font-headline text-title-lg">{current.title}</p>
        </div>
        <div className="flex items-center gap-1.5 pb-1" role="tablist" aria-label="Featured photo slides">
          {FEATURED_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSlideIdx(idx);
              }}
              aria-label={`Slide ${idx + 1}`}
              aria-selected={idx === slideIdx}
              className={`h-2 rounded-full transition-all ${
                idx === slideIdx
                  ? 'w-5 bg-temple-gold'
                  : 'w-2 bg-on-dark-muted/50 hover:bg-temple-gold/80'
              }`}
            />
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
