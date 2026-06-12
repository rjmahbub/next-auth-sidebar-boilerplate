"use client";

import { useEffect, useState } from "react";

interface Institute {
  id: string;
  name: string;
  address: string;
  logo?: string;
}

export default function InstitutesList() {
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInstitutes() {
      try {
        const response = await fetch("/api/institutes");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Something went wrong");
        }

        setInstitutes(result.data);
      } catch (err: any) {
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    }

    fetchInstitutes();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading institutes...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">All Institutes</h2>
      
      {institutes.length === 0 ? (
        <p>No institutes found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {institutes.map((institute) => (
            <div key={institute.id} className="border p-4 rounded-lg shadow-sm bg-white">
              <h3 className="text-lg font-semibold">{institute.name}</h3>
              <p className="text-gray-600 text-sm mt-1">{institute.address}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}