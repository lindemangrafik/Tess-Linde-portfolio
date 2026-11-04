import classNames from 'classnames';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import { Link, Social } from '@/components/atoms';
import DrawUnderlineLink from '@/components/molecules/DrawUnderlineLink';
import ImageBlock from '@/components/molecules/ImageBlock';
import CloseIcon from '@/components/svgs/close';
import MenuIcon from '@/components/svgs/menu';
import HeaderLink from './HeaderLink';

export default function Header(props) {
    const { isSticky, styles = {}, ...rest } = props;
    const headerWidth = styles.self?.width ?? 'narrow';
    return (
        <header className={classNames(isSticky ? 'sticky top-0 z-10' : 'relative', '')}>
            <div
                className={classNames({
                    'max-w-7xl mx-auto xl:border-x xl:border-current': headerWidth === 'narrow',
                    'max-w-8xl mx-auto 2xl:border-x 2xl:border-current': headerWidth === 'wide',
                    'w-full': headerWidth === 'full'
                })}
            >
                <Link href="#main" className="sr-only">
                    Skip to main content
                </Link>
                <HeaderVariants {...rest} />
            </div>
        </header>
    );
}

function HeaderVariants(props) {
    const { headerVariant = 'variant-d', ...rest } = props;
    if (headerVariant === 'variant-c') {
        return <HeaderVariantC {...rest} />;
    }
    return <HeaderVariantD {...rest} />;
}

function HeaderVariantD(props) {
    const { primaryLinks = [], ctaLink, ...logoProps } = props;

    return (
        <div className="relative flex items-center justify-between bg-p-yellow w-[calc(100%-2rem)] max-w-[1100px] h-13 mx-auto mt-6 lg:mt-8 pr-2 lg:px-12 lg:border-2 lg:border-brown rounded-full">
            <SiteLogoLink {...logoProps} />

            {primaryLinks.length > 0 && (
                <ul className="hidden lg:flex items-center gap-7">
                    <ListOfLinksD links={primaryLinks} />
                </ul>
            )}

            {ctaLink && (
                <Link
                    href={ctaLink.url}
                    className="hidden lg:flex items-center justify-center h-[30px] px-6 rounded-[6px] bg-brown/50 text-white font-kabel font-medium text-[20px]"
                >
                    {ctaLink.label}
                </Link>
            )}

            {(primaryLinks.length > 0 || ctaLink) && (
                <MobileMenu primaryLinks={primaryLinks} socialLinks={[]} {...logoProps} />
            )}
        </div>
    );
}

function HeaderVariantC(props) {
    const { primaryLinks = [], socialLinks = [], ...logoProps } = props;
    return (
        <div className="relative flex items-stretch">
            <SiteLogoLink {...logoProps} />
            {socialLinks.length > 0 && (
                <ul className="hidden ml-auto border-l border-current lg:flex">
                    <ListOfSocialLinks links={socialLinks} inMobileMenu={false} />
                </ul>
            )}
            {primaryLinks.length > 0 && (
                <ul
                    className={classNames('hidden border-l border-current divide-x divide-current lg:flex', {
                        'ml-auto': primaryLinks.length === 0
                    })}
                >
                    <ListOfLinks links={primaryLinks} inMobileMenu={false} />
                </ul>
            )}
            {(primaryLinks.length > 0 || socialLinks.length > 0) && <MobileMenu {...props} />}
        </div>
    );
}

function ListOfLinksD({ links }) {
    return links.map((link, index) => (
        <li key={index}>
            <DrawUnderlineLink href={link.url}>{link.label}</DrawUnderlineLink>
        </li>
    ));
}
function MobileMenu(props) {
    const { primaryLinks = [], socialLinks = [], ...logoProps } = props;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleRouteChange = () => {
            setIsMenuOpen(false);
        };
        router.events.on('routeChangeStart', handleRouteChange);

        return () => {
            router.events.off('routeChangeStart', handleRouteChange);
        };
    }, [router.events]);

    return (
        <div className="ml-auto lg:hidden">
            <button
                aria-label="Open Menu"
                className="h-10 min-h-full p-2 text-lg  focus:outline-hidden"
                onClick={() => setIsMenuOpen(true)}
            >
                <MenuIcon className="fill-current w-icon h-icon" />
            </button>

            {/* BACKDROP */}
            <div
                className={classNames(
                    'fixed z-10 inset-0 bg-black/30 transition-opacity duration-300',
                    isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                )}
                aria-hidden="true"
                onClick={() => setIsMenuOpen(false)}
            />

            {/* MENYN */}
            <div
                className={classNames(
                    'fixed z-20 top-0 right-0 h-full w-[300px] bg-brown-vit transition-transform duration-300 ease-in-out',
                    isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                )}
            >
                <div className="flex flex-col min-h-full">
                    <div className="flex items-stretch justify-between">
                        <SiteLogoLink {...logoProps} />
                        <div className="">
                            <button
                                aria-label="Close Menu"
                                className="h-10 min-h-full p-4 text-lg focus:outline-hidden"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <CloseIcon className="fill-current w-6  h-6 " />
                            </button>
                        </div>
                    </div>
                    {(primaryLinks.length > 0 || socialLinks.length > 0) && (
                        <div className="flex flex-col items-center px-4 py-20 space-y-12 grow">
                            {primaryLinks.length > 0 && (
                                <ul className="space-y-11">
                                    <ListOfLinks links={primaryLinks} inMobileMenu={true} />
                                </ul>
                            )}
                            {socialLinks.length > 0 && (
                                <ul className="flex flex-wrap justify-center">
                                    <ListOfSocialLinks links={socialLinks} inMobileMenu={true} />
                                </ul>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SiteLogoLink({ title, isTitleVisible, logo }) {
    if (!(logo || (title && isTitleVisible))) {
        return null;
    }
    return (
        <div className="flex items-center border-r border-current">
            <Link href="/" className="flex items-center h-full gap-2 p-4 link-fill">
                {logo && <ImageBlock {...logo} className="max-h-12" />}
                {title && isTitleVisible && <span className="text-base tracking-widest uppercase">{title}</span>}
            </Link>
        </div>
    );
}

function ListOfLinks({ links, inMobileMenu }) {
    const router = useRouter();

    return links.map((link, index) => {
        const isActive = router.pathname === link.url || router.asPath === link.url;

        return (
            <li key={index} className={classNames(inMobileMenu ? 'text-center w-full' : 'inline-flex items-stretch')}>
                <HeaderLink
                    {...link}
                    className={classNames(
                        inMobileMenu ? 'textheader' : 'p-4 link-fill',
                        'relative',
                        isActive &&
                            'after:content-[""] after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-[2px] after:bg-brown'
                    )}
                />
            </li>
        );
    });
}

function ListOfSocialLinks({ links, inMobileMenu = false }) {
    return links.map((link, index) => (
        <li key={index} className="inline-flex items-stretch">
            <Social {...link} className={classNames('text-lg link-fill', inMobileMenu ? 'p-5' : 'p-4')} />
        </li>
    ));
}
