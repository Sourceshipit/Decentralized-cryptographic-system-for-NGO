import { Link } from "react-router";
import { Shield, Lock, Eye, ArrowRight, CheckCircle2, FileText, Users } from "lucide-react";
import { Button } from "../components/ui/button";

export function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EACFA5] via-white to-[#E6BB96]">
      {/* Header */}
      <header className="border-b border-[#BE9A98]/30 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7B9579] to-[#BE9A98] rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">NGO Transparency</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="outline" className="hidden sm:flex border-[#7B9579] text-[#7B9579] hover:bg-[#7B9579]/10">
                Admin Login
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" className="hidden sm:flex">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#7B9579]/10 text-[#7B9579] px-4 py-2 rounded-full mb-6">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Powered by Blockchain Technology</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            NGO Transparency System
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Secure, verifiable donation tracking using blockchain principles
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link to="/add-donation">
              <Button size="lg" className="bg-[#7B9579] hover:bg-[#6a8469] text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-[#7B9579]/20 w-full sm:w-auto">
                Add Donation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/verify">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl border-2 border-[#BE9A98] text-[#AA7A79] hover:bg-[#BE9A98]/10 w-full sm:w-auto">
                Verify Donation
                <CheckCircle2 className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#BE9A98]/20 hover:shadow-lg hover:border-[#7B9579]/30 transition-all">
              <div className="w-12 h-12 bg-[#7B9579]/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Lock className="w-6 h-6 text-[#7B9579]" />
              </div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">Secure & Immutable</h3>
              <p className="text-slate-600">
                Every donation is recorded in an immutable blockchain, ensuring complete transparency and preventing tampering.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#BE9A98]/20 hover:shadow-lg hover:border-[#7B9579]/30 transition-all">
              <div className="w-12 h-12 bg-[#E6BB96]/30 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Eye className="w-6 h-6 text-[#AA7A79]" />
              </div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">Full Transparency</h3>
              <p className="text-slate-600">
                Track every donation from source to destination with complete visibility and accountability.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#BE9A98]/20 hover:shadow-lg hover:border-[#7B9579]/30 transition-all">
              <div className="w-12 h-12 bg-[#BE9A98]/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Users className="w-6 h-6 text-[#BE9A98]" />
              </div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">Build Trust</h3>
              <p className="text-slate-600">
                Increase donor confidence with verifiable records and real-time analytics on donation distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-[#7B9579] to-[#AA7A79] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-[#EACFA5]">Transparent</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-[#EACFA5]">Verification</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Secure</div>
              <div className="text-[#EACFA5]">Blockchain</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Real-time</div>
              <div className="text-[#EACFA5]">Tracking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#BE9A98]/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-600">
          <p>&copy; 2026 NGO Transparency System. Building trust through technology.</p>
        </div>
      </footer>
    </div>
  );
}