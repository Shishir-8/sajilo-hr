import React from 'react'
import StatCard from './components/stat-card'
import { Briefcase, DollarSign, UserCheck, Users } from 'lucide-react'
import EmployeeChart from './components/employee-charts'
import AttendanceOverview from './components/attendance-overview'

const AdminDashboard = () => {
  return (
    <main className= "space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Employees"
            value={120}
            icon={Users}
            trend="up"
            description="+12 this month"
          />

          <StatCard
            title="Active Projects"
            value={8}
            icon={Briefcase}
            trend="neutral"
            description="2 new this week"
          />

          <StatCard
            title="Monthly Payroll"
            value="₹2,50,000"
            icon={DollarSign}
            trend="down"
            description="-5% from last month"
          />

          <StatCard
            title="Monthly Attendance"
            value="90%"
            icon={UserCheck}
            trend="down"
            description="-1% from last month"
          />
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <AttendanceOverview />
          <EmployeeChart />
        </div>

    </main>
  )
}

export default AdminDashboard