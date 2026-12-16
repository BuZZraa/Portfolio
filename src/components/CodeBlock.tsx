export function CodeBlock({ code }: { code: string }) {
  const lines = code.split("\n");

  return (
    <div className="font-mono text-sm py-4 overflow-x-auto">
      {lines.map((line, i) => {
        const match = line.match(/^(\s*(?:- )?)([\w-]+:)(.*)$/);

        return (
          <div key={i} className="flex">
            <span className="w-12 shrink-0 select-none text-right pr-4 text-white/30 border-r border-white/11">
              {i + 1}
            </span>

            <span className="pl-6 whitespace-pre text-[#D4FF3F]">
              {match ? (
                <>
                  {match[1]}
                  <span className="text-purple-300">{match[2]}</span>
                  {match[3]}
                </>
              ) : (
                line || " " 
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}