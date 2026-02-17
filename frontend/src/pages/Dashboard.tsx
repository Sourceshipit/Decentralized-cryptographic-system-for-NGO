import { useState } from "react";
import { getAnalytics, deleteDonation, type Donation } from "../utils/blockchain";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DollarSign, Users, Package, ShoppingBag, TrendingUp, Trash2 } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const COLORS = ['#7B9579', '#E6BB96', '#BE9A98'];

interface Analytics {
  totalDonations: number;
  totalDonors: number;
  moneyCollected: number;
  foodDistributed: number;
  clothesDistributed: number;
  recentDonations: Donation[];
  distributionData: Array<{ name: string; value: number }>;
}

export function Dashboard() {
  const [analytics, setAnalytics] = useState(() => getAnalytics() as unknown as Analytics);

  const handleDeleteDonation = (id: string, donorName: string) => {
    if (confirm(`Delete donation from ${donorName}?`)) {
      if (deleteDonation(id)) {
        setAnalytics(getAnalytics() as unknown as Analytics);
      }
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Real-time overview of all donations and distribution</p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-8">
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Donations</CardTitle>
            <TrendingUp className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{analytics.totalDonations}</div>
            <p className="text-xs text-slate-500 mt-1">All time records</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Donors</CardTitle>
            <Users className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{analytics.totalDonors}</div>
            <p className="text-xs text-slate-500 mt-1">Unique contributors</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Money Collected</CardTitle>
            <DollarSign className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#7B9579]">${analytics.moneyCollected.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">Total funds raised</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Food Distributed</CardTitle>
            <Package className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#E6BB96]">{analytics.foodDistributed.toFixed(0)} kg</div>
            <p className="text-xs text-slate-500 mt-1">Food donations</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Clothes Distributed</CardTitle>
            <ShoppingBag className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#BE9A98]">{analytics.clothesDistributed.toFixed(0)}</div>
            <p className="text-xs text-slate-500 mt-1">Clothing items</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Pie Chart */}
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Donation Distribution</CardTitle>
            <p className="text-sm text-slate-500">Breakdown by donation type</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.distributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent = 0 }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.distributionData.map((_, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Donations Table */}
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Recent Donations</CardTitle>
            <p className="text-sm text-slate-500">Latest blockchain entries</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-auto max-h-[300px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Donor</TableHead>
                    <TableHead className="text-xs">Type</TableHead>
                    <TableHead className="text-xs">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analytics.recentDonations.slice(0, 5).map((donation: Donation) => (
                    <TableRow key={donation.id}>
                      <TableCell className="font-medium text-sm">{donation.donorName}</TableCell>
                      <TableCell>
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          donation.donationType === 'Money' 
                            ? 'bg-[#7B9579]/10 text-[#7B9579]'
                            : donation.donationType === 'Food'
                            ? 'bg-[#E6BB96]/30 text-[#AA7A79]'
                            : 'bg-[#BE9A98]/20 text-[#BE9A98]'
                        }`}>
                          {donation.donationType}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm">{donation.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Latest Donations Table (Full) */}
      <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">All Recent Donations</CardTitle>
          <p className="text-sm text-slate-500">Complete transaction history</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Donor Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Hash</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analytics.recentDonations.map((donation: Donation) => (
                  <TableRow key={donation.id}>
                    <TableCell className="font-medium">{donation.donorName}</TableCell>
                    <TableCell>
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        donation.donationType === 'Money' 
                          ? 'bg-[#7B9579]/10 text-[#7B9579]'
                          : donation.donationType === 'Food'
                          ? 'bg-[#E6BB96]/30 text-[#AA7A79]'
                          : 'bg-[#BE9A98]/20 text-[#BE9A98]'
                      }`}>
                        {donation.donationType}
                      </span>
                    </TableCell>
                    <TableCell>{donation.amount}</TableCell>
                    <TableCell className="text-slate-600 text-sm">
                      {new Date(donation.timestamp).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs text-slate-500">
                      {donation.currentHash.substring(0, 8)}...
                    </TableCell>
                    <TableCell className="text-right">
                      <button
                        onClick={() => handleDeleteDonation(donation.id, donation.donorName)}
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md hover:bg-red-50 text-red-600 hover:text-red-700 transition-colors"
                        title="Delete donation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}