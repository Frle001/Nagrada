"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Lock, AlertCircle, GraduationCap } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!email.endsWith("@ptfos.hr")) {
      setError("Samo @ptfos.hr domene su dozvoljene");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Neispravni podaci za prijavu.");
      }

      // Save JWT
      localStorage.setItem("token", data.token);

      toast.success("Uspješna prijava!");

      // Gate A – profileCompleted from backend
      if (data.profileCompleted==false) {
        toast.info("Za nastavak rada potrebno je odabrati status prijavitelja u profilu.");
        router.push("/moj-profil");
      } else {
        router.push("/dashboard");
      }

    } catch (err: any) {
      setError(err.message || "Prijava trenutno nije dostupna.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSSOLogin = () => {
    setIsLoading(true);
    window.location.href = "http://localhost:8080/auth/aai/login";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F5F7FA]">
      <div className="w-full max-w-md">

        <Card
          className="shadow-lg border border-[#E5E9F0] rounded-[16px] overflow-hidden"
          style={{ borderTop: "3px solid #8BC34A" }}
        >
          <CardContent className="p-8">

            {/* Header */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-semibold mb-2 text-[#1F2937]">
                Nagrade i priznanja PTFOS
              </h1>
              <p className="text-sm text-[#6B7280]">
                Prijavite se za pristup sustavu prijava.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email adresa</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="ime.prezime@ptfos.hr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-11 h-12 rounded-[12px]"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Lozinka</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 h-12 rounded-[12px]"
                    required
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-[12px] bg-red-50 border border-red-200">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-600">{error}</span>
                </div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                className="w-full h-12 rounded-[12px] font-semibold"
                style={{
                  backgroundColor: isLoading ? "#F3F4F6" : "#0E5A8A",
                  color: isLoading ? "#9CA3AF" : "#FFFFFF",
                }}
                disabled={isLoading}
              >
                {isLoading ? "Prijava u tijeku..." : "Prijavi se"}
              </Button>

              {/* Forgot */}
              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  className="text-sm text-gray-500"
                  onClick={() =>
                    toast.info("Kontaktirajte administratora za reset lozinke")
                  }
                >
                  Zaboravljena lozinka?
                </Button>
              </div>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#E5E9F0]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">ili</span>
                </div>
              </div>

              {/* SSO */}
              <Button
                type="button"
                variant="outline"
                className="w-full h-12 rounded-[12px] border font-semibold"
                style={{
                  borderColor: "#0E5A8A",
                  color: "#0E5A8A",
                  backgroundColor: "#FFFFFF",
                }}
                onClick={handleSSOLogin}
                disabled={isLoading}
              >
                <GraduationCap className="w-5 h-5 mr-2" />
                Prijava putem AAI@EduHr
              </Button>

              <p className="text-xs text-center text-gray-400">
                Namijenjeno korisnicima akademskih institucija.
              </p>

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

