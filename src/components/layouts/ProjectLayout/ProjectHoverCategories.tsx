import IconFlower4 from '@/components/svgs/icon-4';
import { useState } from 'react';

// 1. TYPDEFINIERING (TypeScript)
// Här bestämmer vi vad denna komponent MÅSTE få för data från huvudfilen
type ProjectHoverCategoriesProps = {
    cat1Title?: string;
    cat1Text?: string;
    cat2Title?: string;
    cat2Text?: string;
    cat3Title?: string;
    cat3Text?: string;
    cat4Title?: string;
    cat4Text?: string;
};

export default function ProjectHoverCategories({
    cat1Title = 'Kategori 1',
    cat1Text = 'Text saknas för kategori 1.',
    cat2Title = 'Kategori 2',
    cat2Text = 'Text saknas för kategori 2.',
    cat3Title = 'Kategori 3',
    cat3Text = 'Text saknas för kategori 3.',
    cat4Title = 'Kategori 4',
    cat4Text = 'Text saknas för kategori 4.'
}: ProjectHoverCategoriesProps) {
    // En lista med våra kategorier för att enkelt kunna loopa ut dem i spalten till vänster
    const categories = [
        { id: 1, title: cat1Title, text: cat1Text },
        { id: 2, title: cat2Title, text: cat2Text },
        { id: 3, title: cat3Title, text: cat3Text },
        { id: 4, title: cat4Title, text: cat4Text }
    ];

    // 2. STATE LOGIK
    // Vi håller koll på vilket objekt (id) som är aktivt just nu. Standard är första kategorin.
    const [activeId, setActiveId] = useState<number>(1);

    // Hitta texten för den kategori som är aktiv just nu
    const currentActiveCategory = categories.find((cat) => cat.id === activeId);

    return (
        <section className="w-full max-w-5xl bg-p-yellow mx-auto px-10 pt-10 pb-5 md:py-20 flex flex-col md:flex-row gap-7 xsm:gap-12 items-start select-none">
            {/* VÄNSTER SPALT: Menyvalen */}
            <div className="bg-p-yellow w-full items-center md:items-stretch justify-center md:justify-normal md:w-1/3 flex flex-col gap-2 xsm:gap-5">
                {categories.map((cat) => {
                    const isActive = cat.id === activeId;

                    return (
                        <div
                            key={cat.id}
                            /* mouseEnter fixar hover på dator, click fixar touch på mobil */
                            onMouseEnter={() => setActiveId(cat.id)}
                            onClick={() => setActiveId(cat.id)}
                            className="flex items-center gap-1 xsm:gap-3 cursor-pointer group transition-all duration-300"
                        >
                            {/* IKONEN: Visas bara (eller blir synlig) om kategorin är aktiv */}
                            <div
                                className={`transition-all duration-300 transform ${
                                    isActive
                                        ? 'opacity-100 translate-x-0 text-brown'
                                        : 'opacity-0 -translate-x-2 text-brown-30'
                                }`}
                            >
                                <IconFlower4 className="w-6 h-6 fill-current" />
                            </div>

                            {/* TEXTEN/ORDET: Blir brun/röd om aktiv, annars grå */}
                            <span
                                className={`category-hover transition-colors duration-300 ${
                                    isActive
                                        ? 'text-brown text-[25px] xsm:text-[40px]'
                                        : 'text-brown-vit text-[15px] xsm:text-[30px] group-hover:text-brown-vit '
                                }`}
                            >
                                {cat.title}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* HÖGER SPALT: Den dynamiska textrutan */}
            <div className="bg-p-yellow w-full md:w-2/3 h-[300px] xsm:h-[200px] md:h-[300px] overflow-hidden flex items-top justify-start text-center md:text-left transition-all duration-500">
                <p className="category-text transition-all duration-300 text-[16px] md:text-[20px] leading-[25px] md:leading-[39px]">
                    {currentActiveCategory?.text}
                </p>
            </div>
        </section>
    );
}
