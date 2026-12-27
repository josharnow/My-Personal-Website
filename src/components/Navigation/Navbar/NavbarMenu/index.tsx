import React from "react";
import Link from "next/link";
import styles from '../styles.module.scss';

const socialLinks = [
  {
    label: "Email contact@josharnow.com",
    href: "mailto:contact@josharnow.com",
    iconClass: "pi pi-envelope",
    text: "Email",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joshuaarnow/",
    iconClass: "pi pi-linkedin",
    text: "LinkedIn",
  },
  {
    label: "GitHub",
    href: "https://github.com/josharnow",
    iconClass: "pi pi-github",
    text: "GitHub",
  },
];

const NavbarMenu = ({ toggle, isOpen, navigationOptions }: { 
  toggle: () => void; 
  isOpen: boolean;
  navigationOptions: NavigationOption[];
  }) => {
  function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
  }

  function handleNavigation() {
    toggle();
    window.requestAnimationFrame(() => {
      document.getElementById("mobile-navigation-toggle")?.focus();
    });
  }

  return (
    <>
      <div
        id="mobile-navigation-menu"
        aria-hidden={ !isOpen }
        className={ classNames(
        styles.navbarMenu,
        "shadow-3xl",
        isOpen ? styles.open : styles.closed,
        "px-4 rounded-b-3xl bg-slate-700 opacity-90"
        ) }
      >
          <ul aria-label="Primary navigation" className="space-y-2 py-2">
            { navigationOptions.map((option) => (
              <li key={ option.name } className="">
                <Link
                  onClick={ handleNavigation }
                  href={ option.href }
                  prefetch={ option.prefetch }
                  tabIndex={ isOpen ? undefined : -1 }
                  aria-current={ option.current ? "page" : undefined }
                  className={ classNames(styles.navigationLink,
                  option.current ? "bg-blue-500 text-black shadow-3xl" : "text-gray-400  hover:bg-blue-500 hover:bg-opacity-15 hover:shadow-3xl",
                    "hover:text-white group flex gap-x-3 rounded-md p-2 text-xl leading-6 font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                    ) }>
                  <option.icon aria-hidden="true" className={ classNames(
                    styles.navigationLinkIcon,
                    option.current ? "text-black" : "text-gray-300", " group-hover:text-white h-6 w-6 shrink-0") } />
                  { option.name }
                </Link>
              </li>
            )) }
          </ul>
          <div className="flex items-center justify-center gap-x-3 border-t border-slate-600 py-3">
            { socialLinks.map((social) => (
              <a
                key={ social.href }
                href={ social.href }
                target={ social.href.startsWith("mailto:") ? undefined : "_blank" }
                rel={ social.href.startsWith("mailto:") ? undefined : "noreferrer" }
                aria-label={ social.label }
                tabIndex={ isOpen ? undefined : -1 }
                className="inline-flex items-center gap-x-1.5 rounded-md bg-black px-3 py-2 text-sm font-medium text-white shadow-3xl shadow-blue-500 hover:bg-blue-500 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <i aria-hidden="true" className={ social.iconClass } />
                <span>{ social.text }</span>
              </a>
            )) }
          </div>
      </div>
    </>
  );
};

export default NavbarMenu;
