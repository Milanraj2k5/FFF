// src/pages/Results.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Results() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadResult() {
      try {
        if (id === "last") {
          // ✅ Get the latest analysis from sessionStorage
          const stored = sessionStorage.getItem("lastAnalysis");
          if (!stored) {
            setError("⚠️ No recent analysis found. Please upload again.");
            setLoading(false);
            return;
          }

          const data = JSON.parse(stored);

          // Convert backend response into UI-friendly values
          const confidence = data.confidence ?? 0;
          const trust_score = data.is_deepfake
            ? Math.round((1 - confidence) * 100)
            : Math.round(confidence * 100);

          setResult({
            trust_score,
            verdict: data.is_deepfake ? "Likely Fake" : "Likely Real",
            details: data,
          });
          setLoading(false);
          return;
        }

        // 🔹 Later: fetch by ID from backend DB
        // For now, if id is not "last"
        setError("⚠️ Direct ID lookup not implemented yet.");
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("⚠️ Could not load results.");
        setLoading(false);
      }
    }
    loadResult();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-600">⏳ Loading analysis...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-red-50">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">🔎 Analysis Results</h1>

        <div className="space-y-4">
          <p className="text-lg">
            <span className="font-semibold">Trust Score:</span>{" "}
            <span
              className={
                result?.trust_score >= 70
                  ? "text-green-600 font-bold"
                  : result?.trust_score >= 40
                  ? "text-yellow-600 font-bold"
                  : "text-red-600 font-bold"
              }
            >
              {result?.trust_score ?? "N/A"}%
            </span>
          </p>
          <p className="text-lg">
            <span className="font-semibold">Verdict:</span>{" "}
            {result?.verdict ?? "Pending"}
          </p>
        </div>

        {/* Raw JSON details */}
        <div className="mt-6">
          <details>
            <summary className="cursor-pointer font-medium text-sm">
              Show raw backend data
            </summary>
            <pre className="mt-2 bg-gray-100 p-2 rounded text-xs overflow-x-auto">
              {JSON.stringify(result.details, null, 2)}
            </pre>
          </details>
        </div>

        <div className="mt-6 text-center">
          <a
            href="/upload"
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Upload Another
          </a>
        </div>
      </div>
    </div>
  );
}
