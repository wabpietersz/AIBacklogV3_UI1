import { ToolCall } from '../App';
import { ScrollArea } from './ui/scroll-area';
import { CheckCircle2, History, X } from 'lucide-react';

interface HistoryItem {
  id: string;
  timestamp: Date;
  toolCall: ToolCall;
}

interface HistoryPanelProps {
  history: HistoryItem[];
  isOpen: boolean;
  onClose: () => void;
}

export function HistoryPanel({ history, isOpen, onClose }: HistoryPanelProps) {
  return (
    <div
      className={`${
        isOpen ? 'w-96' : 'w-0'
      } transition-all duration-300 ease-in-out overflow-hidden border-l border-gray-200 dark:border-[#3D3D3D] bg-white dark:bg-[#2D2D2D] flex flex-col`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200 dark:border-[#3D3D3D]">
        <div className="flex items-center gap-3">
          <History className="w-5 h-5 text-purple-600" />
          <h2 className="text-gray-900 dark:text-white">Task History</h2>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-[#3D3D3D] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-gray-500 dark:text-[#808080]" />
        </button>
      </div>

      {/* History List */}
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-4">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <History className="w-12 h-12 text-gray-300 dark:text-[#4D4D4D] mx-auto mb-4" />
              <p className="text-gray-500 dark:text-[#808080] text-sm">No tasks completed yet</p>
            </div>
          ) : (
            history.map((item) => (
              <HistoryCard key={item.id} item={item} />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

interface HistoryCardProps {
  item: HistoryItem;
}

function HistoryCard({ item }: HistoryCardProps) {
  return (
    <div className="bg-gray-50 dark:bg-[#3D3D3D] rounded-xl p-4 border border-gray-200 dark:border-[#4D4D4D]">
      {/* Timestamp */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500 dark:text-[#808080]">
          {item.timestamp.toLocaleString([], {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
        <CheckCircle2 className="w-4 h-4 text-purple-600" />
      </div>

      {/* Tool Name */}
      <div className="mb-3">
        <div className="text-gray-900 dark:text-white text-sm mb-1">{item.toolCall.name}</div>
      </div>

      {/* Parameters */}
      <div className="space-y-1.5 mb-3">
        {Object.entries(item.toolCall.parameters).map(([key, value]) => (
          <div key={key} className="flex items-start gap-2 text-xs">
            <span className="text-purple-600 flex-shrink-0">{key}:</span>
            <span className="text-gray-600 dark:text-[#B0B0B0] truncate">
              {typeof value === 'object' ? JSON.stringify(value) : String(value)}
            </span>
          </div>
        ))}
      </div>

      {/* Result */}
      {item.toolCall.result && (
        <div className="p-2.5 bg-white dark:bg-[#2D2D2D] rounded-lg border border-gray-200 dark:border-[#4D4D4D]">
          <p className="text-xs text-gray-700 dark:text-[#B0B0B0] line-clamp-2">{item.toolCall.result}</p>
        </div>
      )}
    </div>
  );
}
