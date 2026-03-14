import { useState } from "react";
import { Save, Globe, Shield, Bell, Palette, Share2, Mail, Check } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

export function SettingsManager() {
  const [activeTab, setActiveTab] = useState("general");
  const { changeCredentials } = useAuth();
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("admin_settings");
    return saved ? JSON.parse(saved) : {
      siteName: "A Plus Hustler",
      tagline: "Helping Ethiopians earn online",
      notifications: true,
      contactEmail: "info@aplushustler.com",
      businessAddress: "Addis Ababa, Ethiopia",
      phoneNumber: "+251 900 000 000",
      telegram: "https://t.me/AplusHustler",
      youtube: "",
      tiktok: "",
      adsenseId: "",
      analyticsId: "",
      theme: "light",
      primaryColor: "#3b82f6"
    };
  });

  // Security
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPin, setNewPin] = useState("");
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("admin_settings", JSON.stringify(settings));
    toast.success("Settings saved successfully!");
  };

  const handlePasswordChange = async () => {
    if (!currentPassword || !newPassword || !newPin) {
      toast.error("Please fill in all security fields.");
      return;
    }
    setIsSubmittingPassword(true);
    const result = await changeCredentials(currentPassword, newPassword, newPin);
    if (result.success) {
      toast.success("Credentials updated successfully!");
      setIsChangingPassword(false);
      setCurrentPassword("");
      setNewPassword("");
      setNewPin("");
    } else {
      toast.error(result.error || "Failed to update credentials.");
    }
    setIsSubmittingPassword(false);
  };

  const tabs = [
    { id: "general", name: "General", icon: Globe },
    { id: "appearance", name: "Appearance", icon: Palette },
    { id: "contact", name: "Contact", icon: Mail },
    { id: "social", name: "Social", icon: Share2 },
    { id: "security", name: "SEO & Security", icon: Shield },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground text-sm">Configure your website's general information and features.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <aside className="space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" /> {tab.name}
            </button>
          ))}
        </aside>

        <form onSubmit={handleSave} className="md:col-span-3 space-y-6">
          <div className="bg-card border rounded-xl p-6 space-y-6">
            {activeTab === "general" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-display font-medium text-lg flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" /> General Information
                  </h3>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Site Name</label>
                    <input 
                      value={settings.siteName}
                      onChange={e => setSettings({...settings, siteName: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Site Tagline</label>
                    <input 
                      value={settings.tagline}
                      onChange={e => setSettings({...settings, tagline: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t font-display">
                  <h3 className="font-medium text-lg flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" /> Notifications
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">New Post Alerts</div>
                      <div className="text-xs text-muted-foreground">Notify users when a new post is published</div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setSettings({...settings, notifications: !settings.notifications})}
                      className={`h-6 w-11 rounded-full relative transition-colors duration-200 outline-none ${settings.notifications ? "bg-primary" : "bg-muted"}`}
                    >
                      <div className={`absolute top-1 bg-white h-4 w-4 rounded-full transition-all duration-200 ${settings.notifications ? "right-1" : "left-1"}`}></div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "appearance" && (
              <div className="space-y-6">
                <h3 className="font-display font-medium text-lg flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" /> Appearance Settings
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Primary Brand Color</label>
                    <div className="flex gap-2">
                      {["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"].map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setSettings({...settings, primaryColor: color})}
                          className="w-8 h-8 rounded-full border shadow-sm flex items-center justify-center transition-transform hover:scale-110"
                          style={{ backgroundColor: color }}
                        >
                          {settings.primaryColor === color && <Check className="h-4 w-4 text-white" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 pt-4">
                    <label className="text-sm font-medium">Theme Mode</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        type="button"
                        onClick={() => setSettings({...settings, theme: "light"})}
                        className={`p-4 border rounded-xl text-center hover:border-primary/50 transition-colors ${settings.theme === "light" ? "bg-primary/5 border-primary" : "bg-muted/20 border-transparent"}`}
                      >
                        <div className="text-sm font-medium">Light Mode</div>
                        <div className="text-xs text-muted-foreground mt-1">Default clean look</div>
                      </button>
                      <button 
                        type="button"
                        onClick={() => setSettings({...settings, theme: "dark"})}
                        className={`p-4 border rounded-xl text-center hover:border-primary/50 transition-colors ${settings.theme === "dark" ? "bg-primary/5 border-primary" : "opacity-60 border-transparent"}`}
                      >
                        <div className="text-sm font-medium">Dark Mode</div>
                        <div className="text-xs text-muted-foreground mt-1">Easier on the eyes</div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div className="space-y-6">
                <h3 className="font-display font-medium text-lg flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" /> Contact Details
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business Address</label>
                    <input 
                      value={settings.businessAddress}
                      onChange={e => setSettings({...settings, businessAddress: e.target.value})}
                      placeholder="Addis Ababa, Ethiopia"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number</label>
                      <input 
                        value={settings.phoneNumber}
                        onChange={e => setSettings({...settings, phoneNumber: e.target.value})}
                        placeholder="+251 900 000 000"
                        className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Contact Email</label>
                      <input 
                        type="email"
                        value={settings.contactEmail}
                        onChange={e => setSettings({...settings, contactEmail: e.target.value})}
                        placeholder="info@aplushustler.com"
                        className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "social" && (
              <div className="space-y-6">
                <h3 className="font-display font-medium text-lg flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-primary" /> Social Links
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Telegram Channel</label>
                    <input 
                      value={settings.telegram}
                      onChange={e => setSettings({...settings, telegram: e.target.value})}
                      placeholder="https://t.me/AplusHustler"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">YouTube Channel</label>
                    <input 
                      value={settings.youtube}
                      onChange={e => setSettings({...settings, youtube: e.target.value})}
                      placeholder="https://youtube.com/@AplusHustler"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">TikTok Profile</label>
                    <input 
                      value={settings.tiktok}
                      onChange={e => setSettings({...settings, tiktok: e.target.value})}
                      placeholder="https://tiktok.com/@aplushustler"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <h3 className="font-display font-medium text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" /> SEO & Monetization
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Google AdSense Publisher ID</label>
                    <input 
                      value={settings.adsenseId}
                      onChange={e => setSettings({...settings, adsenseId: e.target.value})}
                      placeholder="ca-pub-XXXXXXXXXX"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Google Analytics ID</label>
                    <input 
                      value={settings.analyticsId}
                      onChange={e => setSettings({...settings, analyticsId: e.target.value})}
                      placeholder="G-XXXXXXXXXX"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="space-y-2 pt-4 border-t">
                    <h4 className="text-sm font-medium">System Security</h4>
                    <p className="text-xs text-muted-foreground mb-4">Manage admin access and security protocols.</p>
                    
                    {!isChangingPassword ? (
                      <button 
                        type="button" 
                        onClick={() => setIsChangingPassword(true)} 
                        className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                      >
                        Change Admin Password
                      </button>
                    ) : (
                      <div className="space-y-4 border p-4 rounded-xl relative bg-muted/20">
                        <button 
                          type="button" 
                          onClick={() => setIsChangingPassword(false)} 
                          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                        >
                          ✕
                        </button>
                        <h5 className="font-medium text-sm">Update Security Credentials</h5>
                        <div className="space-y-3">
                          <input 
                            type="password" 
                            placeholder="Current Password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                          />
                          <input 
                            type="password" 
                            placeholder="New Password (min 6 chars)"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
                          />
                          <input 
                            type="password" 
                            placeholder="New PIN (min 4 digits)"
                            maxLength={8}
                            value={newPin}
                            onChange={(e) => setNewPin(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 tracking-widest" 
                          />
                          <button 
                            type="button" 
                            disabled={isSubmittingPassword}
                            onClick={handlePasswordChange}
                            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
                          >
                            {isSubmittingPassword ? "Updating..." : "Update Credentials"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button 
              type="submit"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Save className="h-4 w-4" /> Save All Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
