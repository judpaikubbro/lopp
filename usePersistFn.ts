/* =============================================================
   NutriGuide Sidebar — Fixed left navigation
   Design: Forest Green background, Cream text, Terracotta accents
   ============================================================= */

import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  Calculator, 
  UtensilsCrossed, 
  BarChart3, 
  Settings,
  Leaf,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/',          label: 'ภาพรวม',          icon: LayoutDashboard,  description: 'Dashboard หลัก' },
  { path: '/calculate', label: 'คำนวณโภชนาการ',   icon: Calculator,       description: 'BMI, BMR, TDEE' },
  { path: '/food-log',  label: 'บันทึกอาหาร',      icon: UtensilsCrossed,  description: 'Food Logger รายวัน' },
  { path: '/report',    label: 'รายงาน 7 วัน',     icon: BarChart3,        description: 'Weekly Analysis' },
  { path: '/settings',  label: 'ตั้งค่า',           icon: Settings,         description: 'Webhook & Config' },
];

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const [location] = useLocation();

  return (
    <aside className={cn(
      'fixed left-0 top-0 h-full w-64 flex flex-col z-30',
      'bg-[oklch(0.28_0.08_145)]',
      className
    )}>
      {/* Logo */}
      <div className="px-6 py-6 border-b border-[oklch(0.35_0.06_145)]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-[oklch(0.56_0.12_42)] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-[oklch(0.97_0.01_85)] text-lg leading-none">NutriGuide</div>
            <div className="text-[oklch(0.72_0.05_145)] text-xs mt-0.5">โภชนาการส่วนบุคคล</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          return (
            <Link key={item.path} href={item.path}>
              <div className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer',
                isActive
                  ? 'bg-[oklch(0.35_0.07_145)] text-[oklch(0.97_0.01_85)]'
                  : 'text-[oklch(0.80_0.04_145)] hover:bg-[oklch(0.32_0.07_145)] hover:text-[oklch(0.97_0.01_85)]'
              )}>
                <Icon className={cn(
                  'w-5 h-5 flex-shrink-0 transition-colors',
                  isActive ? 'text-[oklch(0.56_0.12_42)]' : 'text-[oklch(0.65_0.05_145)] group-hover:text-[oklch(0.72_0.05_145)]'
                )} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{item.label}</div>
                  <div className={cn(
                    'text-xs truncate transition-colors',
                    isActive ? 'text-[oklch(0.72_0.05_145)]' : 'text-[oklch(0.55_0.04_145)]'
                  )}>{item.description}</div>
                </div>
                {isActive && (
                  <ChevronRight className="w-4 h-4 text-[oklch(0.56_0.12_42)] flex-shrink-0" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-[oklch(0.35_0.06_145)]">
        <div className="text-[oklch(0.55_0.04_145)] text-xs text-center">
          <div className="font-medium text-[oklch(0.70_0.04_145)] mb-0.5">NutriGuide v1.0</div>
          <div>ระบบแนะนำโภชนาการส่วนบุคคล</div>
        </div>
      </div>
    </aside>
  );
}
