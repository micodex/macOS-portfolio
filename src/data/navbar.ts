import { getAssetUrl } from "@/lib/utils";
import {
  Bluetooth,
  BluetoothOff,
  LucideIcon,
  Search,
  SquareMenu,
  Wifi,
  WifiOff,
} from "lucide-react";

// status menus
export type NavAction =
  | { type: "open-app"; appId: string; payload?: string }
  | { type: "download"; url: string }
  | { type: "external"; url: string }
  | { type: "system"; command: "reset-desktop" | "lock-screen" };

export interface TopBarMenu {
  id: string;
  label: string;
  items?: MenuCommand[];
  action?: NavAction;
}

export interface MenuCommand {
  id: string;
  label: string;
  separatorAfter?: boolean;
  shortcut?: string;
  action?: NavAction;
  disabled?: boolean;
}

export const topBarMenus: TopBarMenu[] = [
  {
    id: "projects",
    label: "Projects",
    items: [
      {
        id: "all-projects",
        label: "All Projects",
        shortcut: "⌘P",
        action: { type: "open-app", appId: "finder", payload: "projects" },
      },
      {
        id: "recent-projects",
        label: "Recent Projects",
        shortcut: "⇧⌘P",
        separatorAfter: true,
        action: { type: "open-app", appId: "safari", payload: "recent" },
      },
      {
        id: "skills-stack",
        label: "Skills & Stack",
        shortcut: "⌘K",
        action: { type: "open-app", appId: "finder", payload: "skills" },
      },
    ],
  },
  {
    id: "resume",
    label: "Resume",
    items: [
      {
        id: "preview-resume",
        label: "Preview Resume",
        shortcut: "⌘R",
        action: { type: "open-app", appId: "resume" },
        disabled: true,
      },
      {
        id: "download-pdf",
        label: "Download PDF",
        shortcut: "⇧⌘R",
        action: {
          type: "download",
          url: getAssetUrl("/milad-gharibi-resume.pdf"),
        },
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    items: [
      {
        id: "send-message",
        label: "Send Message",
        shortcut: "⌘M",
        action: { type: "open-app", appId: "mail" },
      },
      {
        id: "social-links",
        label: "Social Links",
        action: { type: "open-app", appId: "mail", payload: "socials" },
      },
    ],
  },
  {
    id: "help",
    label: "Help",
    items: [
      {
        id: "keyboard-shortcuts",
        label: "Keyboard Shortcuts",
        shortcut: "⌘/",
        separatorAfter: true,
        action: { type: "open-app", appId: "terminal", payload: "help" },
      },
      {
        id: "about-build",
        label: "About This Build",
        action: { type: "open-app", appId: "about" },
        disabled: true,
      },
    ],
  },
];

export const appleMenuItems: MenuCommand[] = [
  {
    id: "about-portfolio",
    label: "About This Portfolio",
    shortcut: "⌘I",
    separatorAfter: true,
    action: { type: "open-app", appId: "settings" },
  },
  {
    id: "system-settings",
    label: "System Preferences",
    shortcut: "⌘,",
    separatorAfter: true,
    action: { type: "open-app", appId: "settings" },
  },
  {
    id: "reset-desktop",
    label: "Reset Desktop",
    shortcut: "⌥⌘R",
    action: { type: "system", command: "reset-desktop" },
  },
  {
    id: "lock-screen",
    label: "Lock Screen",
    shortcut: "⌃⌘Q",
    action: { type: "system", command: "lock-screen" },
  },
];

// status icons
export type StatusIconId = "search" | "wifi" | "bluetooth" | "control-center";

export type StatusAction =
  | "open-search"
  | "toggle-wifi"
  | "toggle-bluetooth"
  | "toggle-cc";

interface StatusButton {
  id: string;
  icon: LucideIcon;
  iconOff?: LucideIcon;
  ariaLabel: string;
  action?: StatusAction;
}

export const statusIcons: StatusButton[] = [
  { id: "search", icon: Search, ariaLabel: "Search", action: "open-search" },
  {
    id: "wifi",
    icon: Wifi,
    iconOff: WifiOff,
    ariaLabel: "Wifi toggle",
    action: "toggle-wifi",
  },
  {
    id: "bluetooth",
    icon: Bluetooth,
    iconOff: BluetoothOff,
    ariaLabel: "Bluetooth toggle",
    action: "toggle-bluetooth",
  },
  {
    id: "control-center",
    icon: SquareMenu,
    ariaLabel: "control center toggle",
    action: "toggle-cc",
  },
];
