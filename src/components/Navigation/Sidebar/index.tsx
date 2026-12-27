"use client";
import ConsolidatedSidebar from "./RealSidebar";

const Sidebar = ({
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
  return (
    <ConsolidatedSidebar
      isOpen={ isOpen } 
      toggle={ toggle } 
      navigationOptions={ navigationOptions } 
      segment={ segment }
    />
  );
};
export default Sidebar;