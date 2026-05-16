import { BellIcon, MoreIcon, ShareIcon, LockIcon, SparkIcon } from "./icons";

type Track = { id: string; name: string; level: number; unlocked: boolean };

type Profile = {
  displayName: string;
  initial: string;
  location: string;
  bio: string;
  personality: {
    number: string;
    name: string;
    tagline: string;
    traits: string[];
    takenAt: string;
  };
  tracks: Track[];
};

export function Dashboard({ profile }: { profile: Profile }) {
  return (
    <div className="px-6 pb-10 text-ink">
      <StatusBar />
      <Header />
      <ProfileHeader
        displayName={profile.displayName}
        initial={profile.initial}
        location={profile.location}
      />
      <BioCard bio={profile.bio} />
      <SectionLabel>Your Personality Type</SectionLabel>
      <PersonalityCard personality={profile.personality} />
      <div className="mt-8 mb-3 flex items-baseline justify-between">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium">
          Your Growth Journey
        </p>
        <button className="text-xs text-ink-soft">see all →</button>
      </div>
      <TrackList tracks={profile.tracks} />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between pt-1 pb-4 text-[13px] font-semibold">
      <span>9:41</span>
      <div className="flex items-center gap-1 text-ink">
        <span>●●●</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="font-serif-italic text-2xl">Inner Circle</h1>
      <div className="flex items-center gap-2">
        <IconButton ariaLabel="Notifications">
          <BellIcon />
        </IconButton>
        <IconButton ariaLabel="Menu">
          <MoreIcon />
        </IconButton>
      </div>
    </div>
  );
}

function IconButton({
  children,
  ariaLabel,
}: {
  children: React.ReactNode;
  ariaLabel: string;
}) {
  return (
    <button
      aria-label={ariaLabel}
      className="h-9 w-9 rounded-full bg-white/60 ring-1 ring-hairline flex items-center justify-center text-ink-soft hover:bg-white transition"
    >
      {children}
    </button>
  );
}

function ProfileHeader({
  displayName,
  initial,
  location,
}: {
  displayName: string;
  initial: string;
  location: string;
}) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="relative">
        <div className="h-20 w-20 rounded-full bg-coral-soft ring-2 ring-coral/30 flex items-center justify-center">
          <span className="font-serif text-3xl text-ink">{initial}</span>
        </div>
      </div>
      <div>
        <h2 className="font-serif text-3xl leading-tight">{displayName}</h2>
        <p className="text-sm text-ink-soft mt-1">⌖ {location}</p>
      </div>
    </div>
  );
}

function BioCard({ bio }: { bio: string }) {
  return (
    <div className="bg-white/55 rounded-2xl px-5 py-4 ring-1 ring-hairline flex items-start justify-between gap-3 mb-8">
      <p className="font-serif-italic text-[17px] leading-snug text-ink-soft">
        <span className="text-ink-muted">“</span>
        {bio}
      </p>
      <button className="text-xs text-ink-muted shrink-0 mt-1">edit</button>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium mb-3">
      {children}
    </p>
  );
}

function PersonalityCard({
  personality,
}: {
  personality: Profile["personality"];
}) {
  return (
    <div className="relative rounded-[24px] overflow-hidden ring-1 ring-hairline bg-gradient-to-b from-mint-soft to-coral-soft/60">
      <div className="absolute top-5 right-5 grid grid-cols-5 gap-1.5 opacity-50">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-ink-soft" />
        ))}
      </div>
      <div className="p-6 pb-5">
        <div className="inline-flex items-center gap-2 bg-white/70 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          INNER CIRCLE TYPE · {personality.number}
        </div>
        <h3 className="font-serif text-[40px] leading-[1.05] mt-4">
          The
          <br />
          <span className="text-coral italic">{personality.name.replace(/^The\s+/, "")}</span>
        </h3>
        <p className="text-[15px] text-ink-soft mt-3 leading-relaxed max-w-[280px]">
          {personality.tagline}
        </p>
        <div className="flex flex-wrap gap-2 mt-5">
          {personality.traits.map((trait) => (
            <span
              key={trait}
              className="bg-white/70 ring-1 ring-hairline text-[13px] text-ink-soft rounded-full px-3 py-1"
            >
              {trait}
            </span>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-dashed border-ink/15 flex items-center justify-between">
          <p className="text-[13px] text-ink-soft">
            Taken {personality.takenAt} · <span className="underline">read full result →</span>
          </p>
          <button className="flex items-center gap-1.5 bg-ink text-paper rounded-full px-3.5 py-2 text-[13px] font-medium">
            <ShareIcon />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}

function TrackList({ tracks }: { tracks: Track[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </div>
  );
}

function TrackCard({ track }: { track: Track }) {
  return (
    <button className="bg-white/55 ring-1 ring-hairline rounded-2xl p-4 text-left hover:bg-white transition">
      <div className="flex items-start justify-between">
        <div
          className={`h-9 w-9 rounded-xl flex items-center justify-center ${
            track.unlocked ? "bg-coral-soft text-coral" : "bg-paper text-ink-muted"
          }`}
        >
          {track.unlocked ? <SparkIcon /> : <LockIcon />}
        </div>
        <span
          className={`text-[10px] font-semibold tracking-wider ${
            track.unlocked ? "text-coral" : "text-ink-muted"
          }`}
        >
          LVL {track.level}
        </span>
      </div>
      <p className="mt-6 text-[15px] font-medium">{track.name}</p>
    </button>
  );
}
