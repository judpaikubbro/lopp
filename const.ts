/* =============================================================
   NutriGuide — Nutrition Calculation Utilities
   Formulas: Mifflin-St Jeor BMR, TDEE, BMI
   ============================================================= */

export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Goal = 'lose' | 'maintain' | 'gain';
export type BMICategory = 'underweight' | 'normal' | 'overweight' | 'obese';

export interface UserProfile {
  gender: Gender;
  age: number;
  weight: number;   // kg
  height: number;   // cm
  conditions: string[];
  activityLevel: ActivityLevel;
  goal: Goal;
}

export interface NutritionResult {
  bmi: number;
  bmiCategory: BMICategory;
  bmiLabel: string;
  bmr: number;
  tdee: number;
  targetCalories: number;
  protein: number;   // grams
  carbs: number;     // grams
  fat: number;       // grams
}

export interface FoodEntry {
  id: string;
  date: string;       // YYYY-MM-DD
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foodName: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  notes?: string;
}

export interface DayLog {
  date: string;
  entries: FoodEntry[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface WeeklyReport {
  startDate: string;
  endDate: string;
  days: DayLog[];
  averageCalories: number;
  averageProtein: number;
  averageCarbs: number;
  averageFat: number;
  targetCalories: number;
}

export const ACTIVITY_LEVELS: Record<ActivityLevel, { label: string; multiplier: number; description: string }> = {
  sedentary:    { label: 'นั่งทำงานเป็นหลัก',         multiplier: 1.2,  description: 'ไม่ออกกำลังกาย หรือออกน้อยมาก' },
  light:        { label: 'ออกกำลังกายเบา 1-3 วัน/สัปดาห์',  multiplier: 1.375, description: 'เดิน หรือออกกำลังกายเบาๆ' },
  moderate:     { label: 'ออกกำลังกายปานกลาง 3-5 วัน/สัปดาห์', multiplier: 1.55,  description: 'ออกกำลังกายระดับปานกลาง' },
  active:       { label: 'ออกกำลังกายหนัก 6-7 วัน/สัปดาห์',  multiplier: 1.725, description: 'ออกกำลังกายหนักเกือบทุกวัน' },
  very_active:  { label: 'นักกีฬา / งานหนักมาก',       multiplier: 1.9,  description: 'ออกกำลังกายหนักมาก หรืองานใช้แรงกาย' },
};

export const COMMON_CONDITIONS = [
  'เบาหวาน (Diabetes)',
  'ความดันโลหิตสูง (Hypertension)',
  'ไขมันในเลือดสูง (Hyperlipidemia)',
  'โรคไต (Kidney Disease)',
  'โรคหัวใจ (Heart Disease)',
  'ภูมิแพ้อาหาร (Food Allergy)',
  'โรคกระเพาะ (Gastritis)',
  'ไทรอยด์ (Thyroid)',
  'โรคเก๊าท์ (Gout)',
  'ไม่มีโรคประจำตัว',
];

export const GOAL_OPTIONS: Record<Goal, { label: string; description: string; calAdjust: number }> = {
  lose:     { label: 'ลดน้ำหนัก',    description: 'ลดแคลอรี่ 500 kcal/วัน', calAdjust: -500 },
  maintain: { label: 'รักษาน้ำหนัก', description: 'คงแคลอรี่ตาม TDEE',       calAdjust: 0 },
  gain:     { label: 'เพิ่มน้ำหนัก', description: 'เพิ่มแคลอรี่ 300 kcal/วัน', calAdjust: 300 },
};

/**
 * คำนวณ BMI
 */
export function calculateBMI(weight: number, height: number): number {
  const heightM = height / 100;
  return weight / (heightM * heightM);
}

/**
 * แปลผล BMI
 */
export function getBMICategory(bmi: number): { category: BMICategory; label: string; color: string } {
  if (bmi < 18.5) return { category: 'underweight', label: 'น้ำหนักน้อยกว่าเกณฑ์', color: 'text-blue-600' };
  if (bmi < 23)   return { category: 'normal',      label: 'น้ำหนักปกติ',           color: 'text-green-600' };
  if (bmi < 27.5) return { category: 'overweight',  label: 'น้ำหนักเกิน',           color: 'text-amber-600' };
  return              { category: 'obese',       label: 'อ้วน',                  color: 'text-red-600' };
}

/**
 * คำนวณ BMR ด้วยสูตร Mifflin-St Jeor
 * Male:   10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5
 * Female: 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161
 */
export function calculateBMR(gender: Gender, weight: number, height: number, age: number): number {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return gender === 'male' ? base + 5 : base - 161;
}

/**
 * คำนวณ TDEE (Total Daily Energy Expenditure)
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return bmr * ACTIVITY_LEVELS[activityLevel].multiplier;
}

/**
 * คำนวณแคลอรี่เป้าหมายตาม Goal
 */
export function calculateTargetCalories(tdee: number, goal: Goal): number {
  return Math.max(1200, tdee + GOAL_OPTIONS[goal].calAdjust);
}

/**
 * คำนวณสารอาหารหลัก (Macronutrients)
 */
export function calculateMacros(targetCalories: number, goal: Goal): { protein: number; carbs: number; fat: number } {
  // Protein: 30% for lose/gain, 25% for maintain
  const proteinPct = goal === 'maintain' ? 0.25 : 0.30;
  const fatPct = 0.25;
  const carbsPct = 1 - proteinPct - fatPct;

  return {
    protein: Math.round((targetCalories * proteinPct) / 4),  // 4 kcal/g
    carbs:   Math.round((targetCalories * carbsPct) / 4),    // 4 kcal/g
    fat:     Math.round((targetCalories * fatPct) / 9),      // 9 kcal/g
  };
}

/**
 * คำนวณทั้งหมดในครั้งเดียว
 */
export function calculateAll(profile: UserProfile): NutritionResult {
  const bmi = calculateBMI(profile.weight, profile.height);
  const { category, label } = getBMICategory(bmi);
  const bmr = calculateBMR(profile.gender, profile.weight, profile.height, profile.age);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const targetCalories = calculateTargetCalories(tdee, profile.goal);
  const macros = calculateMacros(targetCalories, profile.goal);

  return {
    bmi: Math.round(bmi * 10) / 10,
    bmiCategory: category,
    bmiLabel: label,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    ...macros,
  };
}

/**
 * สรุปข้อมูล Weekly Log
 */
export function summarizeWeeklyLog(days: DayLog[]): Omit<WeeklyReport, 'startDate' | 'endDate' | 'targetCalories'> {
  const validDays = days.filter(d => d.entries.length > 0);
  const count = validDays.length || 1;

  return {
    days,
    averageCalories: Math.round(validDays.reduce((s, d) => s + d.totalCalories, 0) / count),
    averageProtein:  Math.round(validDays.reduce((s, d) => s + d.totalProtein, 0) / count),
    averageCarbs:    Math.round(validDays.reduce((s, d) => s + d.totalCarbs, 0) / count),
    averageFat:      Math.round(validDays.reduce((s, d) => s + d.totalFat, 0) / count),
  };
}

/**
 * สร้าง ID แบบง่าย
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/**
 * Format วันที่เป็นภาษาไทย
 */
export function formatDateThai(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * Format วันที่สั้น
 */
export function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('th-TH', { month: 'short', day: 'numeric' });
}

/**
 * ดึง 7 วันล่าสุด
 */
export function getLast7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}

/**
 * วันนี้ในรูปแบบ YYYY-MM-DD
 */
export function todayStr(): string {
  return new Date().toISOString().split('T')[0];
}
