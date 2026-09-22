import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// Vi importerar Swipers register-funktion
import { register } from 'swiper/element/bundle';
import { Mousewheel } from 'swiper/modules';

// Importera Swipers stilar
import 'swiper/swiper.css';

// Kör registreringen så att Next.js förstår Swiper-komponenterna på webben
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

    // Säkerhetsspärr: Göm sektionen om datan är tom
    if (slides.length === 0) {
        return null;
    }

    return (
        <section className="w-full bg-p-yellow pb-20 pt-13 px-8 md:px-19  overflow-hidden select-none">
            {/* SEKTIONSRUBRIK */}
            <div className="flex flex-col items-center text-center mb-8">
                <h2 className="text-h3 text-p-red-brown mb-0 md:mb-4">Processen</h2>
            </div>

            {/* SLIDERN */}
            <div className="w-full cursor-grab active:cursor-grabbing px-9">
                <Swiper
                    modules={[Mousewheel]}
                    className="w-full !overflow-visible"
                    centeredSlides={true}
                    slidesPerView={2.9}
                    spaceBetween={10}
                    simulateTouch={true}
                    grabCursor={true}
                    mousewheel={{ forceToAxis: true }}
                    loop={true}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                >
                    {slides.map((slide, index) => {
                        const isCenter = index === activeIndex;

                        return (
                            <SwiperSlide key={index} className="transition-all duration-500">
                                <div
                                    className={`w-[300px] h-[300px] overflow-hidden transition-all duration-500 ${
                                        isCenter
                                            ? 'grayscale-0 scale-100 opacity-100 border-2 border-p-red/20'
                                            : 'grayscale scale-90 opacity-40 pointer-events-none'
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

            {/* DYNAMISK UNDERTEXT */}
            <div className="max-w-2xl mx-auto text-center mt-12 px-6 min-h-[80px] flex items-center justify-center">
                <p
                    className="text-p-red/90 text-xl md:text-2xl font-medium leading-relaxed transition-all duration-500"
                    style={{ fontFamily: '"neue-kabel", sans-serif' }}
                    key={activeIndex}
                >
                    {slides[activeIndex]?.text || 'Beskrivning saknas för detta processteg.'}
                </p>
            </div>
        </section>
    );
}
