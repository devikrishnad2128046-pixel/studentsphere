import { Link } from "react-router-dom";

import {
  ArrowRight,
  GraduationCap,
  UserRound,
  UserRoundCheck,
  UserPlus,
  CalendarDays,
  Sparkles,
  TrendingUp,
  Users,
  ArrowUpRight
} from "lucide-react";

import { useStudentsContext } from "../context/StudentsContext";

import StatCard from "../components/StatCard";
import StudentTable from "../components/StudentTable";
import WeatherCard from "../components/WeatherCard";

import { PageTitle } from "../components/UI";

export default function Dashboard() {
  const { students } = useStudentsContext();

  const females = students.filter(
    (s) => s.gender === "Female"
  ).length;

  const males = students.filter(
    (s) => s.gender === "Male"
  ).length;

  const recent = [...students].slice(0, 5);

  const femalePercentage = students.length
    ? Math.round((females / students.length) * 100)
    : 0;

  const malePercentage = students.length
    ? Math.round((males / students.length) * 100)
    : 0;

  return (
    <div className="space-y-7 page-enter">

      {/* Welcome Banner */}

      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#21164b] via-[#4935a3] to-[#7655dc] p-6 text-white shadow-xl shadow-violet-200/60 sm:p-9">

        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

        <div className="absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-indigo-300/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">

          <div className="max-w-xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100 backdrop-blur-md">
              <Sparkles size={14} />
              Welcome to StudentSphere
            </div>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Manage your campus.
              <br />
              <span className="text-violet-200">
                Make progress visible.
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-violet-100/80">
              Everything you need to manage student records,
              organize information and keep your campus connected.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                to="/students/new"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-violet-50"
              >
                <UserPlus size={17} />
                Add New Student
              </Link>

              <Link
                to="/students"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                View Students
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

          <div className="hidden h-40 w-40 shrink-0 items-center justify-center rounded-[35px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md md:flex">

            <GraduationCap
              size={100}
              strokeWidth={1.2}
              className="text-white"
            />

          </div>

        </div>

      </section>

      {/* Page Heading */}

      <PageTitle
        eyebrow="Campus overview"
        title="Dashboard Overview"
        description="Monitor your student community from one place."
        action={
          <Link
            to="/students/new"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <UserPlus size={17} />
            Add Student
          </Link>
        }
      />

      {/* Statistics */}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          label="Total Students"
          value={students.length}
          note="Total registered students"
          icon={GraduationCap}
          tone="violet"
        />

        <StatCard
          label="Female Students"
          value={females}
          note={`${femalePercentage}% of total students`}
          icon={UserRoundCheck}
          tone="violet"
        />

        <StatCard
          label="Male Students"
          value={males}
          note={`${malePercentage}% of total students`}
          icon={UserRound}
          tone="blue"
        />

        <StatCard
          label="Recently Added"
          value={Math.min(5, students.length)}
          note="Latest student profiles"
          icon={UserPlus}
          tone="orange"
        />

      </div>

      {/* Main Content */}

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">

        {/* Recent Students */}

        <section className="overflow-hidden rounded-[25px] border border-violet-100/80 bg-white shadow-sm transition hover:shadow-lg hover:shadow-violet-100/50">

          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6">

            <div className="flex items-center gap-3">

              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-violet-700">
                <Users size={21} />
              </div>

              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-violet-500">
                  People directory
                </p>

                <h2 className="mt-1 text-lg font-extrabold text-slate-800">
                  Recent Students
                </h2>
              </div>

            </div>

            <Link
              to="/students"
              className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 transition hover:gap-2"
            >
              View All Students
              <ArrowRight size={15} />
            </Link>

          </div>

          {recent.length > 0 ? (

            <StudentTable
              students={recent}
              compact
              onDelete={() => {}}
            />

          ) : (

            <div className="flex flex-col items-center justify-center px-5 py-14 text-center">

              <div className="mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-violet-50 text-violet-500">
                <GraduationCap size={32} />
              </div>

              <h3 className="text-base font-bold text-slate-800">
                No students yet
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                Start building your student directory by adding your first student.
              </p>

              <Link
                to="/students/new"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-violet-700"
              >
                <UserPlus size={16} />
                Add First Student
              </Link>

            </div>

          )}

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-violet-50/40 px-5 py-4 text-xs text-slate-500 sm:px-6">

            <CalendarDays size={15} className="text-violet-500" />

            Student records are saved automatically in this browser.

          </div>

        </section>

        {/* Right Side */}

        <div className="space-y-6">

          <WeatherCard />

          {/* Gender Overview */}

          <section className="rounded-[25px] border border-violet-100 bg-white p-5 shadow-sm transition hover:shadow-lg hover:shadow-violet-100/50">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-violet-500">
                  Student analytics
                </p>

                <h2 className="mt-1 text-lg font-extrabold text-slate-800">
                  Gender Overview
                </h2>
              </div>

              <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-600">
                <TrendingUp size={20} />
              </div>

            </div>

            <div className="mb-5 flex h-3 overflow-hidden rounded-full bg-slate-100">

              <div
                className="rounded-full bg-gradient-to-r from-violet-500 to-purple-400 transition-all duration-700"
                style={{ width: `${femalePercentage}%` }}
              />

              <div
                className="rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 transition-all duration-700"
                style={{ width: `${malePercentage}%` }}
              />

            </div>

            <div className="space-y-4">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <span className="h-3 w-3 rounded-full bg-violet-500" />

                  <span className="text-sm font-semibold text-slate-600">
                    Female
                  </span>

                </div>

                <div className="text-right">
                  <span className="text-sm font-extrabold text-slate-800">
                    {females}
                  </span>

                  <span className="ml-2 text-xs text-slate-400">
                    {femalePercentage}%
                  </span>
                </div>

              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <span className="h-3 w-3 rounded-full bg-blue-500" />

                  <span className="text-sm font-semibold text-slate-600">
                    Male
                  </span>

                </div>

                <div className="text-right">
                  <span className="text-sm font-extrabold text-slate-800">
                    {males}
                  </span>

                  <span className="ml-2 text-xs text-slate-400">
                    {malePercentage}%
                  </span>
                </div>

              </div>

            </div>

            <div className="mt-5 rounded-2xl bg-violet-50 p-3">

              <p className="text-xs font-semibold text-violet-700">
                Total registered students: {students.length}
              </p>

            </div>

          </section>

          {/* Reminder Card */}

          <section className="relative overflow-hidden rounded-[25px] bg-gradient-to-br from-[#fff5e9] to-[#fff0f5] p-5">

            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-orange-200/30 blur-2xl" />

            <div className="relative">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-orange-500 shadow-sm">
                <Sparkles size={21} />
              </div>

              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-orange-600">
                A Little Reminder
              </p>

              <h3 className="mt-2 text-lg font-extrabold leading-7 text-slate-800">
                Every student deserves to be noticed.
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Keep student details organized and make their information easy to access.
              </p>

              <Link
                to="/students/new"
                className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-orange-700 transition hover:gap-3"
              >
                Create Student Profile
                <ArrowUpRight size={16} />
              </Link>

            </div>

          </section>

        </div>

      </div>

      {/* Bottom Information */}

      <div className="flex flex-col justify-between gap-2 rounded-2xl border border-violet-100 bg-white/80 px-5 py-4 sm:flex-row sm:items-center">

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          StudentSphere is ready to manage your campus.
        </div>

        <p className="text-xs font-medium text-slate-400">
          Smart Student Management Dashboard · 2026
        </p>

      </div>

    </div>
  );
}