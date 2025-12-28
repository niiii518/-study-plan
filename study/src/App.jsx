import React, { useState } from 'react';

// 內嵌 SVG 圖標組件以確保預覽穩定性
const Icons = {
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  CheckCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  Target: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
  ),
  BookOpen: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  ),
  Code: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  ),
  Info: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
  )
};

const studyData = [
  {
    week: "Week 0",
    title: "Python 與 AI 工具鏈",
    start: "2025-12-28",
    end: "2025-12-30",
    color: "bg-slate-400",
    details: "環境建置、Big O 分析圖",
    status: "準備期",
    intensity: 1,
    focus: ["環境建置", "ChatGPT 指令練習"]
  },
  {
    week: "Week 1",
    title: "陣列結構與基礎運算",
    start: "2025-12-31",
    end: "2026-01-06",
    color: "bg-blue-500",
    details: "矩陣壓縮實作程式碼",
    status: "基礎期",
    intensity: 2,
    focus: ["稀疏矩陣", "記憶體連續性"]
  },
  {
    week: "Week 2",
    title: "串列結構 (Linked Lists)",
    start: "2026-01-07",
    end: "2026-01-13",
    color: "bg-indigo-500",
    details: "雙向串列實作與指標圖解",
    status: "轉折期",
    intensity: 3,
    focus: ["指標轉換", "音樂播放清單實作"]
  },
  {
    week: "Week 3",
    title: "堆疊與佇列的應用",
    start: "2026-01-14",
    end: "2026-01-20",
    color: "bg-purple-500",
    details: "遞迴追蹤表、瀏覽器模擬器",
    status: "寒假初期",
    intensity: 4,
    focus: ["中序轉後序", "河內塔遞迴"]
  },
  {
    week: "Week 4",
    title: "樹狀結構 (Tree Structures)",
    start: "2026-01-21",
    end: "2026-01-27",
    color: "bg-red-500",
    details: "二元搜尋樹實作、索引原理",
    status: "最高強度",
    intensity: 5,
    focus: ["BST 刪除邏輯", "B-Tree 索引概念"]
  },
  {
    week: "Week 5",
    title: "圖形結構 (Graph Structures)",
    start: "2026-01-28",
    end: "2026-02-03",
    color: "bg-orange-500",
    details: "最短路徑實作、捷運網分析",
    status: "高強度持續",
    intensity: 5,
    focus: ["Dijkstra 演算法", "BFS/DFS 遍歷"]
  },
  {
    week: "Week 6",
    title: "排序演算法效能競技",
    start: "2026-02-04",
    end: "2026-02-10",
    color: "bg-amber-500",
    details: "排序效能競賽 Benchmark",
    status: "春節前衝刺",
    intensity: 4,
    focus: ["Timsort 研究", "快速排序 vs 合併排序"]
  },
  {
    week: "Week 7",
    title: "搜尋演算法與雜湊",
    start: "2026-02-11",
    end: "2026-02-17",
    color: "bg-emerald-500",
    details: "Hash Collision 解決方案",
    status: "假期彈性",
    intensity: 2,
    focus: ["Chaining 實作", "密碼儲存應用"]
  },
  {
    week: "Week 8",
    title: "總結回顧與系統整合",
    start: "2026-02-18",
    end: "2026-02-24",
    color: "bg-cyan-500",
    details: "選課系統架構圖、總結報告",
    status: "收斂與產出",
    intensity: 3,
    focus: ["系統架構設計", "知識體系整合"]
  }
];

const App = () => {
  const [selectedWeek, setSelectedWeek] = useState(studyData[1]);

  const startDate = new Date("2025-12-28");
  const endDate = new Date("2026-02-24");
  const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
  
  const getPosition = (dateStr) => {
    const startOffset = (new Date(dateStr) - startDate) / (1000 * 60 * 60 * 24);
    return (startOffset / totalDays) * 100;
  };

  const getWidth = (start, end) => {
    const days = (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24) + 1;
    return (days / totalDays) * 100;
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <header className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Icons.Calendar />
                資管大三資料結構與演算法讀書計畫
              </h1>
              <p className="text-slate-500 mt-1">2025/12/28 - 2026/02/24 (寒假精實八週計畫)</p>
            </div>
            <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-full">
              <div className="flex items-center gap-2 text-sm font-medium">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>基礎</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>高強度</span>
              </div>
            </div>
          </div>
        </header>

        {/* Gantt Chart Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-lg">進度時間軸 (Gantt Chart)</h2>
            <div className="text-xs text-slate-400 italic">點擊進度條查看詳情</div>
          </div>
          
          <div className="p-6 overflow-x-auto">
            <div className="min-w-[800px] relative">
              {/* Timeline Grid Labels */}
              <div className="flex border-b border-slate-100 mb-4 pb-2 text-xs font-bold text-slate-400">
                <div className="w-1/4">學習主題</div>
                <div className="w-3/4 relative flex justify-between px-2">
                  <span>12/28</span>
                  <span>01/10</span>
                  <span>01/25</span>
                  <span>02/10</span>
                  <span>02/24</span>
                </div>
              </div>

              {/* Rows */}
              <div className="space-y-4">
                {studyData.map((item, idx) => (
                  <div key={idx} className="flex items-center group">
                    <div className="w-1/4 pr-4">
                      <div className="text-xs font-bold text-slate-400">{item.week}</div>
                      <div className="text-sm font-semibold truncate text-slate-700">{item.title}</div>
                    </div>
                    <div className="w-3/4 relative h-10 bg-slate-50 rounded-lg overflow-hidden group-hover:bg-slate-100 transition-colors">
                      <button
                        onClick={() => setSelectedWeek(item)}
                        className={`absolute top-2 h-6 rounded-full transition-all duration-300 hover:brightness-110 shadow-sm ${item.color} ${selectedWeek.week === item.week ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`}
                        style={{
                          left: `${getPosition(item.start)}%`,
                          width: `${getWidth(item.start, item.end)}%`
                        }}
                      >
                        <span className="sr-only">{item.title}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${selectedWeek.color} text-white shadow-md`}>
                  <Icons.BookOpen />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{selectedWeek.week} 專注領域</h3>
                  <h2 className="text-2xl font-bold text-slate-800">{selectedWeek.title}</h2>
                </div>
              </div>
              <div className="text-left md:text-right">
                <div className="text-sm font-bold text-slate-500 flex items-center gap-1 md:justify-end">
                  <Icons.Clock />
                  {selectedWeek.start} ~ {selectedWeek.end}
                </div>
                <div className="mt-1">
                   <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                    {selectedWeek.status}
                   </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t pt-6">
              <div className="space-y-4">
                <h4 className="flex items-center gap-2 font-bold text-slate-700 border-b pb-2">
                  <Icons.Target />
                  學習重點
                </h4>
                <ul className="space-y-3">
                  {selectedWeek.focus.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600">
                      <div className="mt-1 text-emerald-500 shrink-0">
                        <Icons.CheckCircle />
                      </div>
                      <span className="text-sm leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="flex items-center gap-2 font-bold text-slate-700 border-b pb-2">
                  <Icons.Code />
                  交付成果
                </h4>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-sm text-slate-600 font-medium">
                    {selectedWeek.details}
                  </p>
                </div>
                
                <div className="pt-2">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-2">強度指標</div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <div 
                        key={s} 
                        className={`h-2 w-full rounded-full ${s <= selectedWeek.intensity ? 'bg-orange-400' : 'bg-slate-200'}`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 opacity-80">
                <Icons.Info />
                <span className="text-sm font-medium tracking-wide">學習提示</span>
              </div>
              <h3 className="text-xl font-bold mb-4">人機協作思維</h3>
              <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                資管學生的價值在於「理解業務邏輯」並轉換為「高效結構」。請善用 ChatGPT 審查效能，而非僅僅生成程式碼。
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
              <div className="text-xs font-bold text-white/60 mb-2 uppercase">寒假大挑戰</div>
              <p className="text-sm font-semibold">
                Week 4 - 5 是強度最高峰，請確保每日至少有 4 小時專注學習。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;