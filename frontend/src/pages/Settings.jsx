import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";

const Settings = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth(); // if logout doesn't exist, remove it + adjust button handler

  // UI-only settings (persisted in localStorage)
  const [language, setLanguage] = useState(() => localStorage.getItem("ui.language") || "de");
  const [theme, setTheme] = useState(() => localStorage.getItem("ui.theme") || "light");
  const [compactMode, setCompactMode] = useState(() => localStorage.getItem("ui.compact") === "true");
  const [emailNotifications, setEmailNotifications] = useState(
    () => localStorage.getItem("ui.emailNotifications") !== "false"
  );

  const [showSaved, setShowSaved] = useState(false);

  const displayName = useMemo(() => user?.name || "—", [user]);
  const displayEmail = useMemo(() => user?.email || "—", [user]);
  const displayRole = useMemo(() => user?.role || "—", [user]);

  const saveSettings = () => {
    localStorage.setItem("ui.language", language);
    localStorage.setItem("ui.theme", theme);
    localStorage.setItem("ui.compact", String(compactMode));
    localStorage.setItem("ui.emailNotifications", String(emailNotifications));
    setShowSaved(true);
  };

  const FieldLabel = ({ children }) => (
    <label className="block text-sm font-semibold text-gray-800 mb-2">{children}</label>
  );

  const Card = ({ title, subtitle, children }) => (
    <section className="bg-white rounded-2xl border border-gray-200 shadow-sm">
      <div className="p-6 sm:p-8">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );

  const Select = ({ value, onChange, children }) => (
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 pr-12 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
      >
        {children}
      </select>
      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">
        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
              Settings
            </h1>
            <p className="text-gray-600 mt-1">Einstellungen für Konto und Anwendung.</p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Zurück
            </button>
            <button
              type="button"
              onClick={saveSettings}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Speichern
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Profile summary */}
          <div className="lg:col-span-1 space-y-6">
            <Card title="Profil" subtitle="Übersicht (nur Anzeige)">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700">
                  {(displayName || "U").slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{displayName}</div>
                  <div className="text-sm text-gray-600">{displayEmail}</div>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Rolle</span>
                  <span className="font-semibold text-gray-900">{displayRole}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="font-semibold text-green-700">Aktiv</span>
                </div>
              </div>
            </Card>

            <Card title="Session">
              <button
                type="button"
                onClick={() => {
                  // If you don't have logout() in your auth context,
                  // replace with your own logout logic:
                  // localStorage.removeItem("token"); navigate("/login");
                  if (logout) logout();
                  else navigate("/login");
                }}
                className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-black"
              >
                Logout
              </button>
            </Card>
          </div>

          {/* Right: Settings */}
          <div className="lg:col-span-2 space-y-6">
            <Card title="App Einstellungen" subtitle="Diese Einstellungen betreffen nur die Benutzeroberfläche.">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <FieldLabel>Sprache</FieldLabel>
                  <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option value="de">Deutsch</option>
                    <option value="en">English</option>
                  </Select>
                </div>

                <div>
                  <FieldLabel>Theme (UI)</FieldLabel>
                  <Select value={theme} onChange={(e) => setTheme(e.target.value)}>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System</option>
                  </Select>
                </div>

                <div className="sm:col-span-2 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Compact Mode</div>
                    <div className="text-xs text-gray-600">Kompaktere Abstände in Tabellen und Formularen.</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={compactMode}
                    onChange={(e) => setCompactMode(e.target.checked)}
                    className="h-5 w-5 accent-blue-600"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">E-Mail Benachrichtigungen</div>
                    <div className="text-xs text-gray-600">Benachrichtigungen über wichtige Updates.</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    className="h-5 w-5 accent-blue-600"
                  />
                </div>
              </div>
            </Card>

            <Card title="Sicherheit" subtitle="Optional: UI für Passwortwechsel (Backend muss es unterstützen).">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <FieldLabel>Neues Passwort</FieldLabel>
                  <input
                    type="password"
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                    placeholder="••••••••"
                    disabled
                  />
                </div>
                <div>
                  <FieldLabel>Passwort wiederholen</FieldLabel>
                  <input
                    type="password"
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                    placeholder="••••••••"
                    disabled
                  />
                </div>
                <p className="text-xs text-gray-500 sm:col-span-2">
                  Hinweis: Diese Funktion ist deaktiviert, bis ein entsprechender API-Endpunkt vorhanden ist.
                </p>
              </div>
            </Card>

            <Card title="Danger Zone" subtitle="Achtung: Aktionen können nicht rückgängig gemacht werden.">
              <button
                type="button"
                onClick={() => alert("Hier könntest du z.B. Konto löschen implementieren.")}
                className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
              >
                Konto löschen (Demo)
              </button>
            </Card>
          </div>
        </div>

        {/* Saved Dialog */}
        {showSaved && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Gespeichert</h2>
              <p className="text-gray-600 mb-6">Deine Einstellungen wurden gespeichert.</p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowSaved(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default Settings;