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

/**
 * The compact switch of an Upload plan row (same look as a Short's uploaded switch), for one platform.
 * `subject` names what was uploaded, for the accessible label ("Episode uploaded to YouTube").
 */
export function MiniUploadToggle(props: {
  platform: 'youtube' | 'facebook';
  subject: string;
  /** Show the platform's colour dot: only needed to tell two switches apart. */
  showDot?: boolean;
  on: boolean;
  disabled?: boolean;
  busy?: boolean;
  onChange: (value: boolean) => void;
}) {
  const { platform, subject, showDot = false, on, disabled, busy, onChange } = props;
  const m = META[platform];
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={`${subject} uploaded to ${m.label}`}
      className={`minisw${busy ? ' busy' : ''}`}
      disabled={disabled}
      onClick={() => !busy && onChange(!on)}
      title={disabled ? 'Available once the episode is delivered' : on ? `Marked as uploaded on ${m.label}` : `Mark as uploaded on ${m.label}`}
    >
      {showDot && <span className="dot" style={{ background: m.color }} aria-hidden="true" />}
      <span className={`sw${on ? ' on' : ''}`} aria-hidden="true" />
    </button>
  );
}
