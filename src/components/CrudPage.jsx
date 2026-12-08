import { useEffect, useState } from "react";
import { readError, readMessage } from "../api/api";
import Feedback from "./Feedback";
import PageTitle from "./PageTitle";
import Loading from "./Loading";

export default function CrudPage({
  title,
  description,
  fields,
  columns,
  getAll,
  create,
  update,
  remove,
  initialForm,
  normalize = form => form,
  rowActions,
  toolbar,
  rowsOverride,
  emptyText = "No records found.",
  reloadToken = 0
}) {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function loadRows(clearMessage = true) {
    setLoading(true);

    try {
      const response = await getAll();
      setRows(Array.isArray(response.data) ? response.data : []);

      if (clearMessage) {
        setMessage("");
        setIsError(false);
      }
    } catch (error) {
      setMessage(readError(error));
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRows();
  }, [reloadToken]);

  function change(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function edit(row) {
    setEditingId(row.id);

    setForm(
      fields.reduce((result, field) => {
        result[field.name] = field.value
          ? field.value(row)
          : row[field.name] ?? "";
        return result;
      }, {})
    );

    setMessage("");
    setIsError(false);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
    setIsError(false);
  }

  async function submit(event) {
    event.preventDefault();

    if (saving) return;

    const invalidField = fields.find(field => {
      const value = String(form[field.name] ?? "").trim();

      if (field.required !== false && !value) {
        return true;
      }

      if (!value) return false;

      if (field.minLength && value.length < field.minLength) {
        return true;
      }

      if (field.maxLength && value.length > field.maxLength) {
        return true;
      }

      if (
        field.pattern &&
        !new RegExp(`^(?:${field.pattern})$`).test(value)
      ) {
        return true;
      }

      return false;
    });

    if (invalidField) {
      setMessage(
        `Please enter a valid ${invalidField.label.toLowerCase()}.`
      );
      setIsError(true);
      return;
    }

    setSaving(true);

    try {
      const cleanedForm = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [
          key,
          typeof value === "string" ? value.trim() : value
        ])
      );

      const data = normalize(cleanedForm);

      const response = editingId
        ? await update(editingId, data)
        : await create(data);

      setMessage(
        readMessage(
          response,
          editingId
            ? "Record updated successfully"
            : "Record saved successfully"
        )
      );

      setIsError(false);
      setEditingId(null);
      setForm(initialForm);

      await loadRows(false);
    } catch (error) {
      setMessage(readError(error));
      setIsError(true);
    } finally {
      setSaving(false);
    }
  }

  async function erase(row) {
    if (!window.confirm(`Delete this ${title.toLowerCase()} record?`)) {
      return;
    }

    try {
      const response = await remove(row.id);

      setMessage(readMessage(response, "Record deleted successfully"));
      setIsError(false);

      await loadRows(false);
    } catch (error) {
      setMessage(readError(error));
      setIsError(true);
    }
  }

  const displayedRows =
    rowsOverride === undefined ? rows : rowsOverride;

  return (
    <section>
      <PageTitle title={title} description={description} />

      <Feedback message={message} error={isError} />

      <div className="panel">
        <h2>{editingId ? "Edit record" : "Add new record"}</h2>

        <form className="form-grid" onSubmit={submit}>
          {fields.map(field => (
            <label key={field.name}>
              <span>{field.label}</span>

              {field.options ? (
                <select
                  name={field.name}
                  value={form[field.name] ?? ""}
                  onChange={change}
                  required={field.required !== false}
                >
                  <option value="">
                    Select {field.label.toLowerCase()}
                  </option>

                  {field.options.map(option => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type || "text"}
                  value={form[field.name] ?? ""}
                  onChange={change}
                  required={field.required !== false}
                  minLength={field.minLength}
                  maxLength={field.maxLength}
                  pattern={field.pattern}
                  title={field.title}
                />
              )}
            </label>
          ))}

          <div className="form-actions">
            <button
              className="button primary"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update"
                  : "Save"}
            </button>

            {editingId && (
              <button
                type="button"
                className="button secondary"
                onClick={cancelEdit}
                disabled={saving}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {toolbar}

      <div className="panel table-panel">
        <h2>{title} list</h2>

        {loading ? (
          <Loading />
        ) : displayedRows.length === 0 ? (
          <p className="empty-state">{emptyText}</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {columns.map(column => (
                    <th key={column.label}>
                      {column.label}
                    </th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {displayedRows.map(row => (
                  <tr key={row.id}>
                    {columns.map(column => (
                      <td key={column.label}>
                        {column.render
                          ? column.render(row)
                          : row[column.key]}
                      </td>
                    ))}

                    <td>
                      <div className="row-actions">
                        {rowActions?.(row)}

                        <button
                          className="button small secondary"
                          onClick={() => edit(row)}
                        >
                          Edit
                        </button>

                        <button
                          className="button small danger"
                          onClick={() => erase(row)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
