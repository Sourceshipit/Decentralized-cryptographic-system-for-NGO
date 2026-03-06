import { Gift, TrendingUp, Filter, Search, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

interface DonationRecord {
  id: string;
  donorName: string;
  donationType: "Money" | "Food" | "Clothing" | "Medical" | "Education";
  amount: string;
  date: string;
  blockchainHash: string;
  verified: boolean;
  status: "Completed" | "Processing" | "Pending";
}

const sampleDonations: DonationRecord[] = [
  {
    id: "DON001",
    donorName: "John Smith",
    donationType: "Money",
    amount: "$5,000",
    date: "2024-03-01",
    blockchainHash: "abc123def456",
    verified: true,
    status: "Completed",
  },
  {
    id: "DON002",
    donorName: "Sarah Johnson",
    donationType: "Food",
    amount: "100 kg",
    date: "2024-03-02",
    blockchainHash: "xyz789uvw012",
    verified: true,
    status: "Completed",
  },
  {
    id: "DON003",
    donorName: "Medical Relief Fund",
    donationType: "Medical",
    amount: "$10,000",
    date: "2024-03-03",
    blockchainHash: "pqr345stu678",
    verified: true,
    status: "Completed",
  },
  {
    id: "DON004",
    donorName: "Education Initiative",
    donationType: "Education",
    amount: "500 Books",
    date: "2024-03-04",
    blockchainHash: "mno901jkl234",
    verified: false,
    status: "Processing",
  },
  {
    id: "DON005",
    donorName: "Community Drive",
    donationType: "Clothing",
    amount: "200 items",
    date: "2024-03-05",
    blockchainHash: "ghi567def890",
    verified: true,
    status: "Completed",
  },
];

const donationTrendData = [
  { date: "Feb 25", amount: 15000 },
  { date: "Feb 26", amount: 22000 },
  { date: "Feb 27", amount: 18000 },
  { date: "Feb 28", amount: 25000 },
  { date: "Mar 01", amount: 28000 },
  { date: "Mar 02", amount: 32000 },
  { date: "Mar 03", amount: 35000 },
];

const donationByTypeData = [
  { type: "Money", count: 12 },
  { type: "Food", count: 8 },
  { type: "Clothing", count: 6 },
  { type: "Medical", count: 4 },
  { type: "Education", count: 5 },
];

export function DonationTracking() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Processing":
        return "bg-blue-100 text-blue-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const totalDonations = sampleDonations.length;
  const verifiedDonations = sampleDonations.filter((d) => d.verified).length;
  const totalValue = 50000; // Mock value

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Gift className="w-8 h-8 text-[#7B9579]" />
          <h1 className="text-3xl font-bold text-slate-900">Advanced Donation Tracking</h1>
        </div>
        <p className="text-slate-600">
          Monitor donations with blockchain verification and detailed records
        </p>
      </div>

      {/* WIP Banner */}
      <Card className="mb-6 border-yellow-200 bg-yellow-50 rounded-2xl">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-900 mb-1">🚧 Work in Progress</h3>
              <p className="text-sm text-yellow-800">
                Ethereum blockchain integration via Web3.py is the next planned milestone. All donations will be recorded immutably on the blockchain with cryptographic verification.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#7B9579]">{totalDonations}</div>
            <p className="text-xs text-slate-500 mt-1">All time records</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Verified (Blockchain)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{verifiedDonations}</div>
            <p className="text-xs text-slate-500 mt-1">Immutably recorded</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#E6BB96]">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">Approximate total</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Transparency Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#BE9A98]">
              {((verifiedDonations / totalDonations) * 100).toFixed(0)}%
            </div>
            <p className="text-xs text-slate-500 mt-1">Blockchain verified</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Donation Trend */}
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#7B9579]" />
              Donation Trend
            </CardTitle>
            <p className="text-sm text-slate-500">Last 7 days</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={donationTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value}`} />
                <Line type="monotone" dataKey="amount" stroke="#7B9579" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Donations by Type */}
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Donations by Type</CardTitle>
            <p className="text-sm text-slate-500">Distribution across categories</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={donationByTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#7B9579" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filter */}
      <Card className="mb-6 rounded-2xl border-[#BE9A98]/20 shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-3 items-center">
            <div className="flex-1 flex gap-2 w-full md:w-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder="Search by donor name or ID..." className="pl-10" />
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button className="gap-2 bg-[#7B9579] hover:bg-[#7B9579]/90">
                <Plus className="w-4 h-4" />
                New Donation
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Donations Table */}
      <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Donation Records</CardTitle>
          <p className="text-sm text-slate-500">Complete transaction history with blockchain verification</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Donor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Blockchain</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleDonations.map((donation) => (
                  <TableRow key={donation.id}>
                    <TableCell className="font-mono text-sm">{donation.id}</TableCell>
                    <TableCell className="font-medium">{donation.donorName}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="bg-[#7B9579]/10 text-[#7B9579] border-[#7B9579]/20"
                      >
                        {donation.donationType}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{donation.amount}</TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {new Date(donation.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getStatusColor(donation.status)}`}>
                        {donation.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={donation.verified ? "default" : "outline"}
                        className={
                          donation.verified
                            ? "bg-green-100 text-green-800 border-green-300"
                            : "border-yellow-300 text-yellow-700"
                        }
                      >
                        {donation.verified ? "✓ Verified" : "⏳ Pending"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="text-xs">
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Features */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">⛓️</span> Blockchain Integration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              Web3.py integration for Ethereum blockchain recording (Coming Soon)
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">🔐</span> Donor Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              KYC integration and donor identity verification system (Coming Soon)
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">📜</span> Tax Certificates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              Auto-generation of 80G tax exemption certificates (Coming Soon)
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
