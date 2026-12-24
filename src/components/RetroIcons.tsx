interface IconProps {
  className?: string;
}

export function FilmstripIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="1" y="2" width="14" height="12" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
      <rect x="2" y="3" width="2" height="2" fill="#000080" />
      <rect x="2" y="7" width="2" height="2" fill="#000080" />
      <rect x="2" y="11" width="2" height="2" fill="#000080" />
      <rect x="12" y="3" width="2" height="2" fill="#000080" />
      <rect x="12" y="7" width="2" height="2" fill="#000080" />
      <rect x="12" y="11" width="2" height="2" fill="#000080" />
      <rect x="5" y="4" width="6" height="8" fill="#008080" />
      <polygon points="7,6 10,8 7,10" fill="#FFFFFF" />
    </svg>
  );
}

export function PlayIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <polygon points="4,2 13,8 4,14" />
    </svg>
  );
}

export function PauseIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="3" y="2" width="4" height="12" />
      <rect x="9" y="2" width="4" height="12" />
    </svg>
  );
}

export function StopIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect x="3" y="3" width="10" height="10" />
    </svg>
  );
}

export function LoopIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <path d="M2 5h9V3l3 3-3 3V7H4v2H2V5zm12 6H5v2l-3-3 3-3v2h7V7h2v4z" />
    </svg>
  );
}

export function VolumeOnIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <polygon points="2,6 5,6 9,2 9,14 5,10 2,10" />
      <rect x="11" y="5" width="1.5" height="6" />
      <rect x="13.5" y="3" width="1.5" height="10" />
    </svg>
  );
}

export function VolumeMutedIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <polygon points="2,6 5,6 9,2 9,14 5,10 2,10" fill="currentColor" />
      <path d="M11 5.5L15 10.5M15 5.5L11 10.5" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function FullscreenIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" />
    </svg>
  );
}

export function ExitFullscreenIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <path d="M6 2v4H2M10 2v4h4M10 14v-4h4M6 14v-4H2" />
    </svg>
  );
}
