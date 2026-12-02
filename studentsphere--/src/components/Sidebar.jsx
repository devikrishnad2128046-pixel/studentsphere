import { NavLink } from "react-router-dom";

import {
  BookOpen,
  CloudSun,
  LayoutDashboard,
  Settings,
  Users,
  GraduationCap,
  PlusCircle,
  X
} from "lucide-react";

const links = [

  {
    to: "/",
    label: "Overview",
    icon: LayoutDashboard,
    end: true
  },

  {
    to: "/students",
    label: "Students",
    icon: Users
  },

  {
    to: "/students/new",
    label: "Add student",
    icon: PlusCircle
  },

  {
    to: "/weather",
    label: "Weather",
    icon: CloudSun
  },

  {
    to: "/settings",
    label: "Settings",
    icon: Settings
  }

];

export default function Sidebar({
  open,
  onClose
}) {

  return (

    <>

      {open && (

        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
        />

      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col bg-[#102f39] px-5 py-6 text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="flex items-center justify-between px-2">

          <div className="flex items-center gap-3">

            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#b9f0df] text-[#123b42]">

              <GraduationCap size={23} />

            </div>

            <div>

              <p className="text-lg font-extrabold tracking-tight">
                student<span className="text-[#8fe1ca]">sphere</span>
              </p>

              <p className="text-[10px] font-bold uppercase tracking-[.22em] text-slate-400">
                Campus workspace
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-300 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        <div className="mt-12 px-3 text-[10px] font-extrabold uppercase tracking-[.22em] text-slate-500">
          Workspace
        </div>

        <nav className="mt-3 space-y-1">

          {links.map(({ to, label, icon: Icon, end }) => (

            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#b9f0df] text-[#123b42] shadow-lg"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >

              <Icon size={18} />

              {label}

            </NavLink>

          ))}

        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[.06] p-4">

          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#f6b56c]/15 text-[#f6b56c]">

            <BookOpen size={18} />

          </div>

          <p className="text-sm font-bold">
            Keep learning
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            A clear view of every student, all in one place.
          </p>

        </div>

        <p className="mt-5 px-2 text-[10px] text-slate-500">
          © 2026 StudentSphere
        </p>

      </aside>

    </>

  );

}