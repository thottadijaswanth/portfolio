import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArchiveAtmosphere } from './components/Archive/ArchiveAtmosphere';
import { ArchiveEntrance } from './components/Archive/ArchiveEntrance';
import { BookShell } from './components/Book/BookShell';
import { CHAPTERS } from './data/author';
import { CERTIFICATE_RECORDS } from './data/certificates';
import { PROJECTS } from './data/projects';
import { CertificateRecord, ChapterId } from './types/portfolio';

const AuthorChapter = lazy(() =>
  import('./chapters/Author/AuthorChapter').then((m) => ({ default: m.AuthorChapter })),
);
const SpellbookChapter = lazy(() =>
  import('./chapters/Spellbook/SpellbookChapter').then((m) => ({ default: m.SpellbookChapter })),
);
const WorldsChapter = lazy(() =>
  import('./chapters/Projects/WorldsChapter').then((m) => ({ default: m.WorldsChapter })),
);
const MilestonesChapter = lazy(() =>
  import('./chapters/Milestones/MilestonesChapter').then((m) => ({ default: m.MilestonesChapter })),
);
const UnwrittenChapter = lazy(() =>
  import('./chapters/Contact/UnwrittenChapter').then((m) => ({ default: m.UnwrittenChapter })),
);
const ProfessionalView = lazy(() =>
  import('./components/ProfessionalView/ProfessionalView').then((m) => ({
    default: m.ProfessionalView,
  })),
);
const TableOfContents = lazy(() =>
  import('./components/Navigation/TableOfContents').then((m) => ({ default: m.TableOfContents })),
);
const CertificateViewer = lazy(() =>
  import('./components/CertificateViewer/CertificateViewer').then((m) => ({
    default: m.CertificateViewer,
  })),
);

type ViewMode = 'entrance' | 'book' | 'professional';

interface RouteState {
  mode: ViewMode;
  chapter: ChapterId;
  projectId: string | null;
}

const VALID_CHAPTERS = new Set<ChapterId>([
  'author',
  'spellbook',
  'worlds',
  'milestones',
  'unwritten',
]);

const VALID_PROJECT_IDS = new Set<string>(PROJECTS.map((p) => p.id));

function parseHashRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { mode: 'entrance', chapter: 'author', projectId: null };
  }
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'entrance') {
    return { mode: 'entrance', chapter: 'author', projectId: null };
  }
  if (raw === 'professional') {
    return { mode: 'professional', chapter: 'author', projectId: null };
  }
  const [segment, subSegment] = raw.split('/');
  if (segment === 'worlds') {
    const projectId = subSegment && VALID_PROJECT_IDS.has(subSegment) ? subSegment : null;
    return { mode: 'book', chapter: 'worlds', projectId };
  }
  if (VALID_CHAPTERS.has(segment as ChapterId)) {
    return { mode: 'book', chapter: segment as ChapterId, projectId: null };
  }
  return { mode: 'entrance', chapter: 'author', projectId: null };
}

function buildHashForRoute(state: RouteState): string {
  if (state.mode === 'entrance') return '#';
  if (state.mode === 'professional') return '#professional';
  if (state.chapter === 'worlds' && state.projectId) {
    return `#worlds/${state.projectId}`;
  }
  return `#${state.chapter}`;
}

const FolioSuspenseFallback: React.FC = () => (
  <div
    style={{
      minHeight: '360px',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'var(--font-heading)',
      fontSize: '0.78rem',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--ink-muted)',
    }}
  >
    Unsealing Folio…
  </div>
);

export const App: React.FC = () => {
  const initial = parseHashRoute();
  const [viewMode, setViewMode] = useState<ViewMode>(initial.mode);
  const [currentChapter, setCurrentChapter] = useState<ChapterId>(initial.chapter);
  const [pageDirection, setPageDirection] = useState<1 | -1>(1);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(initial.projectId);
  const [tocOpen, setTocOpen] = useState(false);
  const [isClosingBook, setIsClosingBook] = useState(false);

  const [activeCertificate, setActiveCertificate] = useState<CertificateRecord | null>(null);
  const [certificateList, setCertificateList] = useState<CertificateRecord[]>(CERTIFICATE_RECORDS);
  const [tocEverOpened, setTocEverOpened] = useState(false);
  const [certViewerEverOpened, setCertViewerEverOpened] = useState(false);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [reducedMotion]);

  const pushRouteHash = useCallback((next: RouteState) => {
    const nextHash = buildHashForRoute(next);
    const currentHash = window.location.hash || '#';
    if (currentHash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  // Support Browser Back & Forward navigation cleanly across all chapters, portals & views
  useEffect(() => {
    const syncFromLocation = () => {
      const next = parseHashRoute();
      setActiveCertificate(null);
      setTocOpen(false);
      setIsClosingBook(false);
      setViewMode(next.mode);
      if (next.mode === 'book') {
        setCurrentChapter((prev) => {
          const prevIdx = CHAPTERS.findIndex((c) => c.id === prev);
          const nextIdx = CHAPTERS.findIndex((c) => c.id === next.chapter);
          if (prevIdx !== nextIdx) {
            setPageDirection(nextIdx >= prevIdx ? 1 : -1);
          }
          return next.chapter;
        });
        setSelectedProjectId(next.projectId);
      }
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateToChapter = useCallback(
    (nextChapter: ChapterId, projectId: string | null = null) => {
      const prevIdx = CHAPTERS.findIndex((c) => c.id === currentChapter);
      const nextIdx = CHAPTERS.findIndex((c) => c.id === nextChapter);
      setPageDirection(nextIdx >= prevIdx ? 1 : -1);
      setCurrentChapter(nextChapter);
      setSelectedProjectId(projectId);
      setViewMode('book');
      pushRouteHash({ mode: 'book', chapter: nextChapter, projectId });
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [currentChapter, pushRouteHash, reducedMotion],
  );

  const openBookFromEntrance = useCallback(() => {
    setIsClosingBook(false);
    setViewMode('book');
    setCurrentChapter('author');
    setSelectedProjectId(null);
    pushRouteHash({ mode: 'book', chapter: 'author', projectId: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pushRouteHash]);

  const handleCloseBook = useCallback(() => {
    if (isClosingBook) return;
    setIsClosingBook(true);
    window.setTimeout(
      () => {
        setIsClosingBook(false);
        setViewMode('entrance');
        setSelectedProjectId(null);
        pushRouteHash({ mode: 'entrance', chapter: 'author', projectId: null });
        window.scrollTo({ top: 0, behavior: 'auto' });
      },
      reducedMotion ? 80 : 680,
    );
  }, [isClosingBook, pushRouteHash, reducedMotion]);

  const handleSelectProject = useCallback(
    (projectId: string | null) => {
      setSelectedProjectId(projectId);
      pushRouteHash({ mode: 'book', chapter: 'worlds', projectId });
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [pushRouteHash, reducedMotion],
  );

  const handleOpenProfessionalView = useCallback(() => {
    setTocOpen(false);
    setViewMode('professional');
    pushRouteHash({ mode: 'professional', chapter: currentChapter, projectId: selectedProjectId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentChapter, pushRouteHash, selectedProjectId]);

  const handleOpenCertificateById = useCallback((certId: string) => {
    const found = CERTIFICATE_RECORDS.find((c) => c.id === certId);
    if (found) {
      setCertViewerEverOpened(true);
      setCertificateList(CERTIFICATE_RECORDS);
      setActiveCertificate(found);
    }
  }, []);

  const handleInspectCertificate = useCallback(
    (cert: CertificateRecord, visibleList: CertificateRecord[]) => {
      setCertViewerEverOpened(true);
      setCertificateList(visibleList);
      setActiveCertificate(cert);
    },
    [],
  );

  const isAnyModalOpen = tocOpen || activeCertificate !== null;
  const currentChapterIndex = CHAPTERS.findIndex((c) => c.id === currentChapter);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <a
        href="#main-archive-content"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('main-archive-content');
          if (el) {
            el.focus();
            el.scrollIntoView({ behavior: 'auto' });
          }
        }}
      >
        Skip to main content
      </a>

      <ArchiveAtmosphere
        reducedMotion={reducedMotion}
        activeChapter={viewMode === 'book' ? currentChapter : 'author'}
        chapterIndex={viewMode === 'book' && currentChapterIndex >= 0 ? currentChapterIndex : 2}
      />

      {viewMode === 'entrance' && (
        <ArchiveEntrance
          onCompleteEntrance={openBookFromEntrance}
          onSkipIntro={openBookFromEntrance}
          onQuickProfessionalView={handleOpenProfessionalView}
          reducedMotion={reducedMotion}
        />
      )}

      {viewMode === 'book' && (
        <BookShell
          currentChapter={currentChapter}
          direction={pageDirection}
          isClosingBook={isClosingBook}
          onSelectChapter={(chap) => navigateToChapter(chap, null)}
          onBackToEntrance={handleCloseBook}
          onCloseBook={handleCloseBook}
          onOpenToc={() => {
            setTocEverOpened(true);
            setTocOpen(true);
          }}
          onOpenProfessionalView={handleOpenProfessionalView}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((r) => !r)}
          isModalOpen={isAnyModalOpen}
        >
          <div id="main-archive-content" tabIndex={-1} style={{ outline: 'none' }}>
            <Suspense fallback={<FolioSuspenseFallback />}>
              {currentChapter === 'author' && (
                <AuthorChapter
                  onOpenCertificate={handleOpenCertificateById}
                  reducedMotion={reducedMotion}
                />
              )}
              {currentChapter === 'spellbook' && (
                <SpellbookChapter reducedMotion={reducedMotion} />
              )}
              {currentChapter === 'worlds' && (
                <WorldsChapter
                  selectedProjectId={selectedProjectId}
                  onSelectProject={handleSelectProject}
                  reducedMotion={reducedMotion}
                />
              )}
              {currentChapter === 'milestones' && (
                <MilestonesChapter
                  onInspectCertificate={handleInspectCertificate}
                  reducedMotion={reducedMotion}
                />
              )}
              {currentChapter === 'unwritten' && (
                <UnwrittenChapter
                  onJumpToChapter={(chap) => navigateToChapter(chap, null)}
                  onCloseBook={handleCloseBook}
                  reducedMotion={reducedMotion}
                />
              )}
            </Suspense>
          </div>
        </BookShell>
      )}

      {viewMode === 'professional' && (
        <div id="main-archive-content" tabIndex={-1} style={{ outline: 'none' }}>
          <Suspense fallback={<FolioSuspenseFallback />}>
            <ProfessionalView
              onReturnToBook={() => navigateToChapter(currentChapter, null)}
              onInspectProjectInBook={(projectId) => navigateToChapter('worlds', projectId)}
              onInspectCertificate={handleInspectCertificate}
            />
          </Suspense>
        </div>
      )}

      <Suspense fallback={null}>
        {(tocOpen || tocEverOpened) && (
          <TableOfContents
            isOpen={tocOpen}
            currentChapter={currentChapter}
            onSelectChapter={(chap) => navigateToChapter(chap, null)}
            onOpenProfessionalView={handleOpenProfessionalView}
            onClose={() => setTocOpen(false)}
            reducedMotion={reducedMotion}
          />
        )}

        {(activeCertificate !== null || certViewerEverOpened) && (
          <CertificateViewer
            certificate={activeCertificate}
            certificates={certificateList}
            onSelectCertificate={(cert) => setActiveCertificate(cert)}
            onClose={() => setActiveCertificate(null)}
            reducedMotion={reducedMotion}
          />
        )}
      </Suspense>
    </MotionConfig>
  );
};

export default App;
