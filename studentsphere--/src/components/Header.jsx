import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  Sparkles
} from "lucide-react";

import { useLocation } from "react-router-dom";

const titles = {
  "/": "Overview",
  "/students": "Student Directory",
  "/students/new": "Add Student",
  "/weather": "Local Weather",
  "/settings": "Settings"
};

export default function Header({ onMenu }) {
  const location = useLocation();

  const title =
    location.pathname.includes("/edit")
      ? "Edit Student"
      : location.pathname.startsWith("/students/") &&
        location.pathname !== "/students/new"
      ? "Student Profile"
      : titles[location.pathname] || "StudentSphere";

  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-violet-100/70 bg-white/85 px-4 shadow-sm shadow-violet-100/30 backdrop-blur-2xl sm:px-7 lg:px-9">

      {/* Left Section */}

      <div className="flex min-w-0 items-center gap-3">

        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="rounded-xl bg-violet-50 p-2.5 text-violet-700 transition hover:bg-violet-100 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">

          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400 sm:text-[11px]">
            <span>StudentSphere</span>

            <span className="text-slate-300">/</span>

            <span className="truncate text-violet-600">
              {title}
            </span>
          </div>

          <p className="mt-1 hidden text-sm font-semibold text-slate-600 sm:block">
            Good things happen when progress is visible.
          </p>

        </div>

      </div>

      {/* Right Section */}

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        {/* Search */}

        <div className="hidden items-center gap-2 rounded-2xl border border-violet-100 bg-violet-50/60 px-3.5 py-2.5 text-slate-400 transition focus-within:border-violet-300 focus-within:bg-white md:flex">

          <Search size={16} className="text-violet-500" />

          <input
            type="text"
            placeholder="Search workspace..."
            className="w-36 bg-transparent text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400 lg:w-48"
          />

          <kbd className="rounded-lg border border-violet-100 bg-white px-1.5 py-1 text-[9px] font-bold text-violet-500">
            ⌘ K
          </kbd>

        </div>

        {/* Notification */}

        <button
          aria-label="Notifications"
          className="relative rounded-2xl border border-slate-100 bg-white p-2.5 text-slate-500 shadow-sm transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
        </button>

        {/* Admin Profile */}

        <button className="group flex items-center gap-2 rounded-2xl border border-transparent py-1 pl-2 pr-1 transition hover:border-violet-100 hover:bg-violet-50/70 sm:gap-3 sm:pl-3">

          <div className="relative">

            <img
              src="https://i.pravatar.cc/80?img=68"
              alt="Admin"
              className="h-9 w-9 rounded-xl object-cover ring-2 ring-violet-100 sm:h-10 sm:w-10"
            />

            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />

          </div>

          <div className="hidden text-left sm:block">

            <p className="text-xs font-extrabold text-slate-800">
              Admin User
            </p>

            <div className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-violet-500">
              <Sparkles size={10} />
              Administrator
            </div>

          </div>

          <ChevronDown
            size={15}
            className="hidden text-slate-400 transition group-hover:text-violet-600 sm:block"
          />

        </button>

      </div>

    </header>
  );
}