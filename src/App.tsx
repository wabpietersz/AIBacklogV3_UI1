import { useState, useEffect, useRef } from 'react';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { HistoryPanel } from './components/HistoryPanel';
import { ThemeProvider, useTheme } from './components/ThemeProvider';
import { History, Moon, Sun } from 'lucide-react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  toolCalls?: ToolCall[];
  timestamp: Date;
}

export interface ToolCall {
  name: string;
  parameters: Record<string, any>;
  result?: string;
  resultData?: any; // Structured result data for display
}

export interface HistoryItem {
  id: string;
  timestamp: Date;
  toolCall: ToolCall;
}

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your GCS AI Backlog Assistant. I can help you manage your backlog, search issues, update statuses, create tasks, and analyze your project. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Update history when messages with successful tool calls are added
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (
      lastMessage &&
      lastMessage.role === 'assistant' &&
      lastMessage.toolCalls &&
      lastMessage.toolCalls.length > 0
    ) {
      const newHistoryItems = lastMessage.toolCalls
        .filter((tc) => tc.result) // Only add tool calls with results
        .map((tc) => ({
          id: `${lastMessage.id}-${tc.name}`,
          timestamp: lastMessage.timestamp,
          toolCall: tc,
        }));
      
      if (newHistoryItems.length > 0) {
        setHistory((prev) => [...newHistoryItems, ...prev]);
      }
    }
  }, [messages]);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response with tool calls
    setTimeout(() => {
      const assistantMessage = generateAIResponse(content);
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const generateAIResponse = (userInput: string): Message => {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('search') || lowerInput.includes('find') || lowerInput.includes('show')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I found 3 issues related to your search. Here are the matching items from the backlog.",
        toolCalls: [
          {
            name: 'search_jira_issues',
            parameters: {
              query: userInput,
              project: 'GCS',
              status: 'all',
            },
            result: 'Successfully retrieved 3 matching issues',
            resultData: {
              type: 'issues',
              items: [
                {
                  key: 'GCS-123',
                  title: 'Implement authentication flow',
                  type: 'Story',
                  status: 'In Progress',
                  priority: 'High',
                  assignee: 'Sarah Chen',
                },
                {
                  key: 'GCS-124',
                  title: 'Fix API rate limiting bug',
                  type: 'Bug',
                  status: 'To Do',
                  priority: 'High',
                  assignee: 'Mike Johnson',
                },
                {
                  key: 'GCS-125',
                  title: 'Design settings page UI',
                  type: 'Task',
                  status: 'In Review',
                  priority: 'Medium',
                  assignee: 'Emma Wilson',
                },
              ],
            },
          },
        ],
        timestamp: new Date(),
      };
    } else if (lowerInput.includes('update') || lowerInput.includes('change status')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I've updated the issue status for you.",
        toolCalls: [
          {
            name: 'update_jira_issue',
            parameters: {
              issueKey: 'GCS-123',
              status: 'In Progress',
            },
            result: 'Successfully updated issue status',
            resultData: {
              type: 'update',
              issue: {
                key: 'GCS-123',
                title: 'Implement authentication flow',
                previousStatus: 'To Do',
                newStatus: 'In Progress',
                updatedAt: new Date().toISOString(),
              },
            },
          },
        ],
        timestamp: new Date(),
      };
    } else if (lowerInput.includes('create') || lowerInput.includes('add')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I've created a new issue in your backlog.",
        toolCalls: [
          {
            name: 'create_jira_issue',
            parameters: {
              project: 'GCS',
              type: 'Task',
              title: 'New task from chat',
              priority: 'Medium',
            },
            result: 'Successfully created new issue',
            resultData: {
              type: 'create',
              issue: {
                key: 'GCS-130',
                title: 'New task from chat',
                type: 'Task',
                status: 'To Do',
                priority: 'Medium',
                createdAt: new Date().toISOString(),
              },
            },
          },
        ],
        timestamp: new Date(),
      };
    } else if (lowerInput.includes('summary') || lowerInput.includes('analyze')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Here's an analysis of your current backlog:\n\n• Total issues: 24\n• In Progress: 5\n• To Do: 15\n• Done: 4\n\nTop priority items need attention, especially GCS-123 and GCS-125 which are high priority.",
        toolCalls: [
          {
            name: 'analyze_backlog',
            parameters: {
              project: 'GCS',
              groupBy: 'status',
            },
            result: 'Analysis completed successfully',
            resultData: {
              type: 'analysis',
              summary: {
                totalIssues: 24,
                byStatus: {
                  'To Do': 15,
                  'In Progress': 5,
                  'In Review': 3,
                  'Done': 4,
                },
                byPriority: {
                  'High': 6,
                  'Medium': 12,
                  'Low': 6,
                },
                topIssues: [
                  {
                    key: 'GCS-123',
                    title: 'Implement authentication flow',
                    priority: 'High',
                    status: 'In Progress',
                  },
                  {
                    key: 'GCS-125',
                    title: 'Design settings page UI',
                    priority: 'High',
                    status: 'In Review',
                  },
                ],
              },
            },
          },
        ],
        timestamp: new Date(),
      };
    } else {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I can help you with various tasks:\n\n• Search and filter issues\n• Update issue statuses\n• Create new tasks or stories\n• Analyze backlog metrics\n• Assign tasks to team members\n\nWhat would you like to do?",
        timestamp: new Date(),
      };
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-[#2D2D2D] transition-colors">
      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-200 dark:border-[#3D3D3D]">
          <div>
            <h1 className="text-gray-900 dark:text-white">GCS AI Backlog Assistant</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-600 rounded-full" />
              <span className="text-sm text-purple-600">Online</span>
            </div>
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-[#3D3D3D] hover:bg-gray-200 dark:hover:bg-[#4D4D4D] flex items-center justify-center transition-colors"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-700" />
              ) : (
                <Sun className="w-5 h-5 text-gray-300" />
              )}
            </button>
            <button
              onClick={() => setHistoryOpen(!historyOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                historyOpen
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-[#3D3D3D] text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-[#4D4D4D]'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="text-sm">History</span>
              {history.length > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  historyOpen ? 'bg-purple-700 text-white' : 'bg-purple-600 text-white'
                }`}>
                  {history.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-8 py-8 bg-gray-50 dark:bg-[#2D2D2D]">
          <div className="max-w-4xl mx-auto space-y-8">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 dark:border-[#3D3D3D] bg-white dark:bg-[#2D2D2D] px-8 py-6">
          <div className="max-w-4xl mx-auto">
            <ChatInput onSend={handleSendMessage} showPromptStarters={messages.length === 1} />
          </div>
        </div>
      </div>

      {/* History Panel */}
      <HistoryPanel
        history={history}
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
