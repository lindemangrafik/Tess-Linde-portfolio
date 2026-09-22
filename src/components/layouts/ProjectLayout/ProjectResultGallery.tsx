type GalleryProps = {
    galleryVariant?: 'variant-asymmetric' | 'variant-clean-grid'; // Strategi B: Här definierar vi valen
    resImage1?: string;
    resImage2?: string;
    resImage3?: string;
    resImage4?: string;
    resImage5?: string;
    resImage6?: string;
    resImage7?: string;
    resDate1?: string;
    resDate2?: string;
    resDate3?: string;
    resDate4?: string;
    resDate5?: string;
    resDate6?: string;
    resDate7?: string;
};

export default function ProjectResultGallery({
    galleryVariant = 'variant-asymmetric', // Standardvalet om inget anges i .md
    resImage1,
    resImage2,
    resImage3,
    resImage4,
    resImage5,
    resImage6,
    resImage7,
    resDate1 = '01/01',
    resDate2 = '01/02',
    resDate3 = '01/03',
    resDate4 = '01/04',
    resDate5 = '01/05',
    resDate6 = '01/06',
    resDate7 = '01/07'
}: GalleryProps) {
    // Säkerhetsspärr: Om inga bilder är ifyllda alls, göm hela sektionen
    if (!resImage1 && !resImage2 && !resImage3 && !resImage4 && !resImage5 && !resImage6) {
        return null;
    }

    // Vi samlar alla bilder i en lista för att enkelt kunna loopa dem i det enkla nätet
    const allImages = [
        { src: resImage1, date: resDate1 },
        { src: resImage2, date: resDate2 },
        { src: resImage3, date: resDate3 },
        { src: resImage4, date: resDate4 },
        { src: resImage5, date: resDate5 },
        { src: resImage6, date: resDate6 }
    ].filter((img) => img.src); // Tar bara med de fält du faktiskt fyllt i

    return (
        <section className="w-full bg-p-red-brown pb-20 pt-13 px-8 md:px-19 min-h-screen overflow-hidden text-p-yellow">
            {/* RUBRIK: "RESULTAT" (Gemensam för båda varianterna) */}
            <div className="flex flex-col items-center text-center mb-8">
                <h2 className="text-h3 text-p-yellow mb-0 md:mb-4">Resultat</h2>
            </div>

            {/* LAYOUT VARIANT 1: DITT ASYMMETRISKA MAGASINS-GRID */}
            {galleryVariant === 'variant-asymmetric' && (
                <div className="max-w-[1362px] mx-auto grid grid-cols-8 md:grid-cols-12 auto-rows-min gap-x-5 gap-y-7 md:gap-y-6 md:gap-x-0 items-start">
                    {resImage1 && (
                        <div className="col-span-5 row-start-1 md:col-span-5 md:row-start-1 flex flex-col gap-2">
                            <span className="text-xs opacity-60 font-mono">{resDate1}</span>
                            <div className="h-[350px] md:h-auto md:w-full md:aspect-square overflow-hidden">
                                {resImage1.endsWith('.mp4') ||
                                resImage1.endsWith('.mov') ||
                                resImage1.endsWith('.webm') ? (
                                    <video
                                        src={resImage1}
                                        className="w-full h-full object-cover"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                    />
                                ) : (
                                    /* Om det inte är en video, visas bilden precis som vanligt */
                                    <img src={resImage1} className="w-full h-full object-cover" alt="" />
                                )}
                            </div>
                        </div>
                    )}
                    {resImage2 && (
                        <div className="col-span-3 row-start-1 md:col-span-3 self-end md:self-center md:col-start-8 md:row-start-1 flex flex-col gap-2">
                            <span className="text-xs opacity-60 font-mono">{resDate2}</span>
                            <div className="w-full aspect-[1/2] md:aspect-[5/6] overflow-hidden">
                                <img src={resImage2} className="w-full h-full object-cover" alt="" />
                            </div>
                        </div>
                    )}

                    {/* md:col-span-6 md:col-start-7  */}

                    {resImage3 && (
                        <div className="col-span-8 col-start-1 row-start-2 md:col-span-6 md:col-start-7 md:row-start-2 flex flex-col gap-2 ">
                            <span className="text-xs opacity-60 font-mono">{resDate3}</span>
                            <div className="w-full h-[600px] md:h-auto aspect-[3/4] md:aspect-[3/4] overflow-hidden">
                                <img src={resImage3} className="w-full h-full object-cover" alt="" />
                            </div>
                        </div>
                    )}

                    {/* md:col-span-3 flex flex-col gap-2 */}
                    {resImage4 && (
                        <div className="row-start-3 col-span-4 md:col-span-2 md:col-start-1 md:row-start-3 self-end flex flex-col gap-2 ">
                            <span className="text-xs opacity-60 font-mono">{resDate4}</span>
                            <div className="w-full aspect-[4/4] md:aspect-[5/7] overflow-hidden">
                                <img src={resImage4} className="w-full h-full object-cover" alt="" />
                            </div>
                        </div>
                    )}
                    {/* md:col-span-3 */}
                    {resImage5 && (
                        <div className="row-start-3 col-span-4 md:col-span-2 md:col-start-4 md:row-start-3 self-end flex flex-col gap-2 ">
                            <span className="text-xs opacity-60 font-mono">{resDate5}</span>
                            <div className="w-full aspect-[4/4] md:aspect-[5/7] overflow-hidden">
                                <img src={resImage5} className="w-full h-full object-cover" alt="" />
                            </div>
                        </div>
                    )}
                    {/* md:col-span-4 md:col-start-9 */}

                    {resImage6 && (
                        <div className="col-span-5 col-start-4 row-start-4 md:col-span-3 md:col-start-10 md:row-start-3 flex flex-col gap-2">
                            <span className="text-xs opacity-60 font-mono">{resDate6}</span>
                            <div className="w-full aspect-[3/4] overflow-hidden ">
                                <img src={resImage6} className="w-full h-full object-cover" alt="" />
                            </div>
                        </div>
                    )}
                </div>
            )}

            {galleryVariant === 'variant-asymmetric' && resImage7 && (
                <div className="max-w-[1362px] mx-auto mt-16 md:mt-24 flex flex-col gap-2 w-full">
                    <span className="text-xs opacity-60 font-mono">{resDate7}</span>
                    {/* aspect-[16/9] eller w-full h-[500px] fungerar perfekt för ett episkt avslut */}
                    <div className="w-full aspect-[16/7] md:aspect-[16/9] overflow-hidden ">
                        <img src={resImage7} className="w-full h-full object-cover" alt="Final showcase" />
                    </div>
                </div>
            )}
            {/* LAYOUT VARIANT 2: DET ENHETLIGA, RAKA RUTNÄTET (För dina andra projekt) */}
            {galleryVariant === 'variant-clean-grid' && (
                <div className="max-w-[1362px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                    {allImages.map((img, index) => (
                        <div key={index} className="flex flex-col gap-3 group">
                            <span className="text-xs opacity-60 font-mono">{img.date}</span>
                            {/* Raka, snygga 16:10 kort som är helt enhetliga */}
                            <div className="w-full aspect-[16/10] overflow-hidden shadow-sm rounded-lg">
                                <img
                                    src={img.src}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                                    alt=""
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
