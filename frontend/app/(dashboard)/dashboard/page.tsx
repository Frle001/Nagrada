"use client";

import { useEffect, useState } from "react";
import HeroSection from "../../components/herosection";
import StatCard from "../../components/statcard";
import { FileText, CheckCircle, XCircle, Award } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  return (
    <div className="space-y-6">
      <HeroSection />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Nacrti"
          value="0"
          color="#0E5A8A"
          icon={<FileText className="text-[#0E5A8A]" />}
        />
        <StatCard
          title="Predano"
          value="0"
          color="#8BC34A"
          icon={<CheckCircle className="text-[#8BC34A]" />}
        />
        <StatCard
          title="Povučeno"
          value="0"
          color="#F59E0B"
          icon={<XCircle className="text-[#F59E0B]" />}
        />
        <StatCard
          title="Posljednja prijava"
          value="0"
          color="#A855F7"
          icon={<Award className="text-[#A855F7]" />}
        />
      </div>
    </div>
  );
}

