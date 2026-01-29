import React, { useState, useCallback } from "react";
import { addLifecycleEvent } from "../api/employee.api";

const AddLifecycleForm = React.memo(({ employeeId, onSuccess }) => {
  const [formData, setFormData] = useState({
    eventType: "",
    description: "",
    effectiveDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = useCallback((e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setLoading(true);

      if (!formData.eventType || !formData.effectiveDate) {
        setError("Event Type and Effective Date are required");
        setLoading(false);
        return;
      }

      try {
        await addLifecycleEvent(employeeId, formData);
        setFormData({
          eventType: "",
          description: "",
          effectiveDate: "",
        });
        if (onSuccess) {
          onSuccess();
        }
      } catch (err) {
        setError(err.message || "Failed to add lifecycle event");
      } finally {
        setLoading(false);
      }
    },
    [employeeId, formData, onSuccess],
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Add Lifecycle Event
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Type <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            placeholder="e.g., Joined, Promoted, On Leave"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Optional description..."
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Effective Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="effectiveDate"
            value={formData.effectiveDate}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Adding..." : "Add Event"}
        </button>
      </form>
    </div>
  );
});

AddLifecycleForm.displayName = "AddLifecycleForm";

export default AddLifecycleForm;
