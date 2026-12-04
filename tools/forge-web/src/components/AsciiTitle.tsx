const terminalArt = "+------.\n| >_   |\n'------'";

export function AsciiTitle({ title, path }: { title: string; path: string }) {
  return (
    <header className="os-ascii-title">
      <pre aria-hidden="true">{terminalArt}</pre>
      <div>
        <p><code>{path}</code></p>
        <h1><span aria-hidden="true">[ </span>{title}<span aria-hidden="true"> ]</span></h1>
      </div>
    </header>
  );
}
