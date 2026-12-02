import { useState } from "react";

import {
  Bell,
  Palette,
  ShieldCheck,
  Download,
  RotateCcw,
  Check
} from "lucide-react";

import { PageTitle } from "../components/UI";

import { useStudentsContext } from "../context/StudentsContext";

export default function Settings() {

  const { students } = useStudentsContext();

  const [saved, setSaved] = useState(false);

  const exportData = () => {

    const blob = new Blob(
      [JSON.stringify(students, null, 2)],
      {
        type: "application/json"
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "studentsphere-students.json";

    a.click();

    URL.revokeObjectURL(url);

  };

  const clearLocal = () => {

    if (
      window.confirm(
        "Reset all student records to the original demo data? This will remove your changes."
      )
    ) {

      localStorage.removeItem(
        "studentsphere-students"
      );

      window.location.reload();

    }

  };

  return (

    <div className="page-enter">

      <PageTitle
        eyebrow="Workspace preferences"
        title="Settings"
        description="Manage your workspace and student data."
      />

      <div className="mx-auto max-w-3xl space-y-5">

        {/* Appearance */}

        <section className="card p-6">

          <div className="flex items-center gap-3">

            <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">

              <Palette size={19} />

            </div>

            <div>

              <h2 className="font-extrabold text-slate-800">
                Appearance
              </h2>

              <p className="text-xs text-slate-400">
                Your workspace look and feel
              </p>

            </div>

          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-4">

            <div>

              <p className="text-sm font-bold text-slate-700">
                StudentSphere theme
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Teal, sea green and warm neutrals
              </p>

            </div>

            <div className="flex gap-1.5">

              <span className="h-6 w-6 rounded-full bg-[#102f39]" />

              <span className="h-6 w-6 rounded-full bg-[#3c9b8a]" />

              <span className="h-6 w-6 rounded-full bg-[#f6b56c]" />

            </div>

          </div>

        </section>

        {/* Notifications */}

        <section className="card p-6">

          <div className="flex items-center gap-3">

            <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700">

              <Bell size={19} />

            </div>

            <div>

              <h2 className="font-extrabold text-slate-800">
                Notifications
              </h2>

              <p className="text-xs text-slate-400">
                Notification preferences
              </p>

            </div>

          </div>

          <div className="mt-5 flex items-center justify-between">

            <div>

              <p className="text-sm font-bold text-slate-700">
                Email notifications
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Demo preference only; no emails are sent.
              </p>

            </div>

            <button
              onClick={() => setSaved(!saved)}
              className={`relative h-6 w-11 rounded-full transition ${
                saved ? "bg-teal-700" : "bg-slate-300"
              }`}
            >

              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  saved ? "left-6" : "left-1"
                }`}
              />

            </button>

          </div>

        </section>

        {/* Data */}

        <section className="card p-6">

          <div className="flex items-center gap-3">

            <div className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-700">

              <ShieldCheck size={19} />

            </div>

            <div>

              <h2 className="font-extrabold text-slate-800">
                Data & privacy
              </h2>

              <p className="text-xs text-slate-400">
                Your records are stored in this browser
              </p>

            </div>

          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">

            <button
              onClick={exportData}
              className="btn-primary"
            >

              <Download size={16} />

              Export {students.length} students

            </button>

            <button
              onClick={clearLocal}
              className="btn-light text-rose-600 hover:bg-rose-50"
            >

              <RotateCcw size={16} />

              Reset demo data

            </button>

          </div>

        </section>

        <p className="flex items-center gap-2 text-xs text-slate-400">

          <Check
            size={14}
            className="text-teal-700"
          />

          Changes to student records are saved automatically in local storage.

        </p>

      </div>

    </div>

  );

}