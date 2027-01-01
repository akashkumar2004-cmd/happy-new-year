/* Small, dependency-free SVG icon set used across the site. */

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': 'true',
  focusable: 'false',
};

export function HeartIcon({ filled = true, className = '', ...rest }) {
  if (filled) {
    return (
      <svg {...baseProps} className={className} {...rest}>
        <path
          d="M12 20.6c-.3 0-.6-.1-.8-.3C7.1 16.9 3.2 13.4 3.2 8.9 3.2 6 5.6 3.7 8.4 3.7c1.4 0 2.7.6 3.6 1.7.9-1.1 2.2-1.7 3.6-1.7 2.8 0 5.2 2.3 5.2 5.2 0 4.5-3.9 8-8 11.4-.2.2-.5.3-.8.3Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path
        d="M12 20.2c-.2 0-.4-.1-.5-.2C7.7 16.8 3.9 13.4 3.9 9c0-2.6 2.1-4.7 4.7-4.7 1.4 0 2.7.7 3.4 1.8.7-1.1 2-1.8 3.4-1.8 2.6 0 4.7 2.1 4.7 4.7 0 4.4-3.8 7.8-7.6 11-.1.1-.3.2-.5.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path
        d="M12 2.5c.7 5.3 3.7 8.3 9 9-5.3.7-8.3 3.7-9 9-.7-5.3-3.7-8.3-9-9 5.3-.7 8.3-3.7 9-9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SnowflakeIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8" />
        <path d="M9.5 4.2 12 6.7l2.5-2.5M9.5 19.8 12 17.3l2.5 2.5M4.3 10.5l3.4-.9-.9-3.4M19.7 13.5l-3.4.9.9 3.4M19.7 10.5l-3.4-.9.9-3.4M4.3 13.5l3.4.9-.9 3.4" />
      </g>
    </svg>
  );
}

export function ArrowDownIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M12 4.5v15m0 0-5.5-5.5M12 19.5l5.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M12 19.5v-15m0 0-5.5 5.5M12 4.5l5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ExpandIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MusicNoteIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path
        d="M9 17.5V6.2l10-2v11.3M9 17.5a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 0 1 5.5 0Zm10-2.5a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 0 1 5.5 0Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M8.2 5.6c0-.8.9-1.3 1.6-.9l9 6.4c.6.4.6 1.4 0 1.8l-9 6.4c-.7.4-1.6-.1-1.6-.9V5.6Z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon({ className = '', ...rest }) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <rect x="6.5" y="5" width="3.7" height="14" rx="1.2" fill="currentColor" />
      <rect x="13.8" y="5" width="3.7" height="14" rx="1.2" fill="currentColor" />
    </svg>
  );
}

/* Line icons for the "Things I love about you" cards. */
export function ReasonIcon({ name, className = '' }) {
  const common = {
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': 'true',
    focusable: 'false',
  };
  const stroke = {
    stroke: 'currentColor',
    strokeWidth: 2.1,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'smile':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="16.5" {...stroke} />
          <path d="M17.2 27.4c1.7 3.1 4.1 4.6 6.8 4.6s5.1-1.5 6.8-4.6" {...stroke} />
          <path d="M17.8 19.2c.9-1.2 2.2-1.2 3.1 0M27.1 19.2c.9-1.2 2.2-1.2 3.1 0" {...stroke} />
          <path d="M38.5 8.5c.3 2.7 1.8 4.2 4.5 4.5-2.7.3-4.2 1.8-4.5 4.5-.3-2.7-1.8-4.2-4.5-4.5 2.7-.3 4.2-1.8 4.5-4.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M24 39c-.6 0-1.2-.2-1.6-.6C15.2 32.1 7.5 25.4 7.5 17c0-5.2 4.1-9.2 9.1-9.2 2.9 0 5.6 1.3 7.4 3.6 1.8-2.3 4.5-3.6 7.4-3.6 5 0 9.1 4 9.1 9.2 0 8.4-7.7 15.1-14.9 21.4-.4.4-1 .6-1.6.6Z" {...stroke} />
          <path d="M24 17.2c1.2-3.2 4.7-4.4 7.3-2.7" {...stroke} opacity=".55" />
          <path d="M36.8 35.4c.3 2.1 1.4 3.2 3.5 3.5-2.1.3-3.2 1.4-3.5 3.5-.3-2.1-1.4-3.2-3.5-3.5 2.1-.3 3.2-1.4 3.5-3.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M22 6.8c1.3 9.8 6.8 15.3 16.6 16.6-9.8 1.3-15.3 6.8-16.6 16.6-1.3-9.8-6.8-15.3-16.6-16.6C15.2 22.1 20.7 16.6 22 6.8Z" {...stroke} />
          <path d="M37.2 6.5c.4 3.1 2.1 4.8 5.2 5.2-3.1.4-4.8 2.1-5.2 5.2-.4-3.1-2.1-4.8-5.2-5.2 3.1-.4 4.8-2.1 5.2-5.2Z" fill="currentColor" stroke="none" />
          <circle cx="9" cy="38" r="2.1" fill="currentColor" />
        </svg>
      );
    case 'laugh':
      return (
        <svg {...common}>
          <path d="M9 24c0-8.8 6.6-15.5 15-15.5S39 15.2 39 24c0 8.2-6.4 14.5-15 14.5S9 32.2 9 24Z" {...stroke} />
          <path d="M15.4 19.3c1.5-2.2 3.5-2.2 5 0M27.6 19.3c1.5-2.2 3.5-2.2 5 0" {...stroke} />
          <path d="M15.8 26.3c1.9 4.4 5 6.6 8.2 6.6s6.3-2.2 8.2-6.6H15.8Z" {...stroke} />
          <path d="M12.7 9.5 10 6.9M35.3 9.5 38 6.9M6 26.5H2.8M45.2 26.5H42" {...stroke} opacity=".65" />
        </svg>
      );
    case 'habit':
      return (
        <svg {...common}>
          <path d="M12.5 20.5h20v8.2c0 5.1-3.9 9-9 9h-2c-5.1 0-9-3.9-9-9v-8.2Z" {...stroke} />
          <path d="M32.5 23.2h2.7c3 0 5.2 2.2 5.2 4.9s-2.2 4.9-5.2 4.9h-3.3" {...stroke} />
          <path d="M17.4 15.2c-1.3-1.7-1.3-3.2 0-4.7 1.1-1.3 1.1-2.6.1-4M23.7 15.2c-1.3-1.7-1.3-3.2 0-4.7 1.1-1.3 1.1-2.6.1-4" {...stroke} opacity=".7" />
          <path d="M24 37.7c2.2-1.6 4.2-3.2 4.2-5.4 0-1.6-1.2-2.7-2.5-2.7-.7 0-1.3.3-1.7 1-.4-.7-1-1-1.7-1-1.3 0-2.5 1.1-2.5 2.7 0 2.2 2 3.8 4.2 5.4Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'sun':
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="8.2" {...stroke} />
          <path d="M24 6v4.6M24 37.4V42M6 24h4.6M37.4 24H42M11.3 11.3l3.2 3.2M33.5 33.5l3.2 3.2M36.7 11.3l-3.2 3.2M14.5 33.5l-3.2 3.2" {...stroke} />
          <path d="M24 19.8c1.4-2.3 4.6-2.7 5.8-.4" {...stroke} opacity=".65" />
          <path d="M36.5 33.8c.3 2.4 1.6 3.7 4 4-2.4.3-3.7 1.6-4 4-.3-2.4-1.6-3.7-4-4 2.4-.3 3.7-1.6 4-4Z" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
