"use client";

import { IoMenuSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { useEffect, useRef } from "react";
import NavLink from "./NavLink";
import { useLocale } from "next-intl";

interface ToggleNavbarProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const Toggle_Navbar = ({ isOpen, setIsOpen }: ToggleNavbarProps) => {
  const currentLocale = useLocale();
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [setIsOpen]);

  return (
    <section ref={menuRef} className="lg:hidden flex text-lg relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="cursor-pointer"
      >
        {isOpen ? <IoMdClose size={30} /> : <IoMenuSharp size={30} />}
      </button>

      <div
        className={`sidebar absolute top-10 my-2 w-52 z-50 rounded-xl dark:bg-secondary bg-primary p-5 border border-zinc-100 dark:border-zinc-800 shadow-xl transition-all duration-200 ${
          isOpen
            ? "visible opacity-100 translate-y-0 pointer-events-auto"
            : "invisible opacity-0 -translate-y-2 pointer-events-none"
        } ${currentLocale === "ar" ? "-right-5 mx-2" : "-left-5 mx-4"}`}
      >
        <div className="flex flex-col gap-4">
          <NavLink setIsOpen={setIsOpen} />
        </div>
      </div>
    </section>
  );
};

export default Toggle_Navbar;
