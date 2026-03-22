/* =============================================================
   NutriGuide — Nutrition Store Hook (localStorage)
   เก็บข้อมูลผู้ใช้, ผลการคำนวณ, และ Food Log ใน localStorage
   ============================================================= */

import { useState, useCallback, useEffect } from 'react';
import type { UserProfile, NutritionResult, FoodEntry, DayLog } from '@/lib/nutrition';
import { generateId, todayStr, getLast7Days } from '@/lib/nutrition';

const STORAGE_KEYS = {
  PROFILE: 'nutriguide_profile',
  RESULT: 'nutriguide_result',
  FOOD_LOG: 'nutriguide_food_log',
  WEBHOOK_URL: 'nutriguide_webhook_url',
};

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error('Failed to save to localStorage');
  }
}

export function useNutritionStore() {
  const [profile, setProfileState] = useState<UserProfile | null>(() =>
    loadFromStorage(STORAGE_KEYS.PROFILE, null)
  );

  const [result, setResultState] = useState<NutritionResult | null>(() =>
    loadFromStorage(STORAGE_KEYS.RESULT, null)
  );

  const [foodLog, setFoodLogState] = useState<Record<string, FoodEntry[]>>(() =>
    loadFromStorage(STORAGE_KEYS.FOOD_LOG, {})
  );

  const [webhookUrl, setWebhookUrlState] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.WEBHOOK_URL, '')
  );

  const saveProfile = useCallback((p: UserProfile) => {
    setProfileState(p);
    saveToStorage(STORAGE_KEYS.PROFILE, p);
  }, []);

  const saveResult = useCallback((r: NutritionResult) => {
    setResultState(r);
    saveToStorage(STORAGE_KEYS.RESULT, r);
  }, []);

  const saveWebhookUrl = useCallback((url: string) => {
    setWebhookUrlState(url);
    saveToStorage(STORAGE_KEYS.WEBHOOK_URL, url);
  }, []);

  const addFoodEntry = useCallback((entry: Omit<FoodEntry, 'id'>) => {
    const newEntry: FoodEntry = { ...entry, id: generateId() };
    setFoodLogState(prev => {
      const dateEntries = [...(prev[entry.date] || []), newEntry];
      const updated = { ...prev, [entry.date]: dateEntries };
      saveToStorage(STORAGE_KEYS.FOOD_LOG, updated);
      return updated;
    });
    return newEntry;
  }, []);

  const removeFoodEntry = useCallback((date: string, entryId: string) => {
    setFoodLogState(prev => {
      const dateEntries = (prev[date] || []).filter(e => e.id !== entryId);
      const updated = { ...prev, [date]: dateEntries };
      saveToStorage(STORAGE_KEYS.FOOD_LOG, updated);
      return updated;
    });
  }, []);

  const getDayLog = useCallback((date: string): DayLog => {
    const entries = foodLog[date] || [];
    return {
      date,
      entries,
      totalCalories: entries.reduce((s, e) => s + (e.calories || 0), 0),
      totalProtein:  entries.reduce((s, e) => s + (e.protein || 0), 0),
      totalCarbs:    entries.reduce((s, e) => s + (e.carbs || 0), 0),
      totalFat:      entries.reduce((s, e) => s + (e.fat || 0), 0),
    };
  }, [foodLog]);

  const getWeeklyLogs = useCallback((): DayLog[] => {
    return getLast7Days().map(date => getDayLog(date));
  }, [getDayLog]);

  const clearAll = useCallback(() => {
    setProfileState(null);
    setResultState(null);
    setFoodLogState({});
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  }, []);

  return {
    profile,
    result,
    foodLog,
    webhookUrl,
    saveProfile,
    saveResult,
    saveWebhookUrl,
    addFoodEntry,
    removeFoodEntry,
    getDayLog,
    getWeeklyLogs,
    clearAll,
    todayEntries: foodLog[todayStr()] || [],
  };
}
