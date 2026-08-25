import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  UserSquare2, 
  BarChart3, 
  Settings, 
  Plus, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: BookOpen, label: 'Courses', path: '/courses' },
    { icon: Users, label: 'Students', path: '/students' },
    { icon: UserSquare2, label: 'Instructors', path: '/instructors' },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const bottomItems = [
    { icon: HelpCircle, label: 'Help Center', path: '/help' },
    { icon: LogOut, label: 'Sign Out', path: '/logout' },
  ];

  return (
    <nav className="hidden md:flex flex-col h-screen w-[280px] fixed left-0 top-0 border-r border-secondary-container bg-surface-container-low">
      <div className="p-lg border-b border-secondary-container flex items-center gap-md h-16">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqdmXHcCvAhMk1F4OymtP1TzO6HD-5smQ9kRu-8Qws82R3yfIHhct4cuR2Z8Bstnoy7vLMQcjw2oYEesPj_BdlWtHBDNbXzcBpe8GH5LFG_ET-lgLXpndQlO4xdNFzlYb72dO3inzUCPZmr7gjrSGmNUg88P2xo6Wv1WAcvlzzK0BcqTz29KPvT3iC9QkK-YMvM1eSN7Cnwv7nO732QyxeqF71ET8lqdYq0m6scx8EXhApVUM3Jloih3GslaJU18FWaQ" alt="TeqCertify Logo" className="h-8 w-auto object-contain" />
      </div>
      <div className="flex-1 overflow-y-auto py-md px-md space-y-xs">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              twMerge(
                clsx(
                  "flex items-center gap-md px-lg py-md rounded-lg font-medium transition-all duration-200 ease-in-out",
                  isActive
                    ? "bg-secondary-container text-on-secondary-container"
                    : "text-secondary hover:bg-surface-container-high"
                )
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-body-sm text-body-sm">{item.label}</span>
          </NavLink>
        ))}
      </div>
      <div className="p-md border-t border-secondary-container space-y-xs">
        <button className="w-full bg-primary-container text-on-primary py-md px-lg rounded-lg font-body-sm text-body-sm font-medium hover:bg-primary transition-colors flex items-center justify-center gap-sm">
          <Plus className="w-5 h-5" />
          Create New Course
        </button>
        {bottomItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className="flex items-center gap-md px-lg py-md text-secondary hover:bg-surface-container-high transition-colors transition-all duration-200 ease-in-out rounded-lg"
          >
            <item.icon className="w-5 h-5" />
            <span className="font-body-sm text-body-sm">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
