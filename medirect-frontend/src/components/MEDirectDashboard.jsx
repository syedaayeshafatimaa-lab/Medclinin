import React, { useState, useEffect } from 'react';
import { 
  Grid, Calendar, Clock, Users, Heart, Briefcase, MessageSquare, 
  User, FlaskConical, Pill, CreditCard, TrendingUp, LogOut, Menu, X
} from 'lucide-react';

const MEDirectDashboard = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Grid, color: 'bg-purple-600' },
    { id: 'appointments', label: 'Appointments', icon: Calendar, color: 'bg-gray-100' },
    { id: 'available-times', label: 'Available Times', icon: Clock, color: 'bg-gray-100' },
    { id: 'doctors', label: 'Doctors', icon: Users, color: 'bg-gray-100' },
    { id: 'patients', label: 'Patients', icon: Heart, color: 'bg-gray-100' },
    { id: 'services', label: 'Services', icon: Briefcase, color: 'bg-gray-100' },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare, color: 'bg-gray-100' },
    { id: 'doctor-profile', label: 'Doctor Profile', icon: User, color: 'bg-gray-100' },
    { id: 'labs-radiology', label: 'Labs & Radiology', icon: FlaskConical, color: 'bg-gray-100' },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill, color: 'bg-gray-100' },
    { id: 'financial', label: 'Financial Management', icon: CreditCard, color: 'bg-gray-100' },
    { id: 'marketing', label: 'Marketing Tools', icon: TrendingUp, color: 'bg-gray-100' },
  ];

  const statsCards = [
    { title: 'Total Patients', value: '1,234', change: '+12%', color: 'bg-blue-50 border-blue-200' },
    { title: "Today's Appointments", value: '28', change: '+5%', color: 'bg-green-50 border-green-200' },
    { title: 'Pending Reports', value: '15', change: '-3%', color: 'bg-yellow-50 border-yellow-200' },
    { title: 'Revenue This Month', value: '$45,678', change: '+18%', color: 'bg-purple-50 border-purple-200' }
  ];

  const recentAppointments = [
    { time: '09:00', patient: 'Ahmad Hassan', type: 'Consultation', status: 'Confirmed' },
    { time: '10:30', patient: 'Fatima Ali', type: 'Follow-up', status: 'In Progress' },
    { time: '14:00', patient: 'Omar Khaled', type: 'Check-up', status: 'Waiting' },
    { time: '15:30', patient: 'Layla Ahmed', type: 'Consultation', status: 'Confirmed' }
  ];

  const MenuItem = ({ item, isActive, onClick }) => (
    <button
      onClick={() => onClick(item.id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
        isActive 
          ? 'bg-purple-600 text-white' 
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      <item.icon size={20} />
      <span className="font-medium">{item.label}</span>
    </button>
  );

  const DashboardContent = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <div key={index} className={`p-6 rounded-lg border ${stat.color}`}>
            <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
            <div className="mt-2 flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              <p className={`ml-2 text-sm ${
                stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h2>
        <div className="space-y-4">
          {recentAppointments.map((appointment, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
              <div className="flex items-center space-x-4">
                <div className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-medium">
                  {appointment.time}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{appointment.patient}</p>
                  <p className="text-sm text-gray-600">{appointment.type}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                appointment.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                appointment.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {appointment.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Calendar className="h-8 w-8 text-purple-600 mb-2" />
            <p className="text-sm font-medium">New Appointment</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="h-8 w-8 text-blue-600 mb-2" />
            <p className="text-sm font-medium">Add Patient</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Pill className="h-8 w-8 text-green-600 mb-2" />
            <p className="text-sm font-medium">Prescribe</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FlaskConical className="h-8 w-8 text-orange-600 mb-2" />
            <p className="text-sm font-medium">Order Tests</p>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">MEDirect</h1>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg lg:shadow-none border-r border-gray-200 transition-transform duration-300 ease-in-out`}>
          
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">MEDirect</h1>
            </div>
          </div>

          {/* Menu Items */}
          <div className="p-4 space-y-2 flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            {menuItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                isActive={activeSection === item.id}
                onClick={setActiveSection}
              />
            ))}
          </div>

          {/* Doctor Profile */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                DS
              </div>
              <div>
                <p className="font-medium text-gray-900">Dr. Sarah Al-Rashid</p>
                <p className="text-sm text-gray-600">Cardiology Clinic</p>
              </div>
            </div>
            <button className="w-full flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-red-600 transition-colors">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Overlay for mobile */}
        {isMobileMenuOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 capitalize">
                {activeSection.replace('-', ' ')}
              </h1>
              <p className="text-gray-600">Manage your medical practice efficiently</p>
            </div>
            
            {activeSection === 'dashboard' ? (
              <DashboardContent />)
            : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {(() => {
                    const item = menuItems.find(item => item.id === activeSection);
                    const Icon = item ? item.icon : Grid;
                    return <Icon className="w-8 h-8 text-gray-600" />;
                  })()}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 capitalize">
                  {activeSection.replace('-', ' ')} Section
                </h3>
                <p className="text-gray-600">This section is under development.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MEDirectDashboard;