import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { ReadAloud } from './ReadAloud';
import { callGameTitle, callScenarios, getCallFeedback, type CallDecision, type CallScenario } from './scenarios';
import './calls.css';

type CallView = { index: number; replaying: boolean };

function CallRound({ call, index, replaying, active, onContinue }: {
  call: CallScenario;
  index: number;
  replaying: boolean;
  active: boolean;
  onContinue: () => void;
}) {
  const [decision, setDecision] = useState<CallDecision>();
  const [askedQuestion, setAskedQuestion] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const feedback = decision ? getCallFeedback(call, decision) : undefined;
  const nextLabel = replaying ? 'Back to results' : index === callScenarios.length - 1 ? 'Finish game' : 'Next call';
  const narration = askedQuestion
    ? `${call.opening} You ask: ${call.question} ${call.followUp}`
    : call.opening;

  useLayoutEffect(() => {
    headingRef.current?.focus();
  }, [askedQuestion, decision]);

  function retryCall() {
    setAskedQuestion(false);
    setDecision(undefined);
  }

  return <article className="call-panel" aria-labelledby="call-round-title">
    <header className="call-progress">
      <span>{replaying ? `Replaying call ${index + 1}` : `Call ${index + 1} of ${callScenarios.length}`}</span>
      <progress max={callScenarios.length} value={index + 1} aria-label="Current call" />
    </header>
    <div className="call-body">
      <h2 id="call-round-title" ref={!askedQuestion && !feedback ? headingRef : undefined} tabIndex={-1}>{call.title}</h2>
      <p className="call-context">{call.context}</p>

      <section className="call-transcript" aria-labelledby="call-transcript-title">
        <div className="call-transcript-header">
          <h3 id="call-transcript-title"><Icon name="handset" size={17} /> Call transcript</h3>
          {active && !feedback && <ReadAloud key={narration} text={narration} />}
        </div>
        <div className="call-message"><strong>{call.caller}</strong><p>{call.opening}</p></div>
        {askedQuestion && <>
          <div className="call-message call-question"><strong>You</strong><p>{call.question}</p></div>
          <div className="call-message">
            <h4 ref={feedback ? undefined : headingRef} tabIndex={-1}>Caller’s response</h4>
            <p>{call.followUp}</p>
          </div>
        </>}
      </section>

      {feedback ? <>
        <div className={`feedback call-feedback ${feedback.recommended ? 'correct' : 'review'}`}>
          <h3 ref={headingRef} tabIndex={-1}>
            {feedback.recommended ? 'Good choice' : call.bestChoice === 'continue' ? 'Checking is okay' : 'Consider another choice'}
          </h3>
          <p>{feedback.explanation}</p>
        </div>
        <div className="call-controls">
          <button type="button" className="primary" onClick={onContinue}>{nextLabel}<Icon name="arrow" size={17} /></button>
          <button type="button" className="call-secondary" onClick={retryCall}>Retry call</button>
        </div>
      </> : <div className="call-choices">
        {!askedQuestion && <button type="button" className="call-choice" onClick={() => setAskedQuestion(true)}>
          Ask a question<Icon name="info" size={17} />
        </button>}
        <button type="button" className="call-choice" onClick={() => setDecision('continue')}>
          {call.continueLabel}<Icon name="arrow" size={17} />
        </button>
        <button type="button" className="call-choice" onClick={() => setDecision('verify')}>
          Hang up and check independently<Icon name="handset" size={17} />
        </button>
      </div>}
    </div>
  </article>;
}

export function PauseTheCall({ active }: { active: boolean }) {
  const [view, setView] = useState<CallView | null>({ index: 0, replaying: false });
  const summaryHeading = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (!view) summaryHeading.current?.focus();
  }, [view]);

  function continueGame() {
    if (!view || view.replaying || view.index === callScenarios.length - 1) {
      setView(null);
    } else {
      setView({ index: view.index + 1, replaying: false });
    }
  }

  return <main className="shell call-game">
    <header className="call-hero">
      <div>
        <h1 tabIndex={-1}>{callGameTitle}</h1>
        <p>Practise what to do when a caller asks for money, access, or private information.</p>
      </div>
      <Icon name="handset" size={70} />
    </header>
    {view ? (
      <CallRound key={view.index} call={callScenarios[view.index]} index={view.index}
        replaying={view.replaying} active={active} onContinue={continueGame} />
    ) : (
      <section className="call-panel call-body" aria-labelledby="call-summary-title">
        <h2 id="call-summary-title" ref={summaryHeading} tabIndex={-1}>You finished all five calls</h2>
        <p className="call-context">When a request feels wrong, you can pause and check it on your own terms.</p>
        <ol className="call-choices call-replay-list">
          {callScenarios.map(({ id, title }, index) => (
            <li key={id}>
              <button type="button" className="call-choice" onClick={() => setView({ index, replaying: true })}>
                {title}<Icon name="replay" size={17} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="primary" onClick={() => setView({ index: 0, replaying: false })}>
          Play all calls again<Icon name="arrow" size={17} />
        </button>
      </section>
    )}
    <footer><Icon name="shield" size={15} /> All calls and choices are simulated.</footer>
  </main>;
}
