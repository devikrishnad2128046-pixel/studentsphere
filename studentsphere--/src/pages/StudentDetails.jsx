import {
  Link,
  useParams,
  Navigate
} from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Mail,
  MapPin,
  Pencil,
  Phone,
  GraduationCap
} from "lucide-react";

import { useStudentsContext } from "../context/StudentsContext";

import {
  Avatar,
  PageTitle
} from "../components/UI";

export default function StudentDetails() {

  const { id } = useParams();

  const { students } = useStudentsContext();

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {

    return <Navigate to="/students" replace />;

  }

  const details = [

    {
      icon: Mail,
      label: "Email address",
      value: student.email
    },

    {
      icon: Phone,
      label: "Phone number",
      value: student.phone
    },

    {
      icon: GraduationCap,
      label: "Course",
      value: student.course
    },

    {
      icon: CalendarDays,
      label: "Joining date",
      value: student.joined || "Not provided"
    },

    {
      icon: MapPin,
      label: "Address",
      value: [
        student.address,
        student.city,
        student.state
      ].filter(Boolean).join(", ") || "Not provided"
    }

  ];

  return (

    <div className="page-enter">

      <PageTitle
        eyebrow="Student record"
        title="Student profile"
        description="View the details saved for this student."
        action={
          <Link
            to="/students"
            className="btn-light"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        }
      />

      <div className="card mx-auto max-w-4xl overflow-hidden">

        <div className="relative bg-gradient-to-r from-[#123943] to-[#267d79] px-6 py-8 text-white sm:px-9">

          <div className="relative flex flex-col items-center gap-5 sm:flex-row">

            <Avatar
              student={student}
              size="lg"
            />

            <div className="text-center sm:text-left">

              <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-100">
                Student profile
              </p>

              <h2 className="mt-1 text-2xl font-extrabold">

                {student.firstName} {student.lastName}

              </h2>

              <p className="mt-1 text-sm text-teal-100">

                Student ID #{String(student.id).slice(-5)}

              </p>

            </div>

            <Link
              to={`/students/${student.id}/edit`}
              className="relative mt-1 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-teal-800 sm:ml-auto sm:mt-0"
            >

              <Pencil size={14} />

              Edit profile

            </Link>

          </div>

        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-9">

          <div>

            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-slate-400">
              Personal details
            </p>

            <div className="mt-4 space-y-4">

              <div>

                <p className="text-xs text-slate-400">
                  Age
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {student.age} years
                </p>

              </div>

              <div>

                <p className="text-xs text-slate-400">
                  Gender
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {student.gender}
                </p>

              </div>

            </div>

          </div>

          <div>

            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-slate-400">
              Contact & academic details
            </p>

            <div className="mt-4 space-y-4">

              {details.map(({
                icon: Icon,
                label,
                value
              }) => (

                <div
                  key={label}
                  className="flex gap-3"
                >

                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">

                    <Icon size={16} />

                  </div>

                  <div className="min-w-0">

                    <p className="text-[11px] font-semibold text-slate-400">
                      {label}
                    </p>

                    <p className="break-words text-sm font-bold text-slate-700">
                      {value}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}