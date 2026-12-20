import type { NavAction, MenuCommand } from "@/data/navbar";
import { Fragment } from "react";

export default function NavDropdownMenu({
  menu,
  handleAction,
}: {
  menu: MenuCommand[];
  handleAction: (action?: NavAction) => void;
}) {
  return (
    <div className="absolute invisible opacity-0 left-0 top-full z-50 pt-1.5 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100">
      <ul
        role="menu"
        className="min-w-max rounded-md shadow-md border border-foreground/20 bg-background/70 text-foreground p-1.5"
      >
        {menu.map(
          ({ id, label, shortcut, separatorAfter, action, disabled }) => (
            <Fragment key={id}>
              <li role="none">
                <button
                  type="button"
                  role="menuitem"
                  disabled={disabled}
                  onClick={(e) => {
                    handleAction(action);
                    e.currentTarget.blur(); // remove the focus for the element
                  }}
                  className="w-full flex justify-between gap-6 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-foreground/6 focus-visible:bg-foreground/10 focus-visible:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {label}
                  {/* shortcut */}
                  <span className="opacity-70 text-xs">{shortcut}</span>
                </button>
              </li>

              {separatorAfter && (
                <li role="separator" className="my-1 h-px bg-foreground/15" />
              )}
            </Fragment>
          ),
        )}
      </ul>
    </div>
  );
}
