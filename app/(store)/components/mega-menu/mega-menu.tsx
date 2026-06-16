"use client";

import React, { useEffect, useState } from "react";
import clsx from "clsx";
import dynamic from "next/dynamic";
import { useModal } from "@/hook/use-modal";
import { Drawer } from "@/components/drawer";

const MegaMenuPanel = dynamic(() => import("./mega-menu-panel"));

interface MegaMenuProps {
  button?: React.ReactElement;
  container?: boolean;
}

const MenuIcon = ({ open }: { open?: boolean }) => (
  <span className="relative flex items-center justify-center">
    <span className="flex flex-col justify-between w-[24px] h-[12px]">
      <span
        className={clsx(
          "bg-black dark:bg-white h-[2px] w-7 transform transition-all duration-300 origin-left",
          open && "rotate-[22deg]"
        )}
      />
      <span
        className={clsx(
          "bg-black dark:bg-white h-[2px] w-7 transform transition-all duration-300 origin-left",
          open && "-rotate-[22deg]"
        )}
      />
    </span>
  </span>
);

export const MegaMenu = ({ button, container }: MegaMenuProps) => {
  const [isDrawerOpen, openDrawer, closeDrawer] = useModal();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpen = () => {
    openDrawer();
  };

  if (!mounted) {
    return button || (
      <button
        type="button"
        aria-label="Open menu"
        className="relative outline-primary outline-offset-2 flex justify-center items-center rounded-full p-1"
      >
        <MenuIcon />
      </button>
    );
  }

  return (
    <>
      {button ? (
        React.cloneElement(button, {
          onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
            button.props.onClick?.(event);
            handleOpen();
          },
        })
      ) : (
        <button
          type="button"
          aria-label="Open menu"
          onClick={handleOpen}
          className="relative outline-primary outline-offset-2 flex justify-center items-center rounded-full p-1"
        >
          <MenuIcon open={isDrawerOpen} />
        </button>
      )}
      <Drawer open={isDrawerOpen} onClose={closeDrawer} position="left" container={false}>
        <div className={clsx("overflow-hidden px-2 pb-8", container && "container pt-4")}>
          <MegaMenuPanel onClose={closeDrawer} />
        </div>
      </Drawer>
    </>
  );
};
