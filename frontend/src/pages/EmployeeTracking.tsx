import { Users, Plus, Search, Filter, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: "Active" | "Inactive" | "On Leave";
  joinDate: string;
}

const sampleEmployees: Employee[] = [
  {
    id: "EMP001",
    name: "Rajesh Kumar",
    email: "rajesh@ngo.org",
    role: "Program Manager",
    department: "Operations",
    status: "Active",
    joinDate: "2023-01-15",
  },
  {
    id: "EMP002",
    name: "Priya Singh",
    email: "priya@ngo.org",
    role: "Finance Officer",
    department: "Finance",
    status: "Active",
    joinDate: "2023-03-20",
  },
  {
    id: "EMP003",
    name: "Amit Patel",
    email: "amit@ngo.org",
    role: "Field Coordinator",
    department: "Field Operations",
    status: "Active",
    joinDate: "2023-06-10",
  },
  {
    id: "EMP004",
    name: "Neha Gupta",
    email: "neha@ngo.org",
    role: "HR Manager",
    department: "Human Resources",
    status: "On Leave",
    joinDate: "2022-11-05",
  },
  {
    id: "EMP005",
    name: "Vikram Sharma",
    email: "vikram@ngo.org",
    role: "Data Analyst",
    department: "Analytics",
    status: "Active",
    joinDate: "2024-01-08",
  },
];

export function EmployeeTracking() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Inactive":
        return "bg-red-100 text-red-800";
      case "On Leave":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-8 h-8 text-[#7B9579]" />
          <h1 className="text-3xl font-bold text-slate-900">Employee Tracking</h1>
        </div>
        <p className="text-slate-600">Manage and track employee profiles, roles, and status</p>
      </div>

      {/* WIP Banner */}
      <Card className="mb-6 border-yellow-200 bg-yellow-50 rounded-2xl">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-900 mb-1">🚧 Work in Progress</h3>
              <p className="text-sm text-yellow-800">
                This module is currently in active development. Features like payroll integration, advanced filtering, and export functionality are coming soon.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Employees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#7B9579]">{sampleEmployees.length}</div>
            <p className="text-xs text-slate-500 mt-1">Active workforce</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {sampleEmployees.filter((e) => e.status === "Active").length}
            </div>
            <p className="text-xs text-slate-500 mt-1">Currently working</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">On Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">
              {sampleEmployees.filter((e) => e.status === "On Leave").length}
            </div>
            <p className="text-xs text-slate-500 mt-1">Temporary absence</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#BE9A98]">
              {new Set(sampleEmployees.map((e) => e.department)).size}
            </div>
            <p className="text-xs text-slate-500 mt-1">Unique departments</p>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filter Bar */}
      <Card className="mb-6 rounded-2xl border-[#BE9A98]/20 shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-3 items-center">
            <div className="flex-1 flex gap-2 w-full md:w-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search by name or email..."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button className="gap-2 bg-[#7B9579] hover:bg-[#7B9579]/90">
                <Plus className="w-4 h-4" />
                Add Employee
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employees Table */}
      <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Employee Directory</CardTitle>
          <p className="text-sm text-slate-500">Complete list of all employees with their details</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleEmployees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-mono text-sm text-slate-600">{employee.id}</TableCell>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell className="text-sm text-slate-600">{employee.email}</TableCell>
                    <TableCell className="text-sm">{employee.role}</TableCell>
                    <TableCell className="text-sm">{employee.department}</TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getStatusColor(employee.status)}`}>
                        {employee.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {new Date(employee.joinDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="text-xs">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon Features */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">📊</span> Payroll Integration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              Integration with payroll systems for salary tracking and management (Coming Soon)
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">🔍</span> Advanced Filtering
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              Filter employees by department, role, status, and date range (Coming Soon)
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[#7B9579]/20 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">📈</span> Performance Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              Track employee performance metrics and feedback (Coming Soon)
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
