
import React from "react";
import { Film, Home, Users } from "lucide-react";

const Sidebar: React.FC = () => {
  return (
    <div className="w-60 h-screen bg-gray-900 text-white p-4 flex flex-col rtl">
      <div className="mb-6 border-b border-gray-700 pb-4">
        <h1 className="text-xl font-bold  w-full text-right">استودیو</h1>
      </div>

      <nav className="flex flex-col gap-3">
        <a
          href="#"
          className="flex items-center justify-end gap-3 p-2 rounded-lg hover:bg-gray-700 transition"
        >
          <span className="text-sm w-full text-right">خانه</span>
          <Home size={18} />
        </a>
        <a
          href="#"
          className="flex items-center justify-end gap-3 p-2 rounded-lg hover:bg-gray-700 transition"
        >
          <span className="text-sm w-full text-right">پروژه‌ها</span>
          <Film size={18} />
        </a>
        <a
          href="#"
          className="flex items-center justify-end gap-3 p-2 rounded-lg hover:bg-gray-700 transition"
        >
          <span className="text-sm  w-full text-right">تیم</span>
          <Users size={18} />
        </a>
      </nav>
    </div>
  );
};

export default Sidebar;
