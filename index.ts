/* =============================================================
   NutriGuide Home — Dashboard Overview
   Design: Organic Wellness, Forest Green + Cream + Terracotta
   ============================================================= */

import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { useNutrition } from '@/contexts/NutritionContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Calculator, UtensilsCrossed, BarChart3, ArrowRight,
  Flame, Dumbbell, Wheat, Droplets, TrendingUp, AlertCircle
} from 'lucide-react';
import { todayStr, formatDateThai, ACTIVITY_LEVELS, GOAL_OPTIONS } from '@/lib/nutrition';

const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663464905807/SKGjCyz83joaMHWhyRD3eZ/hero-nutrition-QkpWNXwZWmFuXswcYxL5bz.webp';
const FOOD_BOWL_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663464905807/SKGjCyz83joaMHWhyRD3eZ/food-bowl-ijXX67qyMuXAZ9gj2nVsFY.webp';

function StatCard({ label, value, unit, icon: Icon, color }: {
  label: string; value: string | number; unit: string;
  icon: React.ComponentType<{ className?: string }>; color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-xs text-muted-foreground font-medium">{unit}</span>
      </div>
      <div className="font-mono-data text-2xl font-bold text-foreground">{value}</div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </motion.div>
  );
}

function QuickActionCard({ title, desc, icon: Icon, href, color }: {
  title: string; desc: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string; color: string;
}) {
  const [, navigate] = useLocation();
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => navigate(href)}
      className="bg-card rounded-xl border border-border p-5 cursor-pointer hover:shadow-md transition-all group"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-foreground">{title}</div>
          <div className="text-sm text-muted-foreground mt-0.5">{desc}</div>
        </div>
        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all flex-shrink-0" />
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [, navigate] = useLocation();
  const { result, profile, getDayLog } = useNutrition();
  const todayLog = getDayLog(todayStr());
  const caloriesLeft = result ? Math.max(0, result.targetCalories - todayLog.totalCalories) : 0;
  const caloriesPct = result ? Math.min(100, (todayLog.totalCalories / result.targetCalories) * 100) : 0;

  return (
    <Layout>
      {/* Hero Section */}
      {!result ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative rounded-2xl overflow-hidden mb-8 min-h-[320px] lg:min-h-[380px]"
        >
          <img
            src={HERO_IMAGE}
            alt="Healthy Foods"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.22_0.06_145/0.85)] via-[oklch(0.22_0.06_145/0.60)] to-transparent" />
          <div className="relative z-10 p-8 lg:p-12 flex flex-col justify-center h-full min-h-[320px]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 bg-[oklch(0.56_0.12_42/0.9)] text-white text-xs font-medium px-3 py-1.5 rounded-full mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                ระบบแนะนำโภชนาการส่วนบุคคล
              </div>
              <h1 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                เริ่มต้นดูแล<br />
                <span className="text-[oklch(0.85_0.08_85)]">สุขภาพของคุณ</span>
              </h1>
              <p className="text-[oklch(0.85_0.03_145)] text-base lg:text-lg mb-6 max-w-md">
                คำนวณ BMI, BMR, TDEE และรับคำแนะนำเมนูอาหารจาก AI ที่ปรับแต่งเฉพาะสำหรับคุณ
              </p>
              <Button
                onClick={() => navigate('/calculate')}
                className="bg-[oklch(0.56_0.12_42)] hover:bg-[oklch(0.50_0.12_42)] text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                เริ่มคำนวณโภชนาการ
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        /* Dashboard when profile exists */
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                สวัสดี! 👋
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {formatDateThai(todayStr())}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/calculate')}
              className="text-xs"
            >
              อัปเดตข้อมูล
            </Button>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      {result && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="BMI" value={result.bmi} unit={result.bmiLabel} icon={TrendingUp} color="bg-[oklch(0.28_0.08_145)]" />
          <StatCard label="แคลอรี่เป้าหมาย" value={result.targetCalories.toLocaleString()} unit="kcal/วัน" icon={Flame} color="bg-[oklch(0.56_0.12_42)]" />
          <StatCard label="โปรตีน" value={result.protein} unit="g/วัน" icon={Dumbbell} color="bg-[oklch(0.45_0.10_200)]" />
          <StatCard label="คาร์โบไฮเดรต" value={result.carbs} unit="g/วัน" icon={Wheat} color="bg-[oklch(0.65_0.10_85)]" />
        </div>
      )}

      {/* Today's Progress */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-xl border border-border p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-foreground">ความคืบหน้าวันนี้</h2>
            <Button variant="outline" size="sm" onClick={() => navigate('/food-log')} className="text-xs">
              บันทึกอาหาร
            </Button>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-muted-foreground">แคลอรี่ที่รับประทาน</span>
                <span className="font-mono-data font-medium text-foreground">
                  {todayLog.totalCalories.toLocaleString()} / {result.targetCalories.toLocaleString()} kcal
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${caloriesPct}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    caloriesPct > 100 ? 'bg-red-500' : caloriesPct > 80 ? 'bg-amber-500' : 'bg-[oklch(0.28_0.08_145)]'
                  }`}
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {[
              { label: 'โปรตีน', current: todayLog.totalProtein, target: result.protein, color: 'bg-blue-500' },
              { label: 'คาร์บ', current: todayLog.totalCarbs, target: result.carbs, color: 'bg-amber-500' },
              { label: 'ไขมัน', current: todayLog.totalFat, target: result.fat, color: 'bg-rose-500' },
            ].map(({ label, current, target, color }) => (
              <div key={label} className="text-center">
                <div className="text-xs text-muted-foreground mb-1">{label}</div>
                <div className="font-mono-data text-sm font-medium text-foreground">
                  {current}g <span className="text-muted-foreground font-normal">/ {target}g</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full mt-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${color}`}
                    style={{ width: `${Math.min(100, (current / target) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {caloriesLeft > 0 && (
            <div className="mt-4 p-3 bg-[oklch(0.95_0.025_85)] rounded-lg flex items-center gap-2">
              <Flame className="w-4 h-4 text-[oklch(0.56_0.12_42)] flex-shrink-0" />
              <span className="text-sm text-foreground">
                เหลืออีก <strong className="font-mono-data">{caloriesLeft.toLocaleString()}</strong> kcal สำหรับวันนี้
              </span>
            </div>
          )}
        </motion.div>
      )}

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">เมนูหลัก</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <QuickActionCard
            title="คำนวณโภชนาการ"
            desc="กรอกข้อมูลส่วนตัวและรับคำแนะนำจาก AI"
            icon={Calculator}
            href="/calculate"
            color="bg-[oklch(0.28_0.08_145)]"
          />
          <QuickActionCard
            title="บันทึกอาหารวันนี้"
            desc="บันทึกมื้ออาหารและติดตามสารอาหาร"
            icon={UtensilsCrossed}
            href="/food-log"
            color="bg-[oklch(0.56_0.12_42)]"
          />
          <QuickActionCard
            title="รายงาน 7 วัน"
            desc="วิเคราะห์พฤติกรรมการกินและรับคำแนะนำ"
            icon={BarChart3}
            href="/report"
            color="bg-[oklch(0.45_0.10_200)]"
          />
          <QuickActionCard
            title="ตั้งค่า Webhook"
            desc="เชื่อมต่อ n8n สำหรับ AI recommendations"
            icon={AlertCircle}
            href="/settings"
            color="bg-[oklch(0.65_0.10_85)]"
          />
        </div>
      </div>

      {/* Profile Summary */}
      {profile && result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-display font-semibold text-foreground mb-3">ข้อมูลส่วนตัว</h3>
            <div className="space-y-2 text-sm">
              {[
                { label: 'เพศ', value: profile.gender === 'male' ? 'ชาย' : 'หญิง' },
                { label: 'อายุ', value: `${profile.age} ปี` },
                { label: 'น้ำหนัก / ส่วนสูง', value: `${profile.weight} kg / ${profile.height} cm` },
                { label: 'ระดับกิจกรรม', value: ACTIVITY_LEVELS[profile.activityLevel].label },
                { label: 'เป้าหมาย', value: GOAL_OPTIONS[profile.goal].label },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden min-h-[200px]">
            <img src={FOOD_BOWL_IMAGE} alt="Healthy Bowl" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.22_0.06_145/0.7)] to-transparent flex items-end p-5">
              <div>
                <div className="text-white font-display font-semibold text-lg">BMR ของคุณ</div>
                <div className="text-[oklch(0.85_0.08_85)] font-mono-data text-3xl font-bold">{result.bmr.toLocaleString()}</div>
                <div className="text-[oklch(0.75_0.04_145)] text-sm">kcal/วัน (ขณะพัก)</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </Layout>
  );
}
