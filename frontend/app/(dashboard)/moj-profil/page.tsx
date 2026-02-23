"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type UserProfile = {
  id: number;
  email: string;
  role: string;
  profileCompleted: boolean;
  firstName?: string;
  lastName?: string;
  oib?: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
  applicantStatus?: string | null;
  scientificTitle?: string;
  department?: string;
  chair?: string;
  studyProgram?: string;
  academicYear?: string;
  enrollmentYear?: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    fetch("http://localhost:8080/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, []);

  const handleChange = (field: string, value: string) => {
    setUser((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");
    console.log("TOKEN:", token);

    if (!user) return;

    if (!user.firstName || !user.lastName || !user.oib) {
      alert("Ime, prezime i OIB su obavezni.");
      return;
    }

    setSaving(true);

    const res = await fetch("http://localhost:8080/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({...user, profileCompleted: true}),
    });

    if (res.ok) {
      router.push("/dashboard");
    } else {
      alert("Greška pri spremanju.");
    }

    setSaving(false);
  };

  if (loading) return <div className="p-10">Učitavanje...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">

        <div>
          <h1 className="text-2xl font-semibold">Moj profil</h1>
          <p className="text-gray-500 text-sm">
            Popunite podatke za nastavak rada.
          </p>
        </div>

        {/* BASIC INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            placeholder="Ime"
            className="border p-3 rounded-lg"
            value={user.firstName || ""}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />

          <input
            placeholder="Prezime"
            className="border p-3 rounded-lg"
            value={user.lastName || ""}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
        </div>

        <input
          placeholder="OIB"
          className="border p-3 rounded-lg w-full"
          value={user.oib || ""}
          onChange={(e) => handleChange("oib", e.target.value)}
        />

        <input
          type="date"
          className="border p-3 rounded-lg w-full"
          value={user.dateOfBirth || ""}
          onChange={(e) => handleChange("dateOfBirth", e.target.value)}
        />

        <input
          placeholder="Mjesto rođenja"
          className="border p-3 rounded-lg w-full"
          value={user.placeOfBirth || ""}
          onChange={(e) => handleChange("placeOfBirth", e.target.value)}
        />

        {/* EMAIL READONLY */}
        <input
          value={user.email}
          disabled
          className="border p-3 rounded-lg w-full bg-gray-100"
        />

        {/* STATUS */}
        <select
          className="border p-3 rounded-lg w-full"
          value={user.applicantStatus || ""}
          onChange={(e) => handleChange("applicantStatus", e.target.value)}
        >
          <option value="">Odaberite status</option>
          <option value="student">Student</option>
          <option value="nastavnik">Nastavnik</option>
          <option value="suradnik">Suradnik</option>
        </select>

        {/* STUDENT FIELDS */}
        {user.applicantStatus === "student" && (
          <div className="space-y-4">
            <input
              placeholder="Naziv studija"
              className="border p-3 rounded-lg w-full"
              value={user.studyProgram || ""}
              onChange={(e) =>
                handleChange("studyProgram", e.target.value)
              }
            />

            <input
              placeholder="Nastavna godina"
              className="border p-3 rounded-lg w-full"
              value={user.academicYear || ""}
              onChange={(e) =>
                handleChange("academicYear", e.target.value)
              }
            />

            <input
              placeholder="Godina upisa"
              className="border p-3 rounded-lg w-full"
              value={user.enrollmentYear || ""}
              onChange={(e) =>
                handleChange("enrollmentYear", e.target.value)
              }
            />
          </div>
        )}

        {/* NASTAVNIK / SURADNIK */}
        {(user.applicantStatus === "nastavnik" ||
          user.applicantStatus === "suradnik") && (
          <div className="space-y-4">
            <select
              className="border p-3 rounded-lg w-full"
              value={user.scientificTitle || ""}
              onChange={(e) =>
                handleChange("scientificTitle", e.target.value)
              }
            >
              <option value="">Znanstveno zvanje</option>
              <option value="dr.sc">dr.sc</option>
              <option value="ostalo">ostalo</option>
            </select>

            <input
              placeholder="Zavod"
              className="border p-3 rounded-lg w-full"
              value={user.department || ""}
              onChange={(e) =>
                handleChange("department", e.target.value)
              }
            />

            <input
              placeholder="Katedra"
              className="border p-3 rounded-lg w-full"
              value={user.chair || ""}
              onChange={(e) =>
                handleChange("chair", e.target.value)
              }
            />
          </div>
        )}

        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          {saving ? "Spremanje..." : "Spremi"}
        </button>
      </div>
    </div>
  );
}
