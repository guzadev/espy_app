import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Category } from '@/types/todo';

const CATEGORY_ICONS = ['📝', '💼', '🎨', '🏠', '💪', '🎯', '📚', '🛒', '💡', '🎮', '🎵', '✈️', '🍔', '💰', '🔧', '📱'];
const CATEGORY_COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#EC4899', '#84CC16',
  '#F97316', '#14B8A6', '#6366F1', '#A855F7', '#EAB308', '#22C55E', '#F43F5E', '#0EA5E9'
];

interface CategoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: 'create' | 'edit';
  category?: Category; // required when mode === 'edit'
  theme?: 'clean' | 'retro';
  onSave: (name: string, color: string, icon: string) => void;
  defaultColorIndex?: number; // used to pick default color when creating
}

const CategoryModal: React.FC<CategoryModalProps> = ({
  open,
  onOpenChange,
  mode,
  category,
  theme = 'clean',
  onSave,
  defaultColorIndex = 0,
}) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('📝');
  const [color, setColor] = useState(CATEGORY_COLORS[0]);

  // Sync state when modal opens or category changes
  useEffect(() => {
    if (open) {
      if (mode === 'edit' && category) {
        setName(category.name);
        setIcon(category.icon);
        setColor(category.color);
      } else {
        setName('');
        setIcon('📝');
        setColor(CATEGORY_COLORS[defaultColorIndex % CATEGORY_COLORS.length]);
      }
    }
  }, [open, mode, category, defaultColorIndex]);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave(name.trim(), color, icon);
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={
          theme === 'retro'
            ? 'sm:max-w-[500px] bg-white dark:bg-gray-900 border-2 border-black dark:border-white rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,0.3)] dark:shadow-[8px_8px_0_0_rgba(255,255,255,0.2)]'
            : 'sm:max-w-[500px]'
        }
      >
        <DialogHeader>
          <DialogTitle
            className={
              theme === 'retro'
                ? 'text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2'
                : ''
            }
          >
            {theme === 'retro' && <Plus className="w-6 h-6" />}
            {mode === 'create' ? 'Create New Category' : 'Edit Category'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {/* Category Name */}
          <div
            className={
              theme === 'retro'
                ? 'bg-[#fff3b0] dark:bg-[#ffd700]/20 border-2 border-black dark:border-white rounded-xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,0.1)] space-y-2'
                : 'space-y-2'
            }
          >
            <label className={theme === 'retro' ? 'text-sm font-black text-gray-900 dark:text-gray-100' : 'text-sm font-medium'}>
              Category Name
            </label>
            <Input
              placeholder="e.g., Work, Personal, Fitness"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              className={
                theme === 'retro'
                  ? 'border-2 border-black dark:border-white rounded-lg bg-white dark:bg-gray-800 font-bold focus:shadow-[3px_3px_0_0_rgba(0,0,0,0.3)] h-11'
                  : ''
              }
              autoFocus
            />
          </div>

          {/* Icon Selection */}
          <div
            className={
              theme === 'retro'
                ? 'bg-[#d4f1ff] dark:bg-[#00d4ff]/20 border-2 border-black dark:border-white rounded-xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,0.1)] space-y-3'
                : 'space-y-2'
            }
          >
            <label className={theme === 'retro' ? 'text-sm font-black text-gray-900 dark:text-gray-100' : 'text-sm font-medium'}>
              Icon
            </label>
            <div className="grid grid-cols-8 gap-2">
              {CATEGORY_ICONS.map((ic) => (
                <button
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={
                    theme === 'retro'
                      ? `w-10 h-10 text-lg rounded-lg border-2 transition-all ${
                          icon === ic
                            ? 'border-black dark:border-white bg-black dark:bg-white shadow-[3px_3px_0_0_rgba(0,0,0,0.3)]'
                            : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-black dark:hover:border-white'
                        }`
                      : `w-9 h-9 text-base rounded border transition-colors ${
                          icon === ic
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                            : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50 dark:border-gray-600 dark:hover:border-gray-400'
                        }`
                  }
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div
            className={
              theme === 'retro'
                ? 'bg-[#ffd4f4] dark:bg-[#ff69b4]/20 border-2 border-black dark:border-white rounded-xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,0.1)] space-y-3'
                : 'space-y-2'
            }
          >
            <div className="flex items-center gap-3">
              <label className={theme === 'retro' ? 'text-sm font-black text-gray-900 dark:text-gray-100' : 'text-sm font-medium'}>
                Color
              </label>
              {/* Preview */}
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: color }}
              >
                {icon} {name || 'Preview'}
              </span>
            </div>
            <div className="grid grid-cols-8 gap-2">
              {CATEGORY_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={
                    theme === 'retro'
                      ? `w-10 h-10 rounded-lg border-2 transition-all ${
                          color === c
                            ? 'border-black dark:border-white shadow-[3px_3px_0_0_rgba(0,0,0,0.3)] scale-110'
                            : 'border-gray-300 dark:border-gray-600 hover:border-black dark:hover:border-white hover:scale-105'
                        }`
                      : `w-9 h-9 rounded border-2 transition-transform hover:scale-110 ${
                          color === c ? 'border-gray-800 dark:border-white shadow-sm' : 'border-gray-200 dark:border-gray-600'
                        }`
                  }
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              onClick={handleSave}
              disabled={!name.trim()}
              className={
                theme === 'retro'
                  ? 'flex-1 bg-[#96f2d7] dark:bg-teal-600 hover:bg-[#96f2d7] dark:hover:bg-teal-600 text-gray-900 dark:text-gray-100 border-2 border-black dark:border-gray-600 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,0.15)] hover:shadow-[5px_5px_0_0_rgba(0,0,0,0.2)] hover:translate-y-[-1px] transition-all font-black h-11 disabled:opacity-50 disabled:cursor-not-allowed'
                  : 'flex-1'
              }
            >
              {mode === 'create' ? 'Create Category' : 'Save Changes'}
            </Button>
            <Button
              variant="outline"
              onClick={handleCancel}
              className={
                theme === 'retro'
                  ? 'px-6 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-black dark:border-white rounded-xl font-bold h-11 hover:bg-gray-100 dark:hover:bg-gray-700'
                  : ''
              }
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CategoryModal;
export { CATEGORY_ICONS, CATEGORY_COLORS };
