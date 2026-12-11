import React, { useCallback, useEffect, useState } from 'react';
import { ArchiveAtmosphere } from './components/Archive/ArchiveAtmosphere';
import { ArchiveEntrance } from './components/Archive/ArchiveEntrance';
import { BookShell } from './components/Book/BookShell';
import { CertificateViewer } from './components/CertificateViewer/CertificateViewer';
import { TableOfContents } from './components/Navigation/TableOfContents';
import { ProfessionalView } from './components/ProfessionalView/ProfessionalView';
import { AuthorChapter } from './chapters/Author/AuthorChapter';
import { UnwrittenChapter } from './chapters/Contact/UnwrittenChapter';
import { MilestonesChapter } from './chapters/Milestones/MilestonesChapter';
import { WorldsChapter } from './chapters/Projects/WorldsChapter';
import { SpellbookChapter } from './chapters/Spellbook/SpellbookChapter';
import { CHAPTERS } from './data/author';
import { CERTIFICATE_RECORDS } from './data/certificates';
import { useArchiveAudio } from './hooks/useArchiveAudio';
import { CertificateRecord, ChapterId } from './types/portfolio';

type ViewMode = 'entrance' | 'book' | 'professional';

const VALID_CHAPTERS = new Set<ChapterId>([
  'author',
  'spellbook',
  'worlds',
  'milestones',
  'unwritten',
]);

function readInitialRoute(): { mode: ViewMode; chapter: ChapterId } {
  if (typeof window === 'undefined') {
    return { mode: 'entrance', chapter: 'author' };
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'professional') {
    return { mode: 'professional', chapter: 'author' };
  }
  if (VALID_CHAPTERS.has(hash as ChapterId)) {
    return { mode: 'book', chapter: hash as ChapterId };
  }
  return { mode: 'entrance', chapter: 'author' };
}

export const App: React.FC = () => {
  const initial = readInitialRoute();
  const [viewMode, setViewMode] = useState<ViewMode>(initial.mode);
  const [currentChapter, setCurrentChapter] = useState<ChapterId>(initial.chapter);
  const [pageDirection, setPageDirection] = useState<1 | -1>(1);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [tocOpen, setTocOpen] = useState(false);

  // Lightbox state for certificates
  const [activeCertificate, setActiveCertificate] = useState<CertificateRecord | null>(null);
  const [certificateList, setCertificateList] = useState<CertificateRecord[]>(CERTIFICATE_RECORDS);

  // Reduced motion preference (auto-detected + user toggle)
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const audio = useArchiveAudio();

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readInitialRoute();
      setViewMode(next.mode);
      if (next.mode === 'book') {
        setCurrentChapter(next.chapter);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToChapter = useCallback(
    (nextChapter: ChapterId, projectId: string | null = null) => {
      const prevIdx = CHAPTERS.findIndex((c) => c.id === currentChapter);
      const nextIdx = CHAPTERS.findIndex((c) => c.id === nextChapter);
      setPageDirection(nextIdx >= prevIdx ? 1 : -1);
      setCurrentChapter(nextChapter);
      setSelectedProjectId(projectId);
      setViewMode('book');
      audio.stopNarration();
      audio.playPageTurn();
      window.history.replaceState(null, '', `#${nextChapter}`);
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [audio, currentChapter, reducedMotion],
  );

  const openBookFromEntrance = useCallback(() => {
    audio.playBookOpen();
    setViewMode('book');
    setCurrentChapter('author');
    setSelectedProjectId(null);
    window.history.replaceState(null, '', '#author');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [audio]);

  const handleSelectProject = useCallback(
    (projectId: string | null) => {
      if (projectId) {
        audio.playPortalChime();
      }
      setSelectedProjectId(projectId);
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [audio, reducedMotion],
  );

  const handleOpenCertificateById = useCallback((certId: string) => {
    const found = CERTIFICATE_RECORDS.find((c) => c.id === certId);
    if (found) {
      setCertificateList(CERTIFICATE_RECORDS);
      setActiveCertificate(found);
    }
  }, []);

  const handleInspectCertificate = useCallback(
    (cert: CertificateRecord, visibleList: CertificateRecord[]) => {
      setCertificateList(visibleList);
      setActiveCertificate(cert);
    },
    [],
  );

  const isAnyModalOpen = tocOpen || activeCertificate !== null;

  return (
    <>
      <ArchiveAtmosphere reducedMotion={reducedMotion} />

      {viewMode === 'entrance' && (
        <ArchiveEntrance
          onExplore={openBookFromEntrance}
          onEnterDirectly={openBookFromEntrance}
          onQuickProfessionalView={() => {
            setViewMode('professional');
            window.history.replaceState(null, '', '#professional');
          }}
          onSpeakIntro={(text) => audio.speakPassage(text)}
          speechSupported={audio.speechSupported}
          reducedMotion={reducedMotion}
        />
      )}

      {viewMode === 'book' && (
        <BookShell
          currentChapter={currentChapter}
          direction={pageDirection}
          onSelectChapter={(chap) => navigateToChapter(chap, null)}
          onBackToEntrance={() => {
            audio.stopNarration();
            setViewMode('entrance');
            window.history.replaceState(null, '', '#');
          }}
          onOpenToc={() => setTocOpen(true)}
          onOpenProfessionalView={() => {
            audio.stopNarration();
            setViewMode('professional');
            window.history.replaceState(null, '', '#professional');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          soundEnabled={audio.soundEnabled}
          onToggleSound={audio.toggleSound}
          narrationState={audio.narrationState}
          speechSupported={audio.speechSupported}
          onSpeakChapterWhisper={(text) => audio.speakPassage(text)}
          onPauseOrResumeNarration={audio.pauseOrResumeNarration}
          onStopNarration={audio.stopNarration}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((r) => !r)}
          isModalOpen={isAnyModalOpen}
        >
          {currentChapter === 'author' && (
            <AuthorChapter onOpenCertificate={handleOpenCertificateById} />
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
            <MilestonesChapter onInspectCertificate={handleInspectCertificate} />
          )}
          {currentChapter === 'unwritten' && (
            <UnwrittenChapter onJumpToChapter={(chap) => navigateToChapter(chap, null)} />
          )}
        </BookShell>
      )}

      {viewMode === 'professional' && (
        <ProfessionalView
          onReturnToBook={() => {
            setViewMode('book');
            window.history.replaceState(null, '', `#${currentChapter}`);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onInspectProjectInBook={(projectId) => {
            navigateToChapter('worlds', projectId);
          }}
          onInspectCertificate={handleInspectCertificate}
        />
      )}

      <TableOfContents
        isOpen={tocOpen}
        currentChapter={currentChapter}
        onSelectChapter={(chap) => navigateToChapter(chap, null)}
        onOpenProfessionalView={() => {
          setViewMode('professional');
          window.history.replaceState(null, '', '#professional');
        }}
        onClose={() => setTocOpen(false)}
      />

      <CertificateViewer
        certificate={activeCertificate}
        certificates={certificateList}
        onSelectCertificate={(cert) => setActiveCertificate(cert)}
        onClose={() => setActiveCertificate(null)}
      />
    </>
  );
};

export default App;
