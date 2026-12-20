import { useEffect, useState } from "react";
import { useOS } from "@/context/OSContext";

import {
  type NavAction,
  appleMenuItems,
  topBarMenus,
  statusIcons,
  StatusAction,
  StatusIconId,
} from "@/data/navbar";
import { FaApple } from "react-icons/fa";

import NavDropdownMenu from "@/components/ui/NavDropdown";

const Navbar = () => {
  const { state, dispatch } = useOS();

  const activeApp = state.apps.find((app) => app.id === state.activeAppId);
  const ccOpen = state.systemStatus.ccOpen; // is control center open?
  const title = activeApp ? activeApp.title : "Desktop";
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // update time every 1 sec
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const iconSize: number = 18;

  function handleMenuAction(action?: NavAction) {
    if (!action) return;

    switch (action.type) {
      case "open-app":
        dispatch({ type: "OPEN", id: action.appId });
        break;

      case "download":
        window.open(action.url, "_blank", "noopener, noreferrer");
        break;
    }
  }

  function handleStatusIconAction(action?: StatusAction) {
    if (!action) return;

    switch (action) {
      case "toggle-cc":
        dispatch({ type: "TOGGLE_CC" });
        break;

      case "toggle-wifi":
        dispatch({ type: "TOGGLE_WIFI" });
        break;

      case "toggle-bluetooth":
        dispatch({ type: "TOGGLE_BLUETOOTH" });
        break;
    }
  }

  const statusMap: Partial<Record<StatusIconId, boolean>> = {
    wifi: state.systemStatus.wifi,
    bluetooth: state.systemStatus.bluetooth,
    "control-center": ccOpen,
  };

  return (
    <nav className="z-100 relative px-4 h-10 text-shadow-xs flex justify-between items-center text-white bg-linear-to-b from-black/5 to-transparent backdrop-blur-md">
      {/* - left-side */}
      <div className="flex items-center gap-2">
        <div className=" flex items-center">
          {/* logo */}
          <div
            className="group relative
          "
          >
            <button
              type="button"
              className="rounded-lg p-1 hover:bg-background/15 focus-visible:outline-none"
            >
              <FaApple size={iconSize} className="" />
            </button>

            <NavDropdownMenu
              menu={appleMenuItems}
              handleAction={handleMenuAction}
            />
          </div>
          {/* active app */}
          <span className="text-sm font-bold px-2 py-1 select-none">
            {title}
          </span>
        </div>

        {/* navigation links */}
        <ul className="flex items-center gap-1">
          {topBarMenus.map(({ id, label, items }) => {
            const hasDropdown = Boolean(items?.length);

            return (
              <li key={id} className="group relative">
                <button
                  type="button"
                  aria-expanded={hasDropdown ? false : undefined}
                  aria-haspopup={hasDropdown ? "menu" : undefined}
                  className="rounded-lg px-2 py-1 text-sm font-medium transition-colors hover:bg-background/15 focus-within:bg-background/15 focus-visible:bg-foreground/15 focus-visible:outline-none"
                >
                  {label}
                </button>

                {/* dropdown menu */}
                {hasDropdown && (
                  <NavDropdownMenu
                    menu={items!}
                    handleAction={handleMenuAction}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* - right-side */}
      <div className="flex items-center gap-4">
        {/* status icons */}
        <ul className="flex gap-2">
          {statusIcons.map(({ id, icon, iconOff, ariaLabel, action }) => {
            const isActive = statusMap[id as StatusIconId] ?? false;
            const Icon = iconOff && !isActive ? iconOff : icon;

            return (
              <li key={id}>
                <button
                  type="button"
                  aria-label={ariaLabel}
                  aria-expanded={id === "control-center" ? ccOpen : undefined}
                  aria-pressed={
                    id === "wifi" || id === "bluetooth" ? isActive : undefined
                  }
                  onClick={() => handleStatusIconAction(action)}
                  className={`rounded-md p-1 transition-colors hover:bg-background/15 focus-visible:outline-none ${
                    id === "control-center" && ccOpen ? "bg-background/15" : ""
                  }`}
                >
                  {<Icon size={iconSize} />}
                </button>
              </li>
            );
          })}
        </ul>
        {/* time and date */}
        <time className="flex gap-2 hover:bg-background/10 px-2 py-1 rounded-lg truncate select-none text-sm">
          <span>{formatDate(time)}</span>
          <span>{formatTime(time)}</span>
        </time>
      </div>
    </nav>
  );
};

export default Navbar;
