import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "violet"
}) {
  const themes = {
    teal: {
      icon: "bg-teal-100 text-teal-700",
      glow: "bg-teal-400",
      border: "hover:border-teal-200",
      label: "text-teal-600",
      number: "text-teal-950"
    },
    orange: {
      icon: "bg-orange-100 text-orange-600",
      glow: "bg-orange-400",
      border: "hover:border-orange-200",
      label: "text-orange-600",
      number: "text-orange-950"
    },
    violet: {
      icon: "bg-violet-100 text-violet-700",
      glow: "bg-violet-400",
      border: "hover:border-violet-200",
      label: "text-violet-600",
      number: "text-violet-950"
    },
    blue: {
      icon: "bg-blue-100 text-blue-700",
      glow: "bg-blue-400",
      border: "hover:border-blue-200",
      label: "text-blue-600",
      number: "text-blue-950"
    }
  };

  const theme = themes[tone] || themes.violet;

  return (
    <div
      className={`group relative overflow-hidden rounded-[25px] border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${theme.border}`}
    >
      <div
        className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.07] blur-2xl transition-all duration-500 group-hover:scale-150 ${theme.glow}`}
      />

      <div className="relative flex items-start justify-between">

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {label}
          </p>

          <p className={`mt-4 text-4xl font-black tracking-tight ${theme.number}`}>
            {value}
          </p>
        </div>

        <div
          className={`grid h-12 w-12 place-items-center rounded-2xl transition duration-300 group-hover:rotate-6 group-hover:scale-110 ${theme.icon}`}
        >
          {Icon && <Icon size={23} />}
        </div>

      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

        <p className="text-xs font-medium text-slate-500">
          {note}
        </p>

        <span className={`grid h-7 w-7 place-items-center rounded-full ${theme.icon}`}>
          <ArrowUpRight size={15} />
        </span>

      </div>
    </div>
  );
}