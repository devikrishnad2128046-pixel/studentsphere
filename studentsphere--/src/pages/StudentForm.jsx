import { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import {
  ArrowLeft,
  Save,
  UserRound
} from "lucide-react";

import { useStudentsContext } from "../context/StudentsContext";

import { PageTitle } from "../components/UI";

const blank = {

  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
  gender: "",
  address: "",
  city: "",
  state: "Kerala",
  course: "",
  joined: new Date().toISOString().slice(0, 10),
  image: ""

};

export default function StudentForm() {

  const { id } = useParams();

  const editing = Boolean(id);

  const {
    students,
    addStudent,
    updateStudent
  } = useStudentsContext();

  const navigate = useNavigate();

  const [form, setForm] = useState(blank);

  const [error, setError] = useState("");

  useEffect(() => {

    if (editing) {

      const found = students.find(
        (s) => s.id === Number(id)
      );

      if (found) {

        setForm({
          ...blank,
          ...found
        });

      }

    }

  }, [editing, id, students]);

  const update = (e) => {

    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value
    }));

  };

  const submit = (e) => {

    e.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.age ||
      !form.gender ||
      !form.course
    ) {

      setError("Please complete all required fields.");

      return;

    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {

      setError("Enter a valid email address.");

      return;

    }

    if (editing) {

      updateStudent(id, {
        ...form,
        age: Number(form.age)
      });

    } else {

      addStudent({
        ...form,
        age: Number(form.age)
      });

    }

    navigate("/students");

  };

  const field = (
    name,
    label,
    required = false,
    type = "text",
    placeholder = ""
  ) => (

    <div>

      <label
        className="label"
        htmlFor={name}
      >

        {label}

        {required && (
          <span className="text-rose-500"> *</span>
        )}

      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={form[name] ?? ""}
        onChange={update}
        placeholder={placeholder}
        className="field"
      />

    </div>

  );

  return (

    <div className="page-enter">

      <PageTitle
        eyebrow="Student records"
        title={
          editing
            ? "Edit student profile"
            : "Create student profile"
        }
        description={
          editing
            ? "Update the information for this student."
            : "Add a new member to your campus community."
        }
        action={
          <Link
            to="/students"
            className="btn-light"
          >
            <ArrowLeft size={16} />
            Back to students
          </Link>
        }
      />

      <form
        onSubmit={submit}
        className="card mx-auto max-w-4xl overflow-hidden"
      >

        <div className="flex items-center gap-3 border-b border-slate-100 bg-[#fbfdfc] px-6 py-5">

          <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">

            <UserRound size={19} />

          </div>

          <div>

            <h2 className="text-sm font-extrabold text-slate-800">
              Personal information
            </h2>

            <p className="text-xs text-slate-400">
              Fields marked with * are required
            </p>

          </div>

        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2">

          {field(
            "firstName",
            "First name",
            true,
            "text",
            "Enter first name"
          )}

          {field(
            "lastName",
            "Last name",
            true,
            "text",
            "Enter last name"
          )}

          {field(
            "email",
            "Email address",
            true,
            "email",
            "name@example.com"
          )}

          {field(
            "phone",
            "Phone number",
            true,
            "tel",
            "+91 98765 43210"
          )}

          {field(
            "age",
            "Age",
            true,
            "number",
            "Enter age"
          )}

          <div>

            <label
              className="label"
              htmlFor="gender"
            >
              Gender <span className="text-rose-500">*</span>
            </label>

            <select
              id="gender"
              name="gender"
              value={form.gender}
              onChange={update}
              className="field"
            >

              <option value="">Select gender</option>

              <option>Female</option>

              <option>Male</option>

              <option>Other</option>

            </select>

          </div>

          <div>

            <label
              className="label"
              htmlFor="course"
            >
              Course <span className="text-rose-500">*</span>
            </label>

            <select
              id="course"
              name="course"
              value={form.course}
              onChange={update}
              className="field"
            >

              <option value="">Select course</option>

              {[
                "Computer Science",
                "Information Technology",
                "Business Administration",
                "Data Science",
                "Commerce",
                "Mathematics",
                "English"
              ].map((x) => (

                <option key={x}>
                  {x}
                </option>

              ))}

            </select>

          </div>

          {field(
            "joined",
            "Joining date",
            false,
            "date"
          )}

          {field(
            "address",
            "Address",
            false,
            "text",
            "Street address"
          )}

          {field(
            "city",
            "City",
            false,
            "text",
            "Enter city"
          )}

          {field(
            "state",
            "State",
            false,
            "text",
            "Enter state"
          )}

          <div className="sm:col-span-2">

            {field(
              "image",
              "Profile image URL (optional)",
              false,
              "url",
              "https://example.com/photo.jpg"
            )}

          </div>

          {error && (

            <p className="sm:col-span-2 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
              {error}
            </p>

          )}

        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 bg-[#fbfdfc] px-6 py-4">

          <Link
            to="/students"
            className="btn-light"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="btn-primary"
          >

            <Save size={16} />

            {editing
              ? "Save changes"
              : "Add student"}

          </button>

        </div>

      </form>

    </div>

  );

}