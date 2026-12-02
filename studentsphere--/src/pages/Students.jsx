import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Plus,
  Users,
  UserRound,
  Search,
  Sparkles,
  GraduationCap
} from "lucide-react";

import { useStudentsContext } from "../context/StudentsContext";

import {
  PageTitle,
  EmptyState
} from "../components/UI";

import StudentTable from "../components/StudentTable";
import SearchFilter from "../components/SearchFilter";
import Pagination from "../components/Pagination";
import DeleteModal from "../components/DeleteModal";

export default function Students() {
  const { students, deleteStudent } = useStudentsContext();

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [course, setCourse] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const perPage = 6;

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const text =
        `${s.firstName} ${s.lastName} ${s.email} ${s.phone}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (gender === "All" || s.gender === gender) &&
        (course === "All" || s.course === course)
      );
    });
  }, [students, search, gender, course]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));

  const visible = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const changeSearch = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="space-y-7 page-enter">

      {/* Welcome Banner */}

      <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#21164b] via-[#4935a3] to-[#7655dc] p-6 text-white shadow-xl shadow-violet-200/50 sm:p-8">

        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold">
              <Sparkles size={14} />
              STUDENT MANAGEMENT
            </div>

            <h1 className="text-3xl font-extrabold">
              Student Directory
            </h1>

            <p className="mt-2 max-w-md text-sm leading-6 text-violet-100/80">
              Manage student profiles, organize records and keep all your campus information together.
            </p>
          </div>

          <Link
            to="/students/new"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-violet-700 shadow-lg transition hover:-translate-y-1 hover:bg-violet-50"
          >
            <Plus size={18} />
            Add New Student
          </Link>

        </div>
      </section>

      {/* Page Title */}

      <PageTitle
        eyebrow="All records"
        title="Manage Students"
        description="Search, filter and manage your student community."
      />

      {/* Summary Cards */}

      <div className="grid gap-4 sm:grid-cols-3">

        <div className="flex items-center gap-4 rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700">
            <GraduationCap size={24} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400">
              Total Students
            </p>
            <p className="mt-1 text-2xl font-black text-slate-800">
              {students.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-100 text-blue-700">
            <Users size={23} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400">
              Matching Results
            </p>
            <p className="mt-1 text-2xl font-black text-slate-800">
              {filtered.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
            <UserRound size={23} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400">
              Current Page
            </p>
            <p className="mt-1 text-2xl font-black text-slate-800">
              {filtered.length ? page : 0} / {filtered.length ? pages : 0}
            </p>
          </div>
        </div>

      </div>

      {/* Student Table */}

      <section className="overflow-hidden rounded-[25px] border border-violet-100 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6">

          <div className="flex items-center gap-3">

            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-violet-700">
              <Users size={21} />
            </div>

            <div>
              <h2 className="text-base font-extrabold text-slate-800">
                All Students
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Your complete student directory
              </p>
            </div>

          </div>

          <div className="rounded-full bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700">
            {filtered.length} Records Found
          </div>

        </div>

        {/* Search and Filters */}

        <div className="border-b border-slate-100 bg-slate-50/50">
          <SearchFilter
            search={search}
            setSearch={changeSearch(setSearch)}
            gender={gender}
            setGender={changeSearch(setGender)}
            course={course}
            setCourse={changeSearch(setCourse)}
          />
        </div>

        {/* Table */}

        {visible.length ? (
          <StudentTable
            students={visible}
            onDelete={setSelected}
          />
        ) : (
          <EmptyState
            title="No matching students"
            description="Try a different search or filter to find students."
          />
        )}

        {/* Pagination */}

        <div className="border-t border-slate-100 bg-slate-50/40">
          <Pagination
            page={page}
            totalPages={pages}
            setPage={setPage}
            total={filtered.length}
          />
        </div>

      </section>

      {/* Delete Confirmation */}

      <DeleteModal
        student={selected}
        onCancel={() => setSelected(null)}
        onConfirm={() => {
          if (selected) {
            deleteStudent(selected.id);
            setSelected(null);
          }
        }}
      />

    </div>
  );
}