import {
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone
} from "lucide-react";

import { Link } from "react-router-dom";
import { Avatar } from "./UI";

export default function StudentTable({
  students,
  onDelete,
  compact = false
}) {
  return (
    <div className="overflow-x-auto">

      <table className="w-full min-w-[850px] text-left">

        <thead>
          <tr className="border-b border-violet-100 bg-violet-50/60 text-[10px] font-extrabold uppercase tracking-[.15em] text-violet-500">

            <th className="px-5 py-5">Student Profile</th>
            <th className="px-4 py-5">Contact Details</th>
            <th className="px-4 py-5">Course</th>
            <th className="px-4 py-5">Age</th>
            <th className="px-4 py-5">Gender</th>
            <th className="px-5 py-5 text-right">Actions</th>

          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">

          {students.map((student) => (

            <tr
              key={student.id}
              className="group transition-all duration-200 hover:bg-violet-50/50"
            >

              {/* Student Profile */}

              <td className="px-5 py-4">

                <div className="flex items-center gap-3">

                  <div className="relative">
                    <Avatar
                      name={`${student.firstName} ${student.lastName}`}
                      image={student.image}
                      size="md"
                    />

                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-slate-800 transition group-hover:text-violet-700">
                      {student.firstName} {student.lastName}
                    </p>

                    <p className="mt-1 text-[10px] font-semibold text-slate-400">
                      ID #{String(student.id).slice(-5)}
                    </p>
                  </div>

                </div>

              </td>

              {/* Contact Details */}

              <td className="px-4 py-4">

                <div className="space-y-1.5">

                  <p className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <Mail size={13} className="shrink-0 text-violet-400" />
                    {student.email}
                  </p>

                  <p className="flex items-center gap-2 text-xs text-slate-400">
                    <Phone size={13} className="shrink-0 text-violet-400" />
                    {student.phone}
                  </p>

                </div>

              </td>

              {/* Course */}

              <td className="px-4 py-4">

                <span className="inline-flex rounded-xl border border-violet-100 bg-violet-50 px-3 py-1.5 text-[11px] font-bold text-violet-700">
                  {student.course || "General"}
                </span>

              </td>

              {/* Age */}

              <td className="px-4 py-4">
                <span className="text-sm font-bold text-slate-600">
                  {student.age || "-"}
                </span>
              </td>

              {/* Gender */}

              <td className="px-4 py-4">

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${
                    student.gender === "Female"
                      ? "bg-pink-50 text-pink-600"
                      : student.gender === "Male"
                      ? "bg-blue-50 text-blue-600"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      student.gender === "Female"
                        ? "bg-pink-500"
                        : student.gender === "Male"
                        ? "bg-blue-500"
                        : "bg-slate-400"
                    }`}
                  />

                  {student.gender || "Not specified"}
                </span>

              </td>

              {/* Actions */}

              <td className="px-5 py-4">

                <div className="flex justify-end gap-1.5">

                  <Link
                    title="View Student"
                    to={`/students/${student.id}`}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-slate-100 bg-white text-slate-500 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:bg-violet-600 hover:text-white hover:shadow-lg hover:shadow-violet-200"
                  >
                    <Eye size={16} />
                  </Link>

                  <Link
                    title="Edit Student"
                    to={`/students/${student.id}/edit`}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-slate-100 bg-white text-slate-500 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-200"
                  >
                    <Pencil size={15} />
                  </Link>

                  {!compact && (
                    <button
                      title="Delete Student"
                      onClick={() => onDelete(student)}
                      className="grid h-9 w-9 place-items-center rounded-xl border border-slate-100 bg-white text-slate-500 shadow-sm transition hover:-translate-y-1 hover:border-rose-200 hover:bg-rose-500 hover:text-white hover:shadow-lg hover:shadow-rose-200"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}