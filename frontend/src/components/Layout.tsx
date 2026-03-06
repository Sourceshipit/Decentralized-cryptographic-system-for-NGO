import { Outlet, Link, useLocation } from "react-router";
import { LayoutDashboard, Blocks, FileText, CheckCircle, Plus, Menu, X, Users, Gift, FileCheck } from "lucide-react";
import { useState } from "react";

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/blockchain', label: 'Blockchain Records', icon: Blocks },
    { path: '/add-donation', label: 'Add Donation', icon: Plus },
    { path: '/verify', label: 'Verify Donation', icon: CheckCircle },
    { path: '/donations', label: 'Donation Tracking', icon: Gift },
    { path: '/employees', label: 'Employee Tracking', icon: Users },
    { path: '/compliance', label: 'Government Policy', icon: FileCheck },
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

          <div className="p-4 border-t border-[#BE9A98]/30">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-[#E6BB96]/20 transition-all"
            >
              <div className="w-8 h-8 bg-[#E6BB96] rounded-full flex items-center justify-center text-[#AA7A79] font-medium">
                A
              </div>
              <div>
                <div className="font-medium text-sm">Admin User</div>
                <div className="text-xs text-slate-500">admin@ngo.org</div>
              </div>
            </Link>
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