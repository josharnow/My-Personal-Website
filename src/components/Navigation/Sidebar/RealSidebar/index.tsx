"use client";
import Link from "next/link";
import { ContactModal, SidebarSocialButton } from "@/src/components";
import Logo from "../../Logo";
import styles from "../styles.module.scss";

const ConsolidatedSidebar = ({
  isOpen,
  toggle,
  navigationOptions,
  segment,
}: {
  isOpen: boolean;
  toggle: () => void;
  navigationOptions: NavigationOption[];
  segment: string | null;
}) => {
  const isResumeActive = segment === "resume";
  const isThesisActive = segment === "masters-thesis";

  function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
  }



  return (
    <>
      {/* Consolidated sidebar with all features from both RealSidebar and ShadowSidebar */}
      <div 
        className={ classNames(styles.sidebarContainer, "hidden sm:h-screen sm:flex bg-slate-700") }
        style={ { boxShadow: "5px 0px 11px rgba(0, 0, 0, 0.68)" } }
      >
      {/* <div className="h-screen lg:flex lg:w-fit lg:inset-y-0"> */}
        <div className={ classNames( "flex grow flex-col gapy-y-5 overflow-y-auto px-6 pb-4") }>
        {/* <div className="flex grow flex-col gapy-y-5 overflow-y-auto bg-white px-6 pb-4 border-r-2"> */}
          {/* <div className="flex h-16 shrink-0 w-full"> */}
          <div className="flex h-16 shrink-0 items-center justify-center p-2 gap-x-2">
            <Link href="/" prefetch={ true } aria-label="Josh Arnow home" className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" style={ { height: '2rem', width: '2rem' } }>
              <Logo />
            </Link>
            <Link href="/" prefetch={ true } className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
              <span className="text-white font-medium whitespace-nowrap sm:text-lg text-xl">Josh Arnow</span>
            </Link>
          </div>
          <nav aria-label="Primary navigation" className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  { navigationOptions.map((option) => (
                    <li key={ option.name }>
                      <Link href={ option.href } prefetch={ option.prefetch } aria-current={ option.current ? "page" : undefined } className={ classNames(styles.navigationLink, option.current ? "bg-blue-500 text-black shadow-3xl" : "text-gray-400  hover:bg-blue-500 hover:bg-opacity-15 hover:shadow-3xl", "hover:text-white group flex gap-x-2 rounded-md p-2 sm:text-lg text-xl leading-6 font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400") }>
                        {/*  NOTE - Classes after the comma will be applied regardless of outcome of ternary */ }
                        <option.icon aria-hidden="true" className={ classNames(
                          styles.navigationLinkIcon,
                          option.current ? "text-black" : "text-gray-300", " group-hover:text-white h-6 w-6 shrink-0") } />
                        {/* <option.icon className="text-gray-300 group-hover:text-white h-6 w-6 shrink-0" /> */}
                        <span>{ option.name }</span>
                      </Link>
                    </li>

                  )) }
                </ul>
              </li>
            </ul>
            <div className="flex flex-col items-center gap-y-2">
              <div className="flex gap-x-1">
                <SidebarSocialButton href="mailto:contact@josharnow.com" popoverContent="contact@josharnow.com">
                  <i className="pi pi-envelope"></i>
                </SidebarSocialButton>
                <SidebarSocialButton href="https://www.linkedin.com/in/joshuaarnow/" popoverContent="LinkedIn">
                  <i className="pi pi-linkedin"></i>
                </SidebarSocialButton>
                <SidebarSocialButton href="https://github.com/josharnow" popoverContent="GitHub">
                  <i className="pi pi-github"></i>
                </SidebarSocialButton>
              </div>
              {/* <Divider type="solid" layout="horizontal" className="w-full " /> */}
              <ContactModal 
                triggerElement={ (
                  <>
                    <span className="group-hover/modal-btn:translate-x-40 text-center transition duration-500 text-sm xs:text-base flex items-center">
                      🙋‍♂️ Contact Me
                    </span>
                    <div aria-hidden="true" className="-translate-x-40 group-hover/modal-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                      📇
                    </div>
                  </>) }
              />
              <div className="flex gap-x-1">
                <Link 
                  className={ classNames(
                    "px-3 py-2 rounded-md text-center relative overflow-hidden flex justify-center shadow-3xl w-fit whitespace-nowrap group/resume-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                    isResumeActive ? "bg-blue-500 text-black font-medium" : "bg-black text-white shadow-blue-500"
                  ) }
                  href="/resume"
                  prefetch={ true }
                  aria-current={ isResumeActive ? "page" : undefined }
                >
                  <span className="group-hover/resume-btn:translate-x-40 text-center transition duration-500 flex items-center whitespace-nowrap">
                    📄 Résumé
                  </span>
                  <div aria-hidden="true" className="-translate-x-40 group-hover/resume-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                    📈
                  </div>
                </Link>
                <Link 
                  className={ classNames(
                    "px-3 py-2 rounded-md text-center relative overflow-hidden flex justify-center shadow-3xl w-fit whitespace-nowrap group/thesis-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                    isThesisActive ? "bg-blue-500 text-black font-medium" : "bg-black text-white shadow-blue-500"
                  ) }
                  href="/masters-thesis"
                  prefetch={ true }
                  aria-current={ isThesisActive ? "page" : undefined }
                >
                  <span className="group-hover/thesis-btn:translate-x-40 text-center transition duration-500 flex items-center whitespace-nowrap">
                    🎓 Master’s Thesis
                  </span>
                  <div aria-hidden="true" className="-translate-x-40 group-hover/thesis-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-black z-20">
                    🧑‍🔬
                  </div>
                </Link>
              </div>
            </div>
            {/* TODO - Add date and time to the bottom of the navbar */ }
          </nav>
        </div>
      </div>
    </>
  );
};
export default ConsolidatedSidebar;
