import classNames from 'classnames';
import dayjs from 'dayjs';
import * as React from 'react';

import { Annotated } from '@/components/Annotated';
import Link from '@/components/atoms/Link';
import { DynamicComponent } from '@/components/components-registry';
import ImageBlock from '@/components/molecules/ImageBlock';
import { PageComponentProps, ProjectLayout } from '@/types';
import BaseLayout from '../BaseLayout';
import ProjectHoverCategories from './ProjectHoverCategories';
import ProjectProcessSlider from './ProjectProcessSlider';
import ProjectResultGallery from './ProjectResultGallery';

type ComponentProps = PageComponentProps &
    ProjectLayout & {
        prevProject?: ProjectLayout;
        nextProject?: ProjectLayout;

        galleryVariant?: 'variant-asymmetric' | 'variant-clean-grid';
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

const Component: React.FC<ComponentProps> = (props) => {
    const {
        title,
        date,
        client,
        description,
        tools,
        markdownContent,
        media,
        prevProject,
        nextProject,
        bottomSections = []
    } = props;
    const dateTimeAttr = dayjs(date).format('YYYY-MM-DD HH:mm:ss');
    const formattedDate = dayjs(date).format('YYYY-MM-DD');

    return (
        <BaseLayout {...props}>
            {/* Sektionen får din randiga bakgrundsklass från globala CSS */}
            <article>
                <section className="relative w-full min-h-screen bg-p-yellow pt-12 md:pt-20  flex flex-col items-center justify-start overflow-hidden">
                    {/* CENTRERAT TEXTBLOCK (Din Figma-layout) */}
                    <div className=" relative z-10 flex flex-col items-center text-center max-w-5xl px-4 select-none ">
                        {/* 1. GIGANTISK PROJEKTRUBRIK (T.ex. "SÖDRA") */}
                        <h1 className="text-h1">{title}</h1>
                        {/* 2. DET BRUNA STRÄCKET UNDER RUBRIKEN */}
                        <div className="w-[300px] md:w-[500px] lg:w-[714px] h-[3px] bg-p-red/30 -mt-5 -rotate-[4deg]" />

                        {/* 3. SUBTITLE / BESKRIVNING (T.ex. "Content Design") */}
                        {description && <p className="text-h2 mt-3 ">{description}</p>}
                    </div>

                    {/* 4. ANVÄNDA VERKTYG & CLIENT (Hämtas dynamiskt) */}
                    <div className=" flex flex-col items-center gap-2 mt-10 xl:mt-18 z-10">
                        {client && <span className="tools">Använda Verktyg:</span>}
                        <span className="tools-2 mx-10 xsm:mx-23 sm:mx-31 text-center">{tools}</span>
                    </div>

                    {/* 5. STORA BILDEN MED RUNDADE TOPPHÖRN (Din skogsbild/video) */}
                    {media && (
                        <figure className="relative w-screen -mt-17 md:-mt-30 z-0">
                            <ProjectMedia media={media} />
                        </figure>
                    )}
                </section>

                <section>
                    <div className=" bg-p-yellow">
                        <ProjectHoverCategories {...props} />
                    </div>
                </section>

                <section>
                    <div>
                        <ProjectResultGallery {...props} />
                    </div>
                </section>
                <section>
                    <div>
                        <ProjectProcessSlider {...props} />
                    </div>
                </section>
            </article>

            {(prevProject || nextProject) && (
                <nav className="w-full bg-p-red-brown py-16 px-8 md:px-19 overflow-hidden">
                    {/* En container som maxar bredden och centrerar innehållet */}
                    <div className="w-full flex flex-col gap-12 relative">
                        {/* NÄSTA PROJEKT (Placeras till vänster) */}
                        {nextProject && (
                            <div className="self-start w-[80%] md:w-[60%] flex flex-col gap-4">
                                <h3 className="text-h4 uppercase">Nästa projekt</h3>
                                <div className="flex items-center gap-3">
                                    <ProjectNavItem project={nextProject} className="items-end" />
                                    <span className="text-white text-3xl hidden sm:block">→</span>
                                </div>
                            </div>
                        )}

                        {/* FÖREGÅENDE PROJEKT (Placeras till höger) */}
                        {prevProject && (
                            <div className="self-end w-[80%] md:w-[60%]  flex flex-col gap-4 items-end text-right mt-8">
                                <h3 className="text-h5 uppercase">Eller föregående projekt</h3>
                                <div className="flex items-center gap-3">
                                    <span className="text-white text-3xl hidden sm:block">←</span>
                                    {/* Även här skickas className med */}
                                    <ProjectNavItem project={prevProject} className="items-start" />
                                </div>
                            </div>
                        )}
                    </div>
                </nav>
            )}

            {bottomSections?.map((section, index) => {
                return <DynamicComponent key={index} {...section} />;
            })}
        </BaseLayout>
    );
};
export default Component;

// function ProjectMedia({ media }) {
//     return <DynamicComponent {...media} className={classNames({ 'w-full': media.type === 'ImageBlock' })} />;
// }

type ProjectMediaProps = {
    media: ProjectLayout['media'];
};

function ProjectMedia({ media }: ProjectMediaProps) {
    return (
        <div className="relative w-full flex justify-center">
            {/* LAGER 1: Fotot */}
            <div className=" aspect-[9/20] max-h-[140vh] md:max-h-none md:aspect-auto   xsm:h-[900px] md:h-[1000px] w-[100vh] md:w-full overflow-hidden">
                <div
                    className="
                h-full w-full [&_data]:h-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top
                
                "
                >
                    <DynamicComponent {...media} />
                </div>
            </div>

            {/* LAGER 2 & 3: SVG:erna */}
            {/* Vi använder h-[180px] på mobil och h-[115px] på desktop (md:) */}
            {/* Vi använder också scale-x-[1.5] på riktigt små skärmar för att göra kurvan "smalare/brantare" i förhållande till skärmen */}
            <div className="absolute top-0 left-0 w-full h-[100px]  md:h-[170px] pointer-events-none">
                {/* Gul fyllning */}
                <svg viewBox="0 0 1906 229" preserveAspectRatio="none" className="w-full h-full z-20">
                    <path
                        d="M1919.4,9.99l-212.87,8.59s27.75,65.68-7.32,122.57c-14.4,23.36-43.66,40.55-73.14,52.69-39.83,16.41-82.61,24.46-125.69,24.46h-216.86s-149.65,0-149.65,0c0,0-173.97,0-173.97,0h-173.97s-149.65,0-149.65,0h-216.86c-43.08,0-85.86-8.05-125.69-24.46-29.48-12.14-58.73-29.33-73.14-52.69-35.07-56.88-7.32-122.57-7.32-122.57L.4,9.99 V0 H1919.4 Z"
                        className="fill-p-yellow"
                    />
                </svg>

                {/* Blå konturlinje */}
                <svg
                    viewBox="0 0 1906 229"
                    preserveAspectRatio="none"
                    className="absolute top-0 left-0 w-full h-full z-30"
                >
                    <path
                        d="M1919.4,9.99l-212.87,8.59s27.75,65.68-7.32,122.57c-14.4,23.36-43.66,40.55-73.14,52.69-39.83,16.41-82.61,24.46-125.69,24.46h-216.86s-149.65,0-149.65,0c0,0-173.97,0-173.97,0h-173.97s-149.65,0-149.65,0h-216.86c-43.08,0-85.86-8.05-125.69-24.46-29.48-12.14-58.73-29.33-73.14-52.69-35.07-56.88-7.32-122.57-7.32-122.57L.4,9.99"
                        stroke="#A9C6FF"
                        className="stroke-5 md:stroke-10"
                        fill="none"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>
        </div>
    );
}

function ProjectNavItem({ project, className }) {
    return (
        <Annotated content={project}>
            <Link className={classNames('group flex flex-col gap-6 w-full', className)} href={project}>
                {project.featuredImage && (
                    <div className="w-full overflow-hidden aspect-6/2">
                        <ImageBlock
                            {...project.featuredImage}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                )}
                <span className="nere uppercase transition">{project.title}</span>
            </Link>
        </Annotated>
    );
}
