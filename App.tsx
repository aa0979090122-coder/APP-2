import React, { useState, useEffect, useRef, useCallback, FC, SVGProps } from 'react';
import { Task, CategoryId, Category } from './types';
import { INITIAL_CATEGORIES, CATEGORY_ORDER, EmptyAll, ICON_LIBRARY, COLOR_PALETTES } from './constants';

const sampleTasks: Task[] = [
  { id: 1, text: '完成設計稿最終版本', category: 'work' },
  { id: 2, text: '閱讀第一章 React Hooks', category: 'study' },
  { id: 3, text: '晚上記得預約健身房', category: 'health' },
];

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></svg>
);


const useLongPress = (callback: () => void = () => {}, { delay = 500 } = {}) => {
    const timeout = useRef<ReturnType<typeof setTimeout>>();
    const events = {
        onMouseDown: () => {
            timeout.current = setTimeout(callback, delay);
        },
        onTouchStart: () => {
            timeout.current = setTimeout(callback, delay);
        },
        onMouseUp: () => {
            if (timeout.current) clearTimeout(timeout.current);
        },
        onMouseLeave: () => {
            if (timeout.current) clearTimeout(timeout.current);
        },
        onTouchEnd: () => {
            if (timeout.current) clearTimeout(timeout.current);
        },
    };
    return events;
};


// --- Sub-Components ---

type InputCardProps = {
  onAddTask: (text: string, category: CategoryId) => void;
  initialCategory: CategoryId;
  categories: Record<CategoryId, Category>;
};

const InputCard: React.FC<InputCardProps> = ({ onAddTask, initialCategory, categories }) => {
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(initialCategory);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [text]);

  const handleAddTask = () => {
    if (text.trim()) {
      onAddTask(text, selectedCategory);
      setText('');
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-24px shadow-soft p-4 md:p-5 space-y-3 border border-black/5">
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="寫下你剛想到的事吧（不用想太久 :3）"
        className="w-full bg-transparent text-deep-gray placeholder:text-mid-gray/80 text-base resize-none overflow-hidden focus:outline-none p-2 min-h-[56px] max-h-[120px]"
        rows={2}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {CATEGORY_ORDER.map(catId => {
            const category = categories[catId];
            const colorInfo = COLOR_PALETTES[category.colorId];
            const Icon = ICON_LIBRARY[category.iconId].component;
            const isSelected = selectedCategory === catId;
            return (
              <button
                key={catId}
                onClick={() => setSelectedCategory(catId)}
                className={`w-8 h-8 rounded-full transition-all duration-200 border-2 flex items-center justify-center ${isSelected ? `${colorInfo.colors.light} ${colorInfo.colors.deep} border-current scale-110` : `${colorInfo.colors.light} ${colorInfo.colors.deep} border-transparent opacity-60 hover:opacity-100`}`}
                aria-label={category.label}
              >
                <Icon className="w-5 h-5" />
              </button>
            );
          })}
        </div>
        <button
          onClick={handleAddTask}
          className="bg-strawberry text-white font-bold h-12 px-6 rounded-20px flex items-center gap-2 shadow-soft hover:shadow-soft-strong hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">快速加入</span>
        </button>
      </div>
    </div>
  );
};

type CategoryTabsProps = {
  activeCategory: CategoryId | 'all';
  onSelectCategory: (category: CategoryId | 'all') => void;
  onEditCategory: (category: CategoryId) => void;
  categories: Record<CategoryId, Category>;
};

const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeCategory, onSelectCategory, onEditCategory, categories }) => {
  return (
    <div className="flex gap-2 p-1 overflow-x-auto hide-scrollbar -mx-4 px-4">
      <button
        onClick={() => onSelectCategory('all')}
        className={`flex-shrink-0 px-4 py-2 text-sm font-bold rounded-full transition-all duration-300 ease-in-out ${activeCategory === 'all' ? `text-white bg-deep-gray shadow-md` : `text-mid-gray bg-white/60 hover:bg-white`}`}
      >
        全部
      </button>
      {CATEGORY_ORDER.map(catId => {
        const category = categories[catId];
        const colorInfo = COLOR_PALETTES[category.colorId];
        const isActive = activeCategory === catId;
        const longPressEvents = useLongPress(() => onEditCategory(catId));
        return (
          <button
            key={catId}
            onClick={() => onSelectCategory(catId)}
            {...longPressEvents}
            className={`flex-shrink-0 px-4 py-2 text-sm font-bold rounded-full transition-all duration-300 ease-in-out ${isActive ? colorInfo.tabClasses.active : colorInfo.tabClasses.inactive}`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
};

type TaskListProps = {
  tasks: Task[];
  activeCategory: CategoryId | 'all';
  categories: Record<CategoryId, Category>;
  onDeleteTask: (id: number) => void;
};

const TaskList: React.FC<TaskListProps> = ({ tasks, activeCategory, categories, onDeleteTask }) => {
  const filteredTasks = activeCategory === 'all' ? tasks : tasks.filter(task => task.category === activeCategory);

  if (tasks.length === 0 && activeCategory === 'all') {
     return (
      <div className="text-center py-10 px-4 flex flex-col items-center">
        <EmptyAll className="w-24 h-20 mb-4" />
        <p className="text-mid-gray">太棒了，所有事情都清空了！✨</p>
      </div>
    );
  }
  
  if (filteredTasks.length === 0) {
    const category = categories[activeCategory as CategoryId];
    const EmptyIllustration = category.emptyState.illustration;
    return (
      <div className="text-center py-10 px-4 flex flex-col items-center">
        <EmptyIllustration className="w-24 h-20 mb-4" />
        <p className="text-mid-gray whitespace-pre-line">{category.emptyState.text}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {filteredTasks.map(task => (
        <TaskCard key={task.id} task={task} categories={categories} onDelete={onDeleteTask} />
      ))}
    </div>
  );
};

type TaskCardProps = {
  task: Task;
  categories: Record<CategoryId, Category>;
  onDelete: (id: number) => void;
};

const TaskCard: React.FC<TaskCardProps> = ({ task, categories, onDelete }) => {
  const category = categories[task.category];
  const colorInfo = COLOR_PALETTES[category.colorId];
  const Icon = ICON_LIBRARY[category.iconId].component;

  const cardRef = useRef<HTMLDivElement>(null);
  const isPointerDown = useRef(false);
  const startX = useRef(0);
  const currentTranslateX = useRef(0);

  const SWIPE_THRESHOLD = -80;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    isPointerDown.current = true;
    if (cardRef.current) {
      cardRef.current.style.transition = 'none';
      cardRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current || !cardRef.current) return;
    
    const diff = e.clientX - startX.current;
    currentTranslateX.current = Math.min(0, diff); // Only allow left swipe
    cardRef.current.style.transform = `translateX(${currentTranslateX.current}px)`;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current || !cardRef.current) return;

    cardRef.current.releasePointerCapture(e.pointerId);
    isPointerDown.current = false;
    cardRef.current.style.transition = '';

    if (currentTranslateX.current < SWIPE_THRESHOLD) {
      cardRef.current.style.transform = `translateX(-110%)`;
      cardRef.current.style.opacity = '0';
      setTimeout(() => {
        onDelete(task.id);
      }, 300); // match animation duration
    } else {
      cardRef.current.style.transform = 'translateX(0px)';
    }
    currentTranslateX.current = 0;
  };


  return (
    <div className="bg-strawberry rounded-20px relative">
      <div className="absolute inset-y-0 right-0 flex items-center pr-6" aria-hidden="true">
        <TrashIcon className="w-5 h-5 text-white" />
      </div>
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`${colorInfo.colors.light} rounded-20px p-3.5 flex items-center gap-3 border ${colorInfo.colors.deep} border-opacity-30 relative touch-pan-y duration-300 ease-out`}
        style={{ transitionProperty: 'transform, opacity' }}
      >
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-white/50`}>
          <Icon className={`${colorInfo.colors.deep} w-5 h-5`} />
        </div>
        <p className="flex-grow text-sm text-deep-gray truncate leading-tight">{task.text}</p>
      </div>
    </div>
  );
};


type SnackbarProps = {
  message: string;
  onClose: () => void;
};

const Snackbar: React.FC<SnackbarProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-deep-gray text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg animate-fade-in-up">
      {message}
    </div>
  );
};

type CategoryEditModalProps = {
    category: Category;
    onClose: () => void;
    onSave: (id: CategoryId, updates: { label: string; colorId: string; iconId: string; }) => void;
};

const CategoryEditModal: React.FC<CategoryEditModalProps> = ({ category, onClose, onSave }) => {
    const [label, setLabel] = useState(category.label);
    const [colorId, setColorId] = useState(category.colorId);
    const [iconId, setIconId] = useState(category.iconId);

    const handleSave = () => {
        onSave(category.id, { label, colorId, iconId });
    };

    return (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" onClick={onClose}>
            <div className="bg-cream rounded-24px shadow-soft-strong w-full max-w-sm p-6 space-y-5" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-center text-deep-gray">編輯類別</h2>
                
                <div>
                    <label className="text-sm font-bold text-mid-gray mb-1.5 block">名稱</label>
                    <input type="text" value={label} onChange={e => setLabel(e.target.value)} className="w-full bg-white/80 border-2 border-light-gray rounded-xl p-2.5 focus:outline-none focus:border-sky-blue transition-colors" />
                </div>

                <div>
                    <label className="text-sm font-bold text-mid-gray mb-1.5 block">顏色</label>
                    <div className="grid grid-cols-4 gap-3">
                        {Object.values(COLOR_PALETTES).map(palette => (
                            <button
                                key={palette.id}
                                onClick={() => setColorId(palette.id)}
                                className={`h-12 rounded-xl transition-all duration-200 ease-in-out ${palette.tabClasses.active} ${colorId === palette.id ? 'ring-2 ring-offset-2 ring-sky-blue scale-110' : 'opacity-70 hover:opacity-100 hover:scale-105'}`}
                                aria-label={palette.label}
                            >
                                {/* No text, pure color swatch */}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="text-sm font-bold text-mid-gray mb-1.5 block">圖示</label>
                    <div className="grid grid-cols-5 gap-3">
                        {Object.values(ICON_LIBRARY).map(icon => {
                            const Icon = icon.component;
                            return (
                                <button key={icon.id} onClick={() => setIconId(icon.id)} className={`h-12 rounded-xl flex items-center justify-center transition-transform ${iconId === icon.id ? 'bg-sky-blue/20 ring-2 ring-sky-blue scale-105' : 'bg-white/70 hover:bg-white'}`}>
                                    <Icon className="w-6 h-6 text-deep-gray" />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button onClick={onClose} className="px-5 py-2.5 text-mid-gray font-bold rounded-xl hover:bg-black/5 transition-colors">取消</button>
                    <button onClick={handleSave} className="px-6 py-2.5 bg-strawberry text-white font-bold rounded-xl hover:brightness-105 transition-transform active:scale-95">儲存</button>
                </div>
            </div>
        </div>
    );
};

// --- Main App ---

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [categories, setCategories] = useState<Record<CategoryId, Category>>(INITIAL_CATEGORIES);
  const [activeViewCategory, setActiveViewCategory] = useState<CategoryId | 'all'>('all');
  const [initialTaskCategory, setInitialTaskCategory] = useState<CategoryId>('study');
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
  const [editingCategory, setEditingCategory] = useState<CategoryId | null>(null);

  const handleAddTask = useCallback((text: string, category: CategoryId) => {
    const newTask: Task = {
      id: Date.now(),
      text,
      category,
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
    setSnackbarMessage('已加入！你有在前進 ✨');
  }, []);

  const handleDeleteTask = useCallback((idToDelete: number) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== idToDelete));
    setSnackbarMessage('完成一項！太棒了 🗑️');
  }, []);
  
  const handleSaveCategory = useCallback((id: CategoryId, updates: { label: string, colorId: string, iconId: string }) => {
    setCategories(prev => ({
        ...prev,
        [id]: { ...prev[id], ...updates }
    }));
    setEditingCategory(null);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const category = params.get('category');
    if (category && CATEGORY_ORDER.includes(category as CategoryId)) {
      const catId = category as CategoryId;
      setInitialTaskCategory(catId);
      setActiveViewCategory(catId);
    }
  }, []);


  return (
    <main className="bg-cream min-h-screen text-deep-gray font-sans">
      <div className="container mx-auto max-w-2xl p-4 md:p-6 space-y-6">
        <header className="text-center py-4">
          <h1 className="text-2xl font-extrabold text-deep-gray">任務收件匣</h1>
          <p className="text-mid-gray mt-1">先記下來，晚點再說 (´∀｀)</p>
        </header>

        <InputCard onAddTask={handleAddTask} initialCategory={initialTaskCategory} categories={categories} />

        <div className="space-y-4">
          <CategoryTabs 
            activeCategory={activeViewCategory} 
            onSelectCategory={setActiveViewCategory} 
            onEditCategory={setEditingCategory}
            categories={categories}
          />
          <TaskList 
            tasks={tasks} 
            activeCategory={activeViewCategory} 
            categories={categories}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </div>

      {snackbarMessage && <Snackbar message={snackbarMessage} onClose={() => setSnackbarMessage(null)} />}
      {editingCategory && (
        <CategoryEditModal 
            category={categories[editingCategory]}
            onClose={() => setEditingCategory(null)}
            onSave={handleSaveCategory}
        />
      )}
      
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </main>
  );
}
