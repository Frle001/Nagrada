"use client";

import { Plus, Clock } from "lucide-react";
import { useCompetitionCountdown } from "@/hooks/useCompetitionCountdown";

export default function HeroSection() {
  const { data, countdown } = useCompetitionCountdown();

  // Loading state
  if (!countdown || !data) {
    return (
      <div className="bg-white rounded-2xl shadow border-t-4 border-[#0E5A8A] p-8">
        Učitavanje...
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("hr-HR");
  };

  return (
    <div className="bg-white rounded-2xl shadow border-t-4 border-[#0E5A8A] p-8 flex justify-between">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-[#0E5A8A]">
          Sustav prijave za nagrade i priznanja PTFOS-a
        </h1>

        <p className="text-gray-600">
          Jednostavan proces prijave s automatskim izračunom bodova prema pravilniku
        </p>

        {/* Dynamic period */}
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <Clock size={16} />
          Prijava je moguća od {formatDate(data.startDate)} do{" "}
          {formatDate(data.endDate)}.
        </div>

        <button className="bg-[#8BC34A] text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
          <Plus size={18} />
          Podnesi prijavu
        </button>
      </div>

      {/* Countdown */}
      <div className="flex flex-col items-end gap-2">
        {/* LABEL LOGIC — this is where it belongs */}
        <div className="text-sm text-gray-500">
          {countdown.mode === "upcoming"
            ? "Natječaj počinje za:"
            : "Preostalo do isteka:"}
        </div>

        <div className="flex gap-3">
          {[countdown.days, countdown.hours, countdown.minutes].map((v, i) => (
            <div
              key={i}
              className="bg-[#E7F1F8] border rounded-xl px-4 py-3 text-center"
            >
              <div className="text-2xl font-bold text-[#0E5A8A]">
                {String(v).padStart(2, "0")}
              </div>
              <div className="text-xs text-gray-500">
                {i === 0 ? "dana" : i === 1 ? "sati" : "minuta"}
              </div>
            </div>
          ))}
        </div>

        {countdown.expired && (
          <div className="text-sm text-red-500 font-semibold">
            Natječaj je zatvoren
          </div>
        )}
      </div>
    </div>
  );
}