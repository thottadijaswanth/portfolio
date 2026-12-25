import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CompileXScene } from './CompileXScene';
import { DataLensScene } from './DataLensScene';
import { DotlinkScene } from './DotlinkScene';
import { MemoirScene } from './MemoirScene';
import { ResumeCraftScene } from './ResumeCraftScene';
import { ResumeIQScene } from './ResumeIQScene';
import './ProjectEnvironments.css';

interface ProjectEnvironmentStageProps {
  projectId: string;
  projectName: string;
  reducedMotion: boolean;
}

export const ProjectEnvironmentStage: React.FC<ProjectEnvironmentStageProps> = ({
  projectId,
  projectName,
  reducedMotion,
}) => {
  const [replayToken, setReplayToken] = useState(0);

  const renderScene = () => {
    switch (projectId) {
      case 'compilex':
        return <CompileXScene reducedMotion={reducedMotion} replayToken={replayToken} />;
      case 'datalens':
        return <DataLensScene reducedMotion={reducedMotion} replayToken={replayToken} />;
      case 'memoir':
        return <MemoirScene reducedMotion={reducedMotion} replayToken={replayToken} />;
      case 'resumeiq':
        return <ResumeIQScene reducedMotion={reducedMotion} replayToken={replayToken} />;
      case 'resumecraft':
        return <ResumeCraftScene reducedMotion={reducedMotion} replayToken={replayToken} />;
      case 'dotlink':
        return <DotlinkScene reducedMotion={reducedMotion} replayToken={replayToken} />;
      default:
        return null;
    }
  };

  return (
    <section className="env-stage" aria-label={`${projectName} interactive environment`}>
      <div className="env-stage__bar">
        <span className="env-stage__badge">Living Environment · {projectName}</span>
        <div className="env-stage__controls">
          {!reducedMotion && (
            <button
              type="button"
              className="env-ctrl-btn env-ctrl-btn--primary"
              onClick={() => setReplayToken((t) => t + 1)}
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Replay Scene</span>
            </button>
          )}
        </div>
      </div>

      {renderScene()}
    </section>
  );
};
