import React from 'react';
import {
  siAndroid,
  siC,
  siCplusplus,
  siDart,
  siDocker,
  siFastapi,
  siFlask,
  siFlutter,
  siGit,
  siGithub,
  siJavascript,
  siNodedotjs,
  siNumpy,
  siPandas,
  siPython,
  siReact,
  siScikitlearn,
  siScipy,
  siTypescript,
} from 'simple-icons';

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, { path: string; title: string }> = {
  Python: siPython,
  C: siC,
  'C++': siCplusplus,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  'Node.js': siNodedotjs,
  Flask: siFlask,
  FastAPI: siFastapi,
  Flutter: siFlutter,
  Dart: siDart,
  'Android SDK': siAndroid,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Pandas: siPandas,
  NumPy: siNumpy,
  SciPy: siScipy,
  'Scikit-learn': siScikitlearn,
};

/**
 * Renders an authentic Simple Icons brand SVG or a consistent antique-ink SVG
 * illustration for computer science concepts and developer environments.
 */
export const TechIcon: React.FC<TechIconProps> = ({
  name,
  size = 20,
  className = '',
}) => {
  const simple = SIMPLE_ICON_MAP[name];
  if (simple) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d={simple.path} />
      </svg>
    );
  }

  switch (name) {
    case 'Java':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M8.85 17.5s-.97.56.69.75c2.01.23 3.04.2 5.25-.22 0 0 .58.36 1.4.68-4.97 2.13-11.24-.12-7.34-1.21Zm-.61-2.77s-1.08.8.57.97c2.15.22 3.85.24 6.79-.32 0 0 .41.41 1.05.64-6.01 1.76-12.71.14-8.41-1.29Zm4.97-4.08c1.22 1.4-.32 2.66-.32 2.66s3.1-1.6 1.68-3.6c-1.33-1.87-2.35-2.8 3.17-6 0 0-8.66 2.16-4.53 6.94Zm6.35 8.8s.72.59-.79 1.05c-2.87.87-11.95 1.13-14.48.03-.91-.39.79-.94 1.33-1.06.56-.12.88-.1.88-.1-1.01-.71-6.55 1.4-2.81 2.01 10.2 1.65 18.6-.74 15.87-1.93ZM9.32 11.86s-4.61 1.09-1.63 1.49c1.26.17 3.77.13 6.1-.07 1.91-.16 3.82-.5 3.82-.5s-.67.29-1.16.62c-4.68 1.23-13.73.66-11.12-.6 2.2-.99 3.99-.94 3.99-.94Zm8.28 4.62c4.76-2.47 2.56-4.85 1.02-4.53-.38.08-.54.15-.54.15s.14-.22.41-.31c3.05-1.07 5.4 3.16-.99 4.83 0 0 .08-.07.1-.14ZM14.43 2s2.64 2.64-2.51 6.71c-4.13 3.26-.94 5.12 0 7.24-2.41-2.17-4.17-4.08-2.99-5.86 1.74-2.61 6.56-3.88 5.5-8.09Z" />
        </svg>
      );

    case 'VS Code':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M17.58 2.16L8.92 10.08 4.1 6.45 2.25 7.45v9.1l1.85 1 4.82-3.63 8.66 7.92L21.75 19.9V4.1l-4.17-1.94Zm-.08 5.06v9.56l-5.32-4.78 5.32-4.78Z" />
        </svg>
      );

    case 'Monaco Editor':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="16.5" y1="4.5" x2="16.5" y2="19.5" strokeOpacity="0.55" />
          <path d="M9.5 9L7 12l2.5 3M12.5 9L15 12l-2.5 3" />
        </svg>
      );

    case 'SQL':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
        </svg>
      );

    case 'Data Structures and Algorithms':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <circle cx="12" cy="5" r="2.3" />
          <circle cx="6" cy="13" r="2.3" />
          <circle cx="18" cy="13" r="2.3" />
          <circle cx="3.5" cy="20" r="1.8" />
          <circle cx="9.5" cy="20" r="1.8" />
          <path d="M10.4 6.8L7.4 11M13.6 6.8L16.6 11M5.2 15.1L4 18.2M6.9 15.1L8.8 18.3" />
        </svg>
      );

    case 'Object-Oriented Programming':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v6M12 15v6M4 7.5l5.4 3.1M14.6 13.4L20 16.5" strokeOpacity="0.65" />
        </svg>
      );

    case 'Database Management Systems':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <ellipse cx="10" cy="6" rx="6.5" ry="2.6" />
          <path d="M3.5 6v11c0 1.44 2.91 2.6 6.5 2.6s6.5-1.16 6.5-2.6V6" />
          <path d="M3.5 11.5c0 1.44 2.91 2.6 6.5 2.6s6.5-1.16 6.5-2.6" />
          <circle cx="18.5" cy="15.5" r="2.5" />
          <path d="M18.5 11.5V13M18.5 18v1.5" />
        </svg>
      );

    case 'Operating Systems':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="3.4" />
          <circle cx="12" cy="12" r="7.5" strokeDasharray="3 2" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
        </svg>
      );

    case 'Computer Networks':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="2.4" />
          <circle cx="5" cy="6" r="2" />
          <circle cx="19" cy="6" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="18" r="2" />
          <path d="M6.6 7.4L10.2 10.4M17.4 7.4L13.8 10.4M6.6 16.6L10.2 13.6M17.4 16.6L13.8 13.6" />
        </svg>
      );

    case 'Artificial Intelligence':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8Z" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'Machine Learning':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" aria-hidden="true" className={className}>
          <path d="M3 20h18M4 18V4" />
          <path d="M6 16C9 15 11 10 14 9c2.2-.7 3.5-2.5 5-4" />
          <circle cx="7.5" cy="12.5" r="1.4" fill="currentColor" />
          <circle cx="12" cy="13.5" r="1.4" fill="currentColor" />
          <circle cx="15" cy="7" r="1.4" fill="currentColor" />
          <circle cx="18.5" cy="9" r="1.4" fill="currentColor" />
        </svg>
      );

    case 'Natural Language Processing':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" aria-hidden="true" className={className}>
          <path d="M4 6h16M4 11h11M4 16h8" />
          <path d="M16 14l2.5 2.5L21 14M16 20l2.5-2.5L21 20" />
        </svg>
      );

    case 'CustomPainter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <path d="M7 8h5v8h5" />
          <circle cx="7" cy="8" r="1.5" fill="currentColor" />
          <circle cx="17" cy="16" r="1.5" fill="currentColor" />
        </svg>
      );

    case 'Flutter AnimationController':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2.5 2.5M9.5 2.5h5" />
        </svg>
      );

    case 'Procedural Generation':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" aria-hidden="true" className={className}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.2" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.2" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.2" />
          <path d="M14 14h6.5v6.5" />
          <circle cx="17.25" cy="17.25" r="1.5" fill="currentColor" />
        </svg>
      );

    case 'Backtracking Algorithms':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="18" cy="18" r="2" />
          <path d="M8 6h4v4M14 12h4v4M10 12H6v5l-2-2" />
        </svg>
      );

    case 'Constraint Solving':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16M15 4v16M3 9.5h18M3 14.5h18" strokeOpacity="0.45" />
          <path d="M7.5 12l2.5 2.5L16.5 8" />
        </svg>
      );

    case 'Local Storage':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" />
          <path d="M8 4v6h8V4M8 15h8" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v10M7 12h10" />
        </svg>
      );
  }
};
