"use client"

import { useState } from "react"
import { Search, Filter, Calendar, Download } from "lucide-react"
import { KPICard } from "./kpi-card"
import { ServiceTable } from "./service-table"

export function ServiceManagement() {
  const [dateRange, setDateRange] = useState("April 11 - April 24")

  return (
    <div className="p-8 space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Services</h1>
      </div>

      {/* Service Management Section */}
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Service Management</h2>
            <p className="text-gray-600 text-sm mt-1">Assign and manage mobile services, packages, and airtimes</p>
          </div>
          <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
            <span>+</span>
            Assign Services
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard title="Total Services" value="248" trend="-0.5%" trendType="down" icon="dollar" />
          <KPICard title="Active Services" value="200" trend="+1.0%" trendType="up" icon="cart" />
          <KPICard title="Expiring soon" value="25" trend="-0.5%" trendType="down" icon="dollar" />
          <KPICard title="Expired" value="11" trend="+10%" trendType="up" icon="cart" />
        </div>
      </div>

      {/* All Services Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">All Services</h3>
          <p className="text-gray-600 text-sm mt-1">View and manage all service assignments</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID, product, or others..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter size={18} />
            <span className="text-sm font-medium">Filters</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Calendar size={18} />
            <span className="text-sm font-medium">{dateRange}</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={18} />
            <span className="text-sm font-medium">Download</span>
          </button>
        </div>

        {/* Table */}
        <ServiceTable />
      </div>
    </div>
  )
}
