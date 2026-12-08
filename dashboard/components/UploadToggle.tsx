'use client';

const META = {
  youtube: { label: 'YouTube', color: 'var(--yt)' },
  facebook: { label: 'Facebook', color: 'var(--fb)' },
} as const;

export function UploadToggle(props: {
  platform: 'youtube' | 'facebook';
  on: boolean;
  disabled?: boolean;
  busy?: boolean;
  onChange: (value: boolean) => void;
}) {
  const { platform, on, disabled, busy, onChange } = props;
  const m = META[platform];
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={`Uploaded to ${m.label}`}
      className={`toggle${busy ? ' busy' : ''}`}
      disabled={disabled}
      onClick={() => !busy && onChange(!on)}
      title={disabled ? 'Available once the episode is delivered' : on ? `Marked as uploaded on ${m.label}` : `Mark as uploaded on ${m.label}`}
    >
      <span className="lbl"><span className="dot" style={{ background: m.color }} />{m.label}</span>
      <span className={`sw${on ? ' on' : ''}`} aria-hidden="true" />
    </button>
  );
}
