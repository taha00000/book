import { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  Settings,
  Plug,
  User,
  LogOut,
  ChevronDown,
  Bell,
  Menu,
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface VendorDashboardLayoutProps {
  currentScreen: string;
  vendorName: string;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export function VendorDashboardLayout({
  currentScreen,
  vendorName,
  onNavigate,
  onLogout,
  children,
}: VendorDashboardLayoutProps) {
  const [notifications] = useState([
    { id: 1, text: 'New booking from WhatsApp', unread: true },
    { id: 2, text: 'Google Sheets sync completed', unread: false },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const navigationItems = [
    { id: 'vendor-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'vendor-calendar', label: 'Calendar', icon: Calendar },
    { id: 'vendor-bookings', label: 'Bookings', icon: BookOpen },
    { id: 'vendor-integrations', label: 'Integrations', icon: Plug },
    { id: 'vendor-profile', label: 'Business Profile', icon: Settings },
  ];

  const getPageTitle = () => {
    switch (currentScreen) {
      case 'vendor-dashboard':
        return 'Dashboard';
      case 'vendor-calendar':
        return 'Calendar';
      case 'vendor-bookings':
        return 'Bookings';
      case 'vendor-integrations':
        return 'Integrations';
      case 'vendor-profile':
        return 'Business Profile';
      default:
        return 'Dashboard';
    }
  };

  const getPageDescription = () => {
    switch (currentScreen) {
      case 'vendor-dashboard':
        return 'Monitor your business performance and recent activity';
      case 'vendor-calendar':
        return 'View all bookings from all channels in one place';
      case 'vendor-bookings':
        return 'Manage and track all your bookings';
      case 'vendor-integrations':
        return 'Connect WhatsApp and Google Sheets for automated booking';
      case 'vendor-profile':
        return 'Update your business information and settings';
      default:
        return 'Manage your business';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Brand and Navigation */}
            <div className="flex items-center gap-8">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
                  B
                </div>
                <div>
                  <h1 className="text-xl font-bold">BookForMe</h1>
                  <p className="text-xs text-muted-foreground">Vendor Dashboard</p>
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="flex items-center gap-1">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentScreen === item.id;

                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? 'default' : 'ghost'}
                      className={`flex items-center gap-2 px-4 py-2 ${
                        isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-gray-100'
                      }`}
                      onClick={() => onNavigate(item.id)}
                    >
                      <Icon size={18} />
                      <span className="font-medium">{item.label}</span>
                    </Button>
                  );
                })}
              </nav>
            </div>

            {/* Right Side - Notifications & User Menu */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('notifications')}
                className="relative"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500">
                    {unreadCount}
                  </Badge>
                )}
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 px-3 py-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-indigo-100 text-indigo-600">
                        VE
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                      <p className="text-sm font-medium">{vendorName}</p>
                      <p className="text-xs text-muted-foreground">Vendor</p>
                    </div>
                    <ChevronDown size={14} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => onNavigate('vendor-profile')}>
                    <User size={16} className="mr-2" />
                    Business Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('vendor-profile')}>
                    <Settings size={16} className="mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="text-red-600 focus:text-red-700">
                    <LogOut size={16} className="mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div>
            <h2>{getPageTitle()}</h2>
            <p className="text-muted-foreground mt-1">{getPageDescription()}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-7xl mx-auto">{children}</div>
      </div>
    </div>
  );
}
