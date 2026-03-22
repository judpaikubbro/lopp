/* =============================================================
   NutriGuide — Conditions Combobox
   สำหรับเลือกหรือพิมพ์โรคประจำตัวเอง (Searchable + Creatable)
   ============================================================= */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, Plus } from 'lucide-react';
import { COMMON_CONDITIONS } from '@/lib/nutrition';

interface ConditionsComboboxProps {
  selected: string[];
  onChange: (conditions: string[]) => void;
}

export default function ConditionsCombobox({ selected, onChange }: ConditionsComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<string[]>(COMMON_CONDITIONS);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // ถ้าเลือก "ไม่มีโรคประจำตัว" ให้ลบตัวเลือกอื่น
  const handleSelect = (condition: string) => {
    if (condition === 'ไม่มีโรคประจำตัว') {
      onChange(['ไม่มีโรคประจำตัว']);
      setSearchInput('');
      setIsOpen(false);
      return;
    }

    const withoutNone = selected.filter(x => x !== 'ไม่มีโรคประจำตัว');
    const newSelected = withoutNone.includes(condition)
      ? withoutNone.filter(x => x !== condition)
      : [...withoutNone, condition];

    onChange(newSelected.length === 0 ? ['ไม่มีโรคประจำตัว'] : newSelected);
    setSearchInput('');
  };

  // เพิ่มโรคใหม่ที่พิมพ์เอง
  const handleAddCustom = () => {
    const trimmed = searchInput.trim();
    if (!trimmed) return;
    if (selected.includes(trimmed)) return; // ป้องกันซ้ำ

    const withoutNone = selected.filter(x => x !== 'ไม่มีโรคประจำตัว');
    onChange([...withoutNone, trimmed]);
    setSearchInput('');
    setIsOpen(false);
  };

  // ลบโรคที่เลือก
  const handleRemove = (condition: string) => {
    const newSelected = selected.filter(x => x !== condition);
    onChange(newSelected.length === 0 ? ['ไม่มีโรคประจำตัว'] : newSelected);
  };

  // Filter options ตามการค้นหา
  useEffect(() => {
    const query = searchInput.toLowerCase();
    const filtered = COMMON_CONDITIONS.filter(
      cond => cond.toLowerCase().includes(query) && !selected.includes(cond)
    );
    setFilteredOptions(filtered);
  }, [searchInput, selected]);

  // ปิด dropdown เมื่อคลิกนอก
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isCustomInput = searchInput.trim() && !COMMON_CONDITIONS.includes(searchInput.trim());

  return (
    <div ref={containerRef} className="relative">
      {/* Selected Tags */}
      <div className="mb-3 flex flex-wrap gap-2">
        {selected.map(condition => (
          <motion.div
            key={condition}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              condition === 'ไม่มีโรคประจำตัว'
                ? 'bg-green-100 text-green-800 border-green-300'
                : 'bg-[oklch(0.28_0.08_145)] text-white border-[oklch(0.28_0.08_145)]'
            }`}
          >
            <span>{condition}</span>
            {selected.length > 1 && (
              <button
                onClick={() => handleRemove(condition)}
                className="hover:opacity-70 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Combobox Input */}
      <div className="relative">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground cursor-pointer hover:border-[oklch(0.72_0.05_145)] transition-colors flex items-center justify-between"
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="ค้นหาหรือพิมพ์โรคประจำตัว..."
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            onClick={e => {
              e.stopPropagation();
              setIsOpen(true);
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' && isCustomInput) {
                e.preventDefault();
                handleAddCustom();
              }
            }}
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-card rounded-xl border border-border shadow-lg z-50 max-h-64 overflow-y-auto"
            >
              {/* Filtered Options */}
              {filteredOptions.length > 0 && (
                <div className="py-2">
                  {filteredOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => handleSelect(option)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2"
                    >
                      <div className="w-4 h-4 rounded border border-border flex items-center justify-center">
                        {selected.includes(option) && (
                          <div className="w-2 h-2 rounded-full bg-[oklch(0.28_0.08_145)]" />
                        )}
                      </div>
                      <span className="text-foreground">{option}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Custom Input Option */}
              {isCustomInput && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={handleAddCustom}
                  className="w-full px-4 py-2.5 text-left text-sm bg-[oklch(0.95_0.025_85)] hover:bg-[oklch(0.90_0.02_85)] transition-colors flex items-center gap-2 border-t border-border"
                >
                  <Plus className="w-4 h-4 text-[oklch(0.28_0.08_145)]" />
                  <span className="text-[oklch(0.28_0.08_145)] font-medium">
                    เพิ่ม: "{searchInput.trim()}"
                  </span>
                </motion.button>
              )}

              {/* Empty State */}
              {filteredOptions.length === 0 && !isCustomInput && (
                <div className="px-4 py-6 text-center text-sm text-muted-foreground">
                  ไม่พบโรคที่ค้นหา
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-muted-foreground mt-2">
        เลือกจากรายการหรือพิมพ์โรคประจำตัวของคุณเอง (กด Enter เพื่อเพิ่ม)
      </p>
    </div>
  );
}
