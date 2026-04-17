"use client";

import {
  LayoutDashboard,
  Wrench,
  Package,
  Factory,
  ShoppingCart,
  DollarSign,
  Users,
  UserCog,
  BarChart3,
  Bell,
  Settings,
  ChevronsUpDown,
} from "lucide-react";
import clsx from "clsx";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}

const navItems: NavItem[] = [
  { label: "Painel", icon: <LayoutDashboard size={14} /> },
  { label: "Mecânica e manutenção", icon: <Wrench size={14} />, active: true },
  { label: "Almoxarifado", icon: <Package size={14} /> },
  { label: "Produção", icon: <Factory size={14} /> },
  { label: "Comercial", icon: <ShoppingCart size={14} /> },
  { label: "Financeiro", icon: <DollarSign size={14} /> },
  { label: "Departamento pessoal", icon: <Users size={14} /> },
  { label: "RH", icon: <UserCog size={14} /> },
  { label: "Apresentação e resultados", icon: <BarChart3 size={14} /> },
];

const systemItems: NavItem[] = [
  { label: "Notificações", icon: <Bell size={14} /> },
  { label: "Configurações", icon: <Settings size={14} /> },
];

export default function Sidebar() {
  return (
    <aside className="w-[200px] flex-shrink-0 flex flex-col bg-white border-r border-gray-200 h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-100">
        <div className="w-7 h-7 rounded-md bg-[#3d1f0a] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="white">
            <polygon points="8,1 15,5 15,11 8,15 1,11 1,5" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-gray-800 tracking-tight">
          Monitoro
        </span>
      </div>

      {/* Empresa selecionada */}
      <div className="px-3 py-2 border-b border-gray-100">
        <button className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md hover:bg-gray-50 text-left">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center text-[9px] font-bold text-orange-700">
              A
            </div>
            <span className="text-xs font-medium text-gray-700">Acert</span>
          </div>
          <ChevronsUpDown size={12} className="text-gray-400" />
        </button>
      </div>

      {/* Nav principal */}
      <nav className="flex-1 py-2 overflow-y-auto">
        <p className="px-4 pt-2 pb-1 text-[10px] font-medium text-gray-400 uppercase tracking-wider">
          Módulos
        </p>
        {navItems.map((item) => (
          <button
            key={item.label}
            className={clsx(
              "w-full flex items-center gap-2 px-4 py-1.5 text-xs transition-colors border-l-2",
              item.active
                ? "bg-orange-50 text-[#3d1f0a] font-medium border-l-[#3d1f0a]"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-700 border-transparent"
            )}
          >
            <span className={item.active ? "text-[#3d1f0a]" : "text-gray-400"}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}

        <p className="px-4 pt-4 pb-1 text-[10px] font-medium text-gray-400 uppercase tracking-wider">
          Sistema
        </p>
        {systemItems.map((item) => (
          <button
            key={item.label}
            className="w-full flex items-center gap-2 px-4 py-1.5 text-xs text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors border-l-2 border-transparent"
          >
            <span className="text-gray-400">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Usuário */}
      <div className="border-t border-gray-100 px-3 py-3">
        <button className="w-full flex items-center gap-2 p-1.5 rounded-md hover:bg-gray-50">
          <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-semibold text-blue-700 flex-shrink-0">
            JA
          </div>
          <div className="text-left min-w-0">
            <p className="text-xs font-medium text-gray-700 leading-tight truncate">
              João Augusto
            </p>
            <p className="text-[10px] text-gray-400 truncate">
              joaoaugusto280598@gmail.com
            </p>
          </div>
          <ChevronsUpDown size={12} className="text-gray-400 flex-shrink-0 ml-auto" />
        </button>
      </div>
    </aside>
  );
}
