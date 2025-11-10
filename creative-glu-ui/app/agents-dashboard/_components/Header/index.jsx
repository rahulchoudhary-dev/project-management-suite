import React from 'react';
import { Menu, LogOut } from 'lucide-react';
import companyImg from '../../../../Assests/2.png';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { clearCurrentUser, getCurrentUser } from '@/lib/auth';

const Header = (props) => {
  const { agentImage, handleSidebarToggle } = props;
  const router = useRouter();
  const user = getCurrentUser();

  const handlePMToolRedirect = () => {
    switch (user?.role?.slug) {
      case 'engineer':
        router.push('/engineer');
        break;

      case 'project-manager':
        router.push('/pm');
        break;

      case 'super-admin':
        router.push('/admin');
        break;

      default:
        router.push('/agents-dashboard');
        break;
    }
  };

  const handleLogout = () => {
    clearCurrentUser();
    window.location.href = '/login';
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black text-white flex items-center justify-between px-4 py-3 shadow-md border-b border-white-header">
      {/* Left side: Menu Icon + Company Logo */}
      <div className="flex items-center gap-3">
        <Menu className="w-6 h-6 cursor-pointer" onClick={handleSidebarToggle} />
        <div className="animate-slide-in-left">
          <a href="https://creativeglu.ai/">
            <Image
              src={companyImg}
              alt="creative-glu"
              width="150"
              className="transition-transform duration-300 hover:scale-105"
            />
          </a>
        </div>
      </div>

      {/* Right side: Profile Picture + PM Tool Button + Logout */}
      <div className="flex items-center gap-4">
        {agentImage && (
          <Image
            src={agentImage}
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover"
            width="150"
          />
        )}

        {/* PM Tool Button */}
        <button
          onClick={handlePMToolRedirect}
          className="bg-gray-800 px-3 py-1.5 cursor-pointer rounded-md text-sm hover:bg-gray-700 transition"
        >
          PM - Tool
        </button>

        {/* Logout Button */}
        <button onClick={handleLogout} className="text-white hover:text-gray-300 cursor-pointer">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
