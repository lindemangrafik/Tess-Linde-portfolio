import Section from '../Section';

type PortfolioCategory = {
    name: string;
    image: string;
    imageAlt: string;
    label: string;
    desktopOverlay?: string;
    href: string;
    position: string;
    mobileLabelClass: string;
    cases: { title: string; description: string; image: string; href: string }[];
};

const categories: PortfolioCategory[] = [
    {
        name: 'Art Direction',
        image: '/images/Tavla.png',
        imageAlt: 'Hand-drawn inspiration board for art direction',
        label: 'Grafisk design',
        href: '/projects#art-direction',
        position: 'portfolio-nav__item--art',
        mobileLabelClass: 'portfolio-nav__mobile-cta--art',
        cases: [
            {
                title: 'Swell',
                description: 'Visuell identitet för skateboard',
                image: '/images/bg1.jpg',
                href: '/projects/project-one'
            },
            {
                title: 'Södra',
                description: 'En varm och tydlig berättelse',
                image: '/images/bg3.jpg',
                href: '/projects/project-three'
            }
        ]
    },
    {
        name: 'Fotografi',
        image: '/images/Kameramindre.png',
        imageAlt: 'Illustration of a camera',
        label: 'Fotografering',
        href: '/projects#photography',
        position: 'portfolio-nav__item--camera',
        mobileLabelClass: 'portfolio-nav__mobile-cta--camera',
        cases: [
            {
                title: 'Södra',
                description: 'Fotografi och innehåll',
                image: '/images/bg3.jpg',
                href: '/projects/project-three'
            },
            {
                title: 'Projekt två',
                description: 'Bilder med egen karaktär',
                image: '/images/bg2.jpg',
                href: '/projects/project-two'
            }
        ]
    },
    {
        name: 'Social Media',
        image: '/images/mobilen.png',
        imageAlt: 'Illustration of a phone with a cat on screen',
        label: 'sociala Medier',
        href: '/projects#social-media',
        position: 'portfolio-nav__item--phone',
        mobileLabelClass: 'portfolio-nav__mobile-cta--phone',
        cases: [
            {
                title: 'Södra',
                description: 'Sociala berättelser i rörelse',
                image: '/images/bg3.jpg',
                href: '/projects/project-three'
            },
            {
                title: 'Projekt två',
                description: 'Innehåll för digitala kanaler',
                image: '/images/bg2.jpg',
                href: '/projects/project-two'
            }
        ]
    },
    {
        name: 'Web Content',
        image: '/images/kameraskugga.png',
        imageAlt: 'Illustration of Tess working at her desk',
        label: 'Webb',
        desktopOverlay: '/images/computer-dummy.png',
        href: '/projects#web-content',
        position: 'portfolio-nav__item--web',
        mobileLabelClass: 'portfolio-nav__mobile-cta--web',
        cases: [
            {
                title: 'Södra',
                description: 'Digitalt innehåll och form',
                image: '/images/bg3.jpg',
                href: '/projects/project-three'
            },
            {
                title: 'Projekt två',
                description: 'En tydlig digital upplevelse',
                image: '/images/bg2.jpg',
                href: '/projects/project-two'
            }
        ]
    }
];

export default function PortfolioNavigation(props) {
    const { elementId, colors, styles = {} } = props;

    return (
        <Section elementId={elementId} colors={colors} styles={styles.self}>
            <section className="portfolio-nav" aria-labelledby="portfolio-nav-title">
                <h2 className="portfolio-nav__heading" id="portfolio-nav-title">
                    Utforska mitt arbete
                </h2>

                <div className="portfolio-nav__stage" aria-label="Interaktiv illustration av Tess arbetsplats">
                    <img
                        className="portfolio-nav__background"
                        src="/images/bakgrund.png"
                        alt="Illustration av Tess vid sitt skrivbord"
                    />
                    {categories.map((category) => (
                        <div key={category.name} className={`portfolio-nav__item ${category.position}`}>
                            {category.desktopOverlay && (
                                <img className="portfolio-nav__web-overlay" src={category.desktopOverlay} alt="" />
                            )}
                            <a
                                className="portfolio-nav__art-link"
                                href={category.href}
                                aria-label={`Se projekt inom ${category.name}`}
                            >
                                <img
                                    className={category.desktopOverlay ? 'portfolio-nav__mobile-image' : undefined}
                                    src={category.image}
                                    alt={category.imageAlt}
                                />
                                <span className="portfolio-nav__mobile-label">{category.name}</span>
                            </a>
                            {/* Mobile category CTA label; desktop category text lives in the popup instead. */}
                            <span className={`portfolio-nav__mobile-cta ${category.mobileLabelClass}`}>
                                {category.label}
                            </span>
                            <div className="portfolio-nav__popover" aria-label={`${category.name}: utvalda case`}>
                                {/* Desktop category text takes the former badge position above the case cards. */}
                                <span className="portfolio-nav__popover-label">{category.label}</span>
                                <div className="portfolio-nav__case-grid">
                                    {category.cases.map((project) => (
                                        <a
                                            className="portfolio-nav__case"
                                            href={project.href}
                                            key={`${category.name}-${project.title}`}
                                        >
                                            <img src={project.image} alt="" />
                                            <strong>{project.title}</strong>
                                            <span>{project.description}</span>
                                            <span className="portfolio-nav__case-arrow" aria-hidden="true">
                                                →
                                            </span>
                                        </a>
                                    ))}
                                </div>
                                <a className="portfolio-nav__all" href={category.href}>
                                    Se fler case <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </Section>
    );
}
