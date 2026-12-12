import type { LucideIcon } from "lucide-react";
import { Router, Server } from "lucide-react";
import Image from "next/image";

type Tool = {
  name: string;
  logo?: string;
  icon?: LucideIcon;
};

const tools: Tool[] = [
  { name: "Cisco Packet Tracer", logo: "/tools/cisco.svg" },
  { name: "Wireshark", logo: "/tools/wireshark.svg" },
  { name: "Cisco IOS", icon: Router },
  { name: "Linux", logo: "/tools/linux.svg" },
  { name: "Windows Server", icon: Server },
  { name: "Git", logo: "/tools/git.svg" },
  { name: "GitHub", logo: "/tools/github.svg" },
  { name: "MySQL", logo: "/tools/mysql.svg" },
];

function ToolRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={hidden || undefined}
    >
      {tools.map((tool) => (
        <li key={tool.name} className="flex items-center gap-2.5">
          {tool.logo ? (
            <Image
              src={tool.logo}
              alt=""
              width={22}
              height={22}
              className="size-[22px] opacity-90"
            />
          ) : tool.icon ? (
            <tool.icon className="size-[22px] text-sky-400" aria-hidden="true" />
          ) : null}
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
            {tool.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ToolMarquee() {
  return (
    <div className="marquee relative flex-1 overflow-hidden">
      <div className="marquee-track flex w-max">
        <ToolRow />
        <ToolRow hidden />
      </div>
    </div>
  );
}
