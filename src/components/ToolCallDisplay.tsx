import { ToolCall } from '../App';
import { Terminal, CheckCircle2, AlertCircle, FileText, BarChart } from 'lucide-react';
import { Badge } from './ui/badge';

interface ToolCallDisplayProps {
  toolCall: ToolCall;
}

export function ToolCallDisplay({ toolCall }: ToolCallDisplayProps) {
  return (
    <div className="space-y-3">
      {/* Tool Execution Box */}
      <div className="border border-gray-200 dark:border-[#4D4D4D] bg-white dark:bg-[#3D3D3D] rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center flex-shrink-0">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-900 dark:text-white">{toolCall.name}</span>
              {toolCall.result && (
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
              )}
            </div>
            
            {/* Parameters */}
            <div className="space-y-2">
              {Object.entries(toolCall.parameters).map(([key, value]) => (
                <div key={key} className="flex items-start gap-3 text-sm">
                  <span className="text-purple-600 flex-shrink-0">{key}:</span>
                  <span className="text-gray-600 dark:text-[#B0B0B0]">
                    {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                  </span>
                </div>
              ))}
            </div>

            {/* Result Status */}
            {toolCall.result && (
              <div className="mt-3 flex items-center gap-2 text-sm text-purple-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>{toolCall.result}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Result Data Display */}
      {toolCall.resultData && <ResultDisplay data={toolCall.resultData} />}
    </div>
  );
}

interface ResultDisplayProps {
  data: any;
}

function ResultDisplay({ data }: ResultDisplayProps) {
  if (data.type === 'issues') {
    return (
      <div className="space-y-2">
        {data.items.map((issue: any) => (
          <IssueCard key={issue.key} issue={issue} />
        ))}
      </div>
    );
  }

  if (data.type === 'update') {
    return <UpdateResult data={data.issue} />;
  }

  if (data.type === 'create') {
    return <CreateResult data={data.issue} />;
  }

  if (data.type === 'analysis') {
    return <AnalysisResult data={data.summary} />;
  }

  return null;
}

function IssueCard({ issue }: { issue: any }) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Bug':
        return 'bg-red-500';
      case 'Story':
        return 'bg-green-500';
      case 'Task':
        return 'bg-blue-500';
      default:
        return 'bg-purple-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400';
      case 'Medium':
        return 'border-orange-300 dark:border-orange-700 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400';
      case 'Low':
        return 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/30 text-gray-700 dark:text-gray-400';
      default:
        return 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/30 text-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="border border-gray-200 dark:border-[#4D4D4D] bg-white dark:bg-[#3D3D3D] rounded-xl p-4 hover:border-purple-300 dark:hover:border-purple-600 transition-colors">
      <div className="flex items-start gap-3">
        <div className={`w-1.5 h-1.5 rounded-full ${getTypeColor(issue.type)} mt-2`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{issue.key}</div>
              <div className="text-sm text-gray-900 dark:text-white">{issue.title}</div>
            </div>
            <Badge variant="outline" className={`text-xs ${getPriorityColor(issue.priority)}`}>
              {issue.priority}
            </Badge>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span>{issue.status}</span>
            {issue.assignee && (
              <>
                <span>•</span>
                <span>{issue.assignee}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function UpdateResult({ data }: { data: any }) {
  return (
    <div className="border border-gray-200 dark:border-[#4D4D4D] bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-xl p-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <div className="text-sm text-gray-900 dark:text-white mb-3">{data.key}: {data.title}</div>
          <div className="flex items-center gap-3 text-sm">
            <div className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300">
              {data.previousStatus}
            </div>
            <span className="text-gray-400 dark:text-gray-500">→</span>
            <div className="px-3 py-1 bg-purple-600 rounded-lg text-white">
              {data.newStatus}
            </div>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            Updated at {new Date(data.updatedAt).toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}

function CreateResult({ data }: { data: any }) {
  return (
    <div className="border border-gray-200 dark:border-[#4D4D4D] bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl p-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <div className="text-sm text-gray-900 dark:text-white mb-3">
            <span className="text-gray-500 dark:text-gray-400">{data.key}:</span> {data.title}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
              {data.type}
            </Badge>
            <Badge variant="outline" className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
              {data.status}
            </Badge>
            <Badge variant="outline" className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
              {data.priority}
            </Badge>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            Created at {new Date(data.createdAt).toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalysisResult({ data }: { data: any }) {
  return (
    <div className="border border-gray-200 dark:border-[#4D4D4D] bg-white dark:bg-[#3D3D3D] rounded-xl p-5">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center flex-shrink-0">
          <BarChart className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <div className="text-sm text-gray-900 dark:text-white mb-1">Backlog Analysis</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Total Issues: {data.totalIssues}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* By Status */}
        <div className="space-y-2">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">By Status</div>
          {Object.entries(data.byStatus).map(([status, count]) => (
            <div key={status} className="flex items-center justify-between text-sm">
              <span className="text-gray-700 dark:text-gray-300">{status}</span>
              <Badge variant="outline" className="bg-gray-50 dark:bg-gray-800">
                {String(count)}
              </Badge>
            </div>
          ))}
        </div>

        {/* By Priority */}
        <div className="space-y-2">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">By Priority</div>
          {Object.entries(data.byPriority).map(([priority, count]) => (
            <div key={priority} className="flex items-center justify-between text-sm">
              <span className="text-gray-700 dark:text-gray-300">{priority}</span>
              <Badge variant="outline" className="bg-gray-50 dark:bg-gray-800">
                {String(count)}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Top Issues */}
      {data.topIssues && data.topIssues.length > 0 && (
        <div className="pt-4 border-t border-gray-200 dark:border-[#4D4D4D]">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            <AlertCircle className="w-3 h-3 inline mr-1" />
            High Priority Items
          </div>
          <div className="space-y-2">
            {data.topIssues.map((issue: any) => (
              <div
                key={issue.key}
                className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg"
              >
                <div className="text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{issue.key}</span>
                  <span className="text-gray-900 dark:text-white ml-2">{issue.title}</span>
                </div>
                <Badge variant="outline" className="text-xs bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                  {issue.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
