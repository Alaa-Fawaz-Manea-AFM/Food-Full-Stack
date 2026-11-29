"use client";

import { useUserContext } from "@/context/MyState";
import { FaPowerOff } from "react-icons/fa";
import { ROLE_ADMIN } from "@/constant/api";
import { Avatar } from "@/public/assets";
import Image from "next/image";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { logOutAction } from "@/actions/auth";

interface NavLinkProps {
  setIsOpen: (value: boolean) => void;
}

const NavLink = ({ setIsOpen }: NavLinkProps) => {
  const t = useTranslations("Navbar");
  const { user, setUser } = useUserContext();
  const router = useRouter();

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleSignOut = async () => {
    try {
      const result = await logOutAction();

      if (result.success) {
        setUser(null);
        closeMenu();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error("Sign Out Failed");
    }
  };

  return (
    <>
      <Link
        href="/menu"
        onClick={closeMenu}
        className="font-medium hover:underline"
      >
        {t("menu")}
      </Link>

      {user?.name ? (
        <div className="flex gap-3 items-start flex-col lg:flex-row lg:items-center min-w-0">
          <Link
            href="/order"
            onClick={closeMenu}
            className="font-medium hover:underline"
          >
            {t("orders")}
          </Link>

          {user?.role === ROLE_ADMIN && (
            <>
              <Link
                href="/admin"
                onClick={closeMenu}
                className="font-medium hover:underline"
              >
                {t("admin")}
              </Link>

              <Link
                href="/admin/category"
                onClick={closeMenu}
                className="font-medium hover:underline"
              >
                {t("category")}
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={handleSignOut}
            className="font-medium cursor-pointer"
            aria-label="Sign out"
          >
            <FaPowerOff size={25} color="red" />
          </button>

          <div className="flex items-center gap-2 min-w-0 max-w-full">
            <span
              className="max-w-36 min-w-0 truncate whitespace-nowrap"
              title={user?.name}
            >
              Hi, {user?.name}
            </span>

            <div className="w-7 h-7 min-w-7 shrink-0 flex items-center justify-center font-semibold bg-custom-green rounded-full">
              {user?.name?.slice(0, 1).toUpperCase()}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex gap-3 items-start flex-col lg:flex-row lg:items-center">
          <Link
            href="/log-in"
            onClick={closeMenu}
            className="font-medium hover:underline"
          >
            {t("login")}
          </Link>

          <Link
            href="/sign-up"
            onClick={closeMenu}
            className="font-medium hover:underline"
          >
            {t("signup")}
          </Link>

          <div className="flex items-center gap-2">
            {t("guest")}

            <Image
              width={32}
              height={32}
              src={Avatar}
              alt="avatar"
              className="object-cover shrink-0"
              unoptimized
            />
          </div>
        </div>
      )}
    </>
  );
};

export default NavLink;
