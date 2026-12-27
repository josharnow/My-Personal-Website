// NOTE - https://www.reddit.com/r/reactjs/comments/17i3a1p/what_is_the_benefit_of_the_indextsx_naming/
import React from "react";
import styles from './styles.module.scss';
import { ContactModal } from "@/src/components";
import NavbarMenu from "./NavbarMenu";
import NavbarMenuButton from "./NavbarMenuButton";
import Link from "next/link";

const Navbar = ({ toggle, isOpen, navigationOptions, segment }: { 
  toggle: () => void; 
  isOpen: boolean;
  navigationOptions: NavigationOption[];
  segment: string | null;
  }) => {
  const isPortfolioActive = segment === "portfolio";
  const isResumeActive = segment === "resume";
  const isThesisActive = segment === "masters-thesis";

  function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
  }
  return (
    <>
      <nav aria-label="Mobile navigation" className={ classNames(styles.navbar, "h-20 sm:hidden fixed shadow-3xl")}>
        <div 
          className={ classNames(
            styles.navbar, 
            "absolute left-0 right-0 top-0 bottom-0 z-40 bg-slate-700",
          ) }
        >
          <div className="flex justify-between items-center gap-x-1 h-full w-full px-2 xs:px-3 py-2">
            <div className="flex gap-x-1 xs:gap-x-1.5 items-center min-w-0">
              <ContactModal 
                triggerElement={ (
                  <>
                    <span className={ classNames(styles.mobileNavLabel, "group-hover/modal-btn:translate-x-40 text-center transition duration-500 flex items-center whitespace-nowrap") }>
                      🙋‍♂️ Contact<span className={ styles.wideLabel }>&nbsp;Me</span>
                    </span>
                    <div aria-hidden="true" className="-translate-x-40 group-hover/modal-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                      📇
                    </div>
                  </>) }
                modalTriggerClassName="bg-black text-white flex justify-center items-center group/modal-btn shadow-3xl shadow-blue-500 w-fit h-fit min-h-[36px] max-h-16 px-1.5 xs:px-2 py-1.5 rounded-md whitespace-nowrap"
              />
              <Link
                className={ classNames(
                  "px-1.5 xs:px-2 py-1.5 rounded-md text-center relative overflow-hidden flex justify-center items-center shadow-3xl w-fit h-fit min-h-[36px] max-h-16 whitespace-nowrap group/portfolio-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  isPortfolioActive ? "bg-blue-500 text-black font-medium" : "bg-black text-white shadow-blue-500"
                ) }
                href="/portfolio"
                prefetch={ true }
                aria-current={ isPortfolioActive ? "page" : undefined }
              >
                <span className={ classNames(styles.mobileNavLabel, "group-hover/portfolio-btn:translate-x-40 text-center transition duration-500 flex items-center whitespace-nowrap") }>
                  🚀 Portfolio
                </span>
                <div aria-hidden="true" className="-translate-x-40 group-hover/portfolio-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                  💼
                </div>
              </Link>
              <Link 
                className={ classNames(
                  "px-1.5 xs:px-2 py-1.5 rounded-md text-center relative overflow-hidden flex justify-center items-center shadow-3xl w-fit h-fit min-h-[36px] max-h-16 whitespace-nowrap group/resume-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  isResumeActive ? "bg-blue-500 text-black font-medium" : "bg-black text-white shadow-blue-500"
                ) }
                href="/resume"
                prefetch={ true }
                aria-current={ isResumeActive ? "page" : undefined }
              >
                <span className={ classNames(styles.mobileNavLabel, "group-hover/resume-btn:translate-x-40 text-center transition duration-500 flex items-center whitespace-nowrap") }>
                  📄 Résumé
                </span>
                <div aria-hidden="true" className="-translate-x-40 group-hover/resume-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                  📈
                </div>
              </Link>
              <Link
                className={ classNames(
                  "px-1.5 xs:px-2 py-1.5 rounded-md text-center relative overflow-hidden flex justify-center items-center shadow-3xl w-fit h-fit min-h-[36px] max-h-16 whitespace-nowrap group/thesis-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  isThesisActive ? "bg-blue-500 text-black font-medium" : "bg-black text-white shadow-blue-500"
                ) }
                href="/masters-thesis"
                prefetch={ true }
                aria-current={ isThesisActive ? "page" : undefined }
              >
                <span className={ classNames(styles.mobileNavLabel, "group-hover/thesis-btn:translate-x-40 text-center transition duration-500 flex items-center whitespace-nowrap") }>
                  🎓 <span className={ styles.srOnlyBelowWide }>Master’s&nbsp;</span>Thesis
                </span>
                <div aria-hidden="true" className="-translate-x-40 group-hover/thesis-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                  🧑‍🔬
                </div>
              </Link>
            </div>
            <NavbarMenuButton toggle={ toggle } isOpen={ isOpen } />
          </div>
        </div>
        <NavbarMenu isOpen={isOpen} navigationOptions={navigationOptions} toggle={toggle} />
      </nav>
    </>
  );
};

export default Navbar;
