import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
    LayoutDashboard,
    Users,
    Thermometer,
    UserPlus,
    LogOut,
    Activity,
    Stethoscope
} from 'lucide-react';
import { cn } from '../../lib/utils';

const Sidebar = () => {
    const { user, logout } = useAuth();

    if (!user) return null;

    const links = [
        {
            to: '/admin',
            label: 'Admin Dashboard',
            icon: LayoutDashboard,
            roles: ['admin']
        },
        {
            to: '/admin/admission',
            label: 'New Admission',
            icon: UserPlus,
            roles: ['admin']
        },
        {
            to: '/nurse',
            label: 'Nurse Dashboard',
            icon: Thermometer,
            roles: ['nurse']
        },
        {
            to: '/doctor',
            label: 'Doctor Dashboard',
            icon: Stethoscope,
            roles: ['doctor']
        },
        //  {
        //    to: '/patients',
        //    label: 'All Patients',
        //    icon: Users,
        //    roles: ['admin', 'doctor', 'nurse']
        //  }
    ];

    const allowedLinks = links.filter(link => link.roles.includes(user.role));

    return (
        <div className="h-screen w-64 bg-slate-900 text-white flex flex-col shadow-xl">
            <div className="p-6 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <Activity className="h-6 w-6 text-blue-400" />
                    <span className="font-bold text-lg tracking-tight">MediTrack</span>
                </div>
                <div className="mt-4 px-3 py-2 bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Logged in as</p>
                    <p className="font-medium text-sm truncate">{user.name}</p>
                    <p className="text-xs text-blue-400 capitalize">{user.role}</p>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {allowedLinks.map(link => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200",
                                isActive
                                    ? "bg-blue-600 text-white shadow-md"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )
                        }
                    >
                        <link.icon className="h-5 w-5" />
                        <span className="font-medium">{link.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
                >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
