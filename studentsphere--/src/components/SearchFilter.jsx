import {
  Search,
  SlidersHorizontal,
  X
} from "lucide-react";

export default function SearchFilter({
  search,
  setSearch,
  gender,
  setGender,
  course,
  setCourse
}) {

  return (

    <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">

      <div className="relative flex-1">

        <Search
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email or phone..."
          className="field pl-10 pr-9"
        />

        {search && (

          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <X size={15} />
          </button>

        )}

      </div>

      <div className="flex items-center gap-2">

        <SlidersHorizontal
          size={16}
          className="text-slate-400"
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="field sm:w-36"
        >

          <option value="All">All genders</option>

          <option>Female</option>

          <option>Male</option>

          <option>Other</option>

        </select>

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="field sm:w-48"
        >

          <option value="All">All courses</option>

          <option>Computer Science</option>

          <option>Information Technology</option>

          <option>Business Administration</option>

          <option>Data Science</option>

          <option>Commerce</option>

          <option>Mathematics</option>

          <option>English</option>

        </select>

      </div>

    </div>

  );

}