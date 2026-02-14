import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { LayoutDashboard, Blocks, FileText, CheckCircle, Plus, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { logout, getUser } from "../utils/auth";
import { Button } from "./ui/button";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/blockchain', label: 'Blockchain Records', icon: Blocks },
    { path: '/add-donation', label: 'Add Donation', icon: Plus },
    { path: '/verify', label: 'Verify Donation', icon: CheckCircle },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#EACFA5]/10">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-[#BE9A98]/30 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[#7B9579] to-[#BE9A98] rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-slate-900">NGO Transparency</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-[#E6BB96]/30"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[57px] bg-white z-40 px-4 py-6">
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive(item.path)
                      ? 'bg-[#7B9579]/10 text-[#7B9579] font-medium'
                      : 'text-slate-600 hover:bg-[#E6BB96]/20'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all mt-4"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </nav>
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 bg-white border-r border-[#BE9A98]/30 min-h-screen flex-col sticky top-0 h-screen">
          <div className="p-6 border-b border-[#BE9A98]/30">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#7B9579] to-[#BE9A98] rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">NGO Transparency</div>
                <div className="text-xs text-slate-500">Blockchain Platform</div>
              </div>
            </Link>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive(item.path)
                      ? 'bg-[#7B9579]/10 text-[#7B9579] font-medium'
                      : 'text-slate-600 hover:bg-[#E6BB96]/20'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-[#BE9A98]/30 space-y-3">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#7B9579]/10">
              <div className="w-8 h-8 bg-[#7B9579] rounded-full flex items-center justify-center text-white font-medium text-sm">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-medium text-sm text-slate-900">{user?.name}</div>
                <div className="text-xs text-slate-500">{user?.email}</div>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full flex items-center justify-center gap-2 text-red-600 border-red-200 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}