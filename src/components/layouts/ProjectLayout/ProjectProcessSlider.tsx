import { useState } from 'react';
import { register } from 'swiper/element/bundle';
import { Mousewheel } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/swiper.css';

register();

type ProcessSliderProps = {
    processImage1?: string;
    processText1?: string;
    processImage2?: string;
    processText2?: string;
    processImage3?: string;
    processText3?: string;
    processImage4?: string;
    processText4?: string;
    processImage5?: string;
    processText5?: string;
    processImage6?: string;
    processText6?: string;
    processImage7?: string;
    processText7?: string;
    processImage8?: string;
    processText8?: string;
};

export default function ProjectProcessSlider({
    processImage1,
    processText1,
    processImage2,
    processText2,
    processImage3,
    processText3,
    processImage4,
    processText4,
    processImage5,
    processText5,
    processImage6,
    processText6,
    processImage7,
    processText7,
    processImage8,
    processText8
}: ProcessSliderProps) {
    const slides = [
        { image: processImage1, text: processText1 },
        { image: processImage2, text: processText2 },
        { image: processImage3, text: processText3 },
        { image: processImage4, text: processText4 },
        { image: processImage5, text: processText5 },
        { image: processImage6, text: processText6 },
        { image: processImage7, text: processText7 },
        { image: processImage8, text: processText8 }
    ].filter((s) => s.image);

    const [activeIndex, setActiveIndex] = useState(0);
    // Håller koll på vilken bild som ska visas i popupen
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    if (slides.length === 0) return null;

    return (
        <section className="relative w-full bg-p-yellow pb-20 pt-13 px-8 md:px-19 overflow-hidden select-none">
            {/* SEKTIONSRUBRIK */}
            <div className="flex flex-col items-center text-center mb-8">
                <h2 className="text-h3 text-p-red-brown mb-0 md:mb-4">Processen</h2>
            </div>

            {/* SLIDERN */}
            <div className="w-full cursor-grab active:cursor-grabbing px-9">
                <Swiper
                    key={slides.length}
                    modules={[Mousewheel]}
                    className="w-full !overflow-visible"
                    centeredSlides={true}
                    slidesPerView={1}
                    spaceBetween={15}
                    simulateTouch={true}
                    grabCursor={true}
                    mousewheel={{ forceToAxis: true }}
                    loop={true}
                    observer={true}
                    observeParents={true}
                    breakpointsBase="container"
                    breakpoints={{
                        400: { slidesPerView: 2.1, spaceBetween: 20 },
                        600: { slidesPerView: 2.5, spaceBetween: 30 },
                        1024: {
                            slidesPerView: 2.5,
                            spaceBetween: 30
                        }
                    }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                >
                    {slides.map((slide, index) => {
                        const isCenter = index === activeIndex;

                        return (
                            <SwiperSlide key={index} className="transition-all duration-500">
                                <div
                                    onClick={() => isCenter && setSelectedImage(slide.image || null)}
                                    className={`w-full h-[300px] sm:h-[420px] overflow-hidden rounded-[5px] transition-all duration-500 cursor-pointer ${
                                        isCenter
                                            ? 'grayscale-0 scale-100 opacity-100 hover:scale-[1.02]'
                                            : 'grayscale scale-85 opacity-40 pointer-events-none'
                                    }`}
                                >
                                    <img
                                        src={slide.image}
                                        className="w-full h-full object-cover"
                                        alt={`Process steg ${index + 1}`}
                                    />
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>

            {/* UNDERTEXT */}
            <div className="max-w-2xl mx-auto text-center mt-1 px-6 min-h-[80px] flex items-center justify-center">
                <p
                    className=" category-text text-[16px] md:text-[20px] leading-[25px] md:leading-[39px] transition-all duration-500"
                    key={activeIndex}
                >
                    {slides[activeIndex]?.text || ''}
                </p>
            </div>

            {/* POPUP / MODAL */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 md:p-10 cursor-zoom-out animate-in fade-in duration-300"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-5xl max-h-full">
                        <img
                            src={selectedImage}
                            alt="Förstorad processbild"
                            className="w-auto h-auto max-w-full max-h-[90vh] rounded-[5px] shadow-2xl animate-in zoom-in-95 duration-300"
                        />
                        <button
                            className="absolute top-4 right-4 text-white text-3xl hover:scale-110 transition-transform"
                            onClick={() => setSelectedImage(null)}
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
