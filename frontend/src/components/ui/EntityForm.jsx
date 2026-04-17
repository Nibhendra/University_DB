import { useMemo } from "react";

function EntityForm({ fields, formData, setFormData, onSubmit, editMode, onCancel }) {
  const buttonLabel = useMemo(() => (editMode ? "Update Record" : "Add Record"), [editMode]);

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-campus-700 bg-campus-800/80 p-5 shadow-glow">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="flex flex-col gap-2 text-sm text-slate-200">
            <span>{field.label}</span>
            <input
              type={field.type || "text"}
              value={formData[field.name] ?? ""}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  [field.name]: field.type === "number" ? Number(event.target.value) : event.target.value
                }))
              }
              required={field.required !== false}
              className="rounded-xl border border-campus-700 bg-campus-900/70 px-3 py-2 text-slate-100 outline-none ring-accent-500 focus:ring"
              placeholder={field.placeholder || `Enter ${field.label}`}
            />
          </label>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-accent-500 px-5 py-2 font-semibold text-campus-900 hover:bg-accent-600"
        >
          {buttonLabel}
        </button>
        {editMode && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-campus-500 px-5 py-2 font-semibold text-slate-200 hover:bg-campus-700"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EntityForm;
