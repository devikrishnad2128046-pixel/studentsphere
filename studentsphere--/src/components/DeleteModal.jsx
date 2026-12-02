export default function DeleteModal({ student, onCancel, onConfirm }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

        <h2 className="text-xl font-bold text-slate-800">
          Delete Student?
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          Are you sure you want to delete{" "}
          <span className="font-bold text-slate-800">
            {student.firstName} {student.lastName}
          </span>
          ?
        </p>

        <div className="mt-6 flex justify-end gap-3">

          <button
            onClick={onCancel}
            className="rounded-xl border px-4 py-2 text-sm font-semibold text-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
}