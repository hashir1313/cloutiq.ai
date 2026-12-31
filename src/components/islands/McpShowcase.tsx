import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { MCP_CLIENTS, MCP_EXAMPLE_CHAT, type McpClientId } from '@/data/samples';
import { ROUTES } from '@/data/site';
import { cn } from '@/lib/cn';

export default function McpShowcase() {
  const [clientId, setClientId] = useState<McpClientId>('claude');
  const [copied, setCopied] = useState(false);

  const current = MCP_CLIENTS.find((c) => c.id === clientId) ?? MCP_CLIENTS[0];

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(current.snippet).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Example Chat */}
      <div className="flex flex-col justify-between gap-5 rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-7">
        <div className="flex flex-col gap-3.5">
          <div className="ml-auto max-w-[90%] rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3.5 text-sm leading-relaxed text-[var(--ink)]">
            <span className="mb-1 block font-mono text-xs text-[var(--ink-dim)]">
              You
            </span>
            {MCP_EXAMPLE_CHAT.userPrompt}
          </div>

          <div className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-soft)] px-4 py-4 text-sm leading-relaxed text-[var(--ink)]">
            <span className="mb-1.5 block font-mono text-xs text-[var(--brand)]">
              Claude · Using CloutIQ MCP
            </span>
            <p className="text-[var(--ink-muted)]">{MCP_EXAMPLE_CHAT.assistantLead}</p>
            <p className="mt-3 rounded-xl bg-[var(--bg)] px-3.5 py-2.5 font-semibold text-[var(--ink)]">
              {MCP_EXAMPLE_CHAT.rewrittenHook}
            </p>
          </div>
        </div>

        <p className="font-mono text-xs text-[var(--ink-dim)]">{MCP_EXAMPLE_CHAT.disclaimer}</p>
      </div>

      {/* Platform Switcher & Copyable Config */}
      <div className="flex flex-col justify-between gap-5 rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-7">
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="AI client">
              {MCP_CLIENTS.map((client) => (
                <button
                  key={client.id}
                  type="button"
                  role="tab"
                  aria-selected={client.id === clientId}
                  onClick={() => setClientId(client.id)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                    client.id === clientId
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                      : 'border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  )}
                >
                  {client.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-outline px-3.5 py-1.5 text-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
            {current.snippet}
          </pre>

          <p className="mt-3 text-sm text-[var(--ink-muted)]">{current.note}</p>
        </div>

        <a
          href={ROUTES.integrations}
          data-cta="mcp-setup-guide"
          className="btn-ghost w-fit text-sm"
        >
          Full MCP setup guide
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
