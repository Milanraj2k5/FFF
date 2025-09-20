// src/pages/Upload.jsx
import { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] ?? null);
    setStatus("");
  };

  async function handleUpload(e) {
    e.preventDefault();

    if (!file) {
      setStatus("⚠️ Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setStatus("Uploading to backend...");

      // ✅ Updated: point to backend at port 5000
      const res = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const txt = await res.text();
        setStatus("❌ Error: " + res.status + " " + txt);
        setUploading(false);
        return;
      }

      const data = await res.json();

      // ✅ Store result in sessionStorage for Results.jsx
      sessionStorage.setItem("lastAnalysis", JSON.stringify(data));

      setStatus("✅ Analysis complete. Redirecting to results...");
      setTimeout(() => {
        window.location.href = "/results/last";
      }, 1000);
    } catch (err) {
      console.error(err);
      setStatus("❌ Network error. Could not reach backend.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          📤 Upload Media
        </h1>

        <form onSubmit={handleUpload} className="space-y-4">
          <input
            type="file"
            accept="image/*,video/*,audio/*"
            onChange={handleFileChange}
            className="w-full rounded-lg border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <button
            type="submit"
            disabled={uploading}
            className={`w-full rounded-lg py-2 font-semibold text-white ${
              uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploading ? "Uploading..." : "Upload & Analyze"}
          </button>
        </form>

        {file && (
          <div className="mt-4 text-sm text-gray-700">
            Selected: <strong>{file.name}</strong> •{" "}
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </div>
        )}

        {status && (
          <p className="mt-4 text-center text-sm text-gray-700">{status}</p>
        )}

        <div className="mt-6 text-center">
          <a href="/home" className="text-blue-600 hover:underline">
            ⬅ Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
