import type { ContactChannel } from "@/data/portfolio";

interface ContactChannelsProps {
  channels: ContactChannel[];
}

export default function ContactChannels({ channels }: ContactChannelsProps) {
  return (
    <div className="direct-channels-list">
      {channels.map((channel) => (
        <a
          key={channel.label}
          href={channel.href}
          target={channel.external ? "_blank" : undefined}
          rel={channel.external ? "noopener noreferrer" : undefined}
          className="channel-row"
        >
          <span className="channel-label">{channel.label}</span>
          <span className="channel-val">{channel.value}</span>
        </a>
      ))}
    </div>
  );
}
