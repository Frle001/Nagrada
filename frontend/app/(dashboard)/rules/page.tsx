"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

export default function RulesPage() {
  const handleDownload = () => {
    window.open("/pravilnik.pdf", "_blank");
    toast.success("Pravilnik preuzet");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">
            Pravilnik o nagrađivanju
          </h1>
          <p className="text-gray-600">
            Kriteriji i kategorije nagrađivanja za zaposlenike i studente PTFOS-a
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-[#0E5A8A] text-white px-4 py-2 rounded-lg hover:opacity-90"
        >
          <Download size={16} />
          Preuzmi PDF
        </button>
      </div>

      {/* PDF Viewer */}
      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        <iframe
          src="/pravilnik.pdf"
          className="w-full h-[900px]"
        />
      </div>
    </div>
  );
}