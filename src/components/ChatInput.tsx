import { useState, KeyboardEvent } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  showPromptStarters?: boolean;
}

const PROMPT_STARTERS = [
  {
    label: 'Search issues',
    prompt: 'Show me all high priority issues in the backlog',
  },
  {
    label: 'Update status',
    prompt: 'Update GCS-123 to In Progress',
  },
  {
    label: 'Create task',
    prompt: 'Create a new task for implementing user authentication',
  },
  {
    label: 'Analyze project',
    prompt: 'Give me a summary and analysis of the current backlog',
  },
];

export function ChatInput({ onSend, showPromptStarters = false }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePromptClick = (prompt: string) => {
    onSend(prompt);
  };

  return (
    <div className="space-y-4">
      {/* Prompt Starters */}
      {showPromptStarters && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Try asking:</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PROMPT_STARTERS.map((starter, index) => (
              <button
                key={index}
                onClick={() => handlePromptClick(starter.prompt)}
                className="px-4 py-3 text-left text-sm bg-white dark:bg-[#3D3D3D] border border-gray-200 dark:border-[#4D4D4D] rounded-xl hover:border-purple-600 dark:hover:border-purple-600 hover:shadow-sm transition-all group"
              >
                <div className="text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                  {starter.label}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                  {starter.prompt}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="flex gap-4 items-end">
        <div className="flex-1 relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about your backlog..."
            className="w-full resize-none min-h-[56px] max-h-[200px] px-6 py-4 bg-white dark:bg-[#3D3D3D] border border-gray-200 dark:border-[#4D4D4D] rounded-2xl text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#808080] focus:outline-none focus:border-purple-600 dark:focus:border-purple-600 transition-colors"
            rows={1}
          />
        </div>
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="h-14 w-14 rounded-full bg-purple-600 hover:bg-purple-700 flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
        >
          <Send className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
