'use client'; // Required for client-side interactivity in Next.js 13+

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { toast } from 'sonner';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { apiRequest } from "@/lib/api";

export default function SettingsPage() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSave = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
        toast.error("Molimo ispunite sva polja");
        return;
    }

    if (newPassword !== confirmPassword) {
        toast.error("Nova lozinka i potvrda lozinke se ne podudaraju");
        return;
    }

    if (newPassword.length < 8) {
        toast.error("Nova lozinka mora imati najmanje 8 znakova");
        return;
    }

    try {
        setIsSaving(true);

        await apiRequest("/change-password", {
        method: "PUT",
        body: JSON.stringify({
            currentPassword,
            newPassword,
        }),
        });

        toast.success("Lozinka uspješno promijenjena!");

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    } catch (err: any) {
        toast.error(err.message);
    } finally {
        setIsSaving(false);
    }
};

  return (
      <div className="p-8 max-w-3xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Postavke</h1>
          <p className="text-neutral-600 mt-1">Upravljajte sigurnošću vašeg računa</p>
        </div>

        {/* Password Change Card */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Promjena lozinke</CardTitle>
            <CardDescription>
              Ažurirajte svoju lozinku kako biste zaštitili račun
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Current Password */}
            <div className="space-y-2">
              <Label htmlFor="current-password">Trenutna lozinka</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <Input
                  id="current-password"
                  type={showCurrentPassword ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Unesite trenutnu lozinku"
                  className="pl-11 pr-11 h-12 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="new-password">Nova lozinka</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <Input
                  id="new-password"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Unesite novu lozinku"
                  className="pl-11 pr-11 h-12 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showNewPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-neutral-500">
                Lozinka mora sadržavati najmanje 8 znakova
              </p>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Potvrda nove lozinke</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Potvrdite novu lozinku"
                  className="pl-11 pr-11 h-12 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Save / Cancel Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="h-12 px-8 rounded-xl"
                style={{
                  backgroundColor: isSaving ? '#F3F4F6' : '#8BC34A',
                  color: isSaving ? '#9CA3AF' : '#FFFFFF'
                }}
              >
                {isSaving ? 'Spremanje...' : 'Spremi promjene'}
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push('/')}
                disabled={isSaving}
                className="h-12 px-6 rounded-xl"
              >
                Odustani
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security Note */}
        <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl">
          <h4 className="font-semibold text-blue-900 mb-2 text-sm">Sigurnosna napomena</h4>
          <p className="text-sm text-blue-800">
            Preporučujemo korištenje snažne lozinke koja sadrži kombinaciju velikih i malih slova, 
            brojeva i posebnih znakova. Nikada ne dijelite svoju lozinku s drugima.
          </p>
        </div>
      </div>
  );
}