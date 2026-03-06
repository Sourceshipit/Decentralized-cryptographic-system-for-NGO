import { FileText, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

interface Policy {
  id: string;
  name: string;
  category: string;
  description: string;
  compliance: "Compliant" | "Pending" | "Review Required";
  lastUpdated: string;
  documentUrl: string;
}

const policies: Policy[] = [
  {
    id: "FCRA001",
    name: "Foreign Contribution Regulation Act (FCRA)",
    category: "Government Compliance",
    description:
      "Regulates NGOs receiving foreign funds. Requires registration, regular reporting, and adherence to prescribed norms.",
    compliance: "Compliant",
    lastUpdated: "2024-01-15",
    documentUrl: "#",
  },
  {
    id: "NITI001",
    name: "NITI Aayog Darpan Portal",
    category: "Government Compliance",
    description:
      "DARPAN (Development Action Research and Policy Analysis Network) portal for NGO registration and tracking.",
    compliance: "Compliant",
    lastUpdated: "2024-02-10",
    documentUrl: "#",
  },
  {
    id: "IT001",
    name: "Income Tax 80G Certificate",
    category: "Tax Exemption",
    description:
      "Section 80G provides income tax exemption for donations made to eligible charitable organizations.",
    compliance: "Pending",
    lastUpdated: "2024-01-20",
    documentUrl: "#",
  },
  {
    id: "IT002",
    name: "Income Tax 12A Registration",
    category: "Tax Exemption",
    description:
      "Section 12A registration grants exemption from income tax on donations received by eligible NGOs.",
    compliance: "Compliant",
    lastUpdated: "2023-12-01",
    documentUrl: "#",
  },
  {
    id: "CSR001",
    name: "Corporate Social Responsibility (CSR)",
    category: "Compliance",
    description:
      "Companies Act 2013 requires eligible companies to spend 2% of profits on CSR initiatives.",
    compliance: "Review Required",
    lastUpdated: "2024-01-30",
    documentUrl: "#",
  },
  {
    id: "AUDIT001",
    name: "Annual Audit & Financial Reporting",
    category: "Financial",
    description:
      "Mandatory annual financial audit and submission of Form 10 to Charity Commissioner.",
    compliance: "Compliant",
    lastUpdated: "2024-02-15",
    documentUrl: "#",
  },
];

export function GovernmentPolicy() {
  const getComplianceColor = (status: string) => {
    switch (status) {
      case "Compliant":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Review Required":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getComplianceIcon = (status: string) => {
    switch (status) {
      case "Compliant":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "Pending":
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case "Review Required":
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const stats = {
    total: policies.length,
    compliant: policies.filter((p) => p.compliance === "Compliant").length,
    pending: policies.filter((p) => p.compliance === "Pending").length,
    review: policies.filter((p) => p.compliance === "Review Required").length,
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-8 h-8 text-[#7B9579]" />
          <h1 className="text-3xl font-bold text-slate-900">Government Policy & Compliance</h1>
        </div>
        <p className="text-slate-600">
          Track regulatory requirements, certifications, and compliance status
        </p>
      </div>

      {/* WIP Banner */}
      <Card className="mb-6 border-yellow-200 bg-yellow-50 rounded-2xl">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-900 mb-1">🚧 Work in Progress</h3>
              <p className="text-sm text-yellow-800">
                Backend API integration with government portals (DARPAN, Income Tax) is in research and planning phase. This page displays policy information and compliance tracking.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Policies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#7B9579]">{stats.total}</div>
            <p className="text-xs text-slate-500 mt-1">To monitor</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Compliant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.compliant}</div>
            <p className="text-xs text-slate-500 mt-1">All requirements met</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
            <p className="text-xs text-slate-500 mt-1">In progress</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Review Required</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{stats.review}</div>
            <p className="text-xs text-slate-500 mt-1">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Policies by Category */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Government Compliance</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {policies
            .filter((p) => p.category === "Government Compliance")
            .map((policy) => (
              <Card key={policy.id} className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {policy.name}
                      </CardTitle>
                      <p className="text-sm text-slate-600 mt-1">{policy.description}</p>
                    </div>
                    {getComplianceIcon(policy.compliance)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge className={`text-xs ${getComplianceColor(policy.compliance)}`}>
                      {policy.compliance}
                    </Badge>
                    <Button variant="outline" size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    Last updated: {new Date(policy.lastUpdated).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Tax Exemption */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Tax Exemption & Certificates</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {policies
            .filter((p) => p.category === "Tax Exemption")
            .map((policy) => (
              <Card key={policy.id} className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{policy.name}</CardTitle>
                      <p className="text-sm text-slate-600 mt-1">{policy.description}</p>
                    </div>
                    {getComplianceIcon(policy.compliance)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge className={`text-xs ${getComplianceColor(policy.compliance)}`}>
                      {policy.compliance}
                    </Badge>
                    <Button variant="outline" size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    Last updated: {new Date(policy.lastUpdated).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Other Compliance */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Other Compliance Requirements</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {policies
            .filter((p) => !["Government Compliance", "Tax Exemption"].includes(p.category))
            .map((policy) => (
              <Card key={policy.id} className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{policy.name}</CardTitle>
                      <p className="text-sm text-slate-600 mt-1">{policy.description}</p>
                    </div>
                    {getComplianceIcon(policy.compliance)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge className={`text-xs ${getComplianceColor(policy.compliance)}`}>
                      {policy.compliance}
                    </Badge>
                    <Button variant="outline" size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    Last updated: {new Date(policy.lastUpdated).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Coming Soon Features */}
      <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Upcoming Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex gap-3">
              <div className="text-2xl">🔗</div>
              <div>
                <h4 className="font-medium text-slate-900">DARPAN Integration</h4>
                <p className="text-sm text-slate-600">Direct connection to NITI Aayog DARPAN portal</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-2xl">📋</div>
              <div>
                <h4 className="font-medium text-slate-900">Auto-Compliance Alerts</h4>
                <p className="text-sm text-slate-600">Automated reminders for compliance deadlines</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-2xl">📊</div>
              <div>
                <h4 className="font-medium text-slate-900">Compliance Dashboard</h4>
                <p className="text-sm text-slate-600">Real-time government compliance metrics</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
