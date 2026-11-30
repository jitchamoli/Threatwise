import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { getPhoneScene, phoneGameTitle, phoneScenes, type PhoneChoice } from './scenes';
import './phone.css';

export const cafePhoto = `${import.meta.env.BASE_URL}phone/cafe.webp`;

type StoryView = { name: 'scene'; index: number; replaying: boolean } | { name: 'summary' };

function Scene({ index, phoneErased, replaying, onContinue }: {
  index: number;
  phoneErased: boolean;
  replaying: boolean;
  onContinue: (choice: PhoneChoice) => void;
}) {
  const [choice, setChoice] = useState<PhoneChoice>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scene = getPhoneScene(index, phoneErased);
  const isBestChoice = choice?.id === scene.bestChoice;
  const continueLabel = replaying ? 'Back to results' : index === phoneScenes.length - 1 ? 'Finish story' : 'Continue story';

  useLayoutEffect(() => {
    headingRef.current?.focus();
  }, [choice]);

  return <article className="phone-panel" aria-labelledby="phone-scene-title">
    <div className="phone-progress">
      <p>{replaying ? `Replaying decision ${index + 1}` : `Decision ${index + 1} of ${phoneScenes.length}`}</p>
      <progress value={index + 1} max={phoneScenes.length} aria-label="Current decision" />
    </div>
    <div className="phone-scene">
      <h2 id="phone-scene-title" ref={choice ? undefined : headingRef} tabIndex={-1}>{scene.title}</h2>
      <p className="phone-situation">{scene.situation}</p>
      {choice ? <>
        <div className={`feedback phone-feedback ${isBestChoice ? 'correct' : 'review'}`}>
          <h3 ref={headingRef} tabIndex={-1}>{isBestChoice ? 'Good choice' : 'Consider another choice'}</h3>
          <p>{choice.outcome}</p>
        </div>
        <div className="phone-controls">
          <button type="button" className="primary" onClick={() => onContinue(choice)}>
            {continueLabel}<Icon name="arrow" size={17} />
          </button>
          <button type="button" className="phone-secondary" onClick={() => setChoice(undefined)}>Try another choice</button>
        </div>
      </> : <div className="phone-choices">
        {scene.choices.map((option) => (
          <button type="button" key={option.id} className="phone-choice" onClick={() => setChoice(option)}>
            {option.label}<Icon name="arrow" size={17} />
          </button>
        ))}
      </div>}
    </div>
  </article>;
}

export function WhereIsMyPhone() {
  const [view, setView] = useState<StoryView>({ name: 'scene', index: 0, replaying: false });
  const [phoneErased, setPhoneErased] = useState(false);
  const summaryHeading = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (view.name === 'summary') summaryHeading.current?.focus();
  }, [view.name]);

  function continueStory(choice: PhoneChoice) {
    if (view.name !== 'scene') return;

    // Practice choices don’t change the story that was already completed.
    if (!view.replaying && choice.erasesPhone) setPhoneErased(true);

    if (view.replaying || view.index === phoneScenes.length - 1) {
      setView({ name: 'summary' });
    } else {
      setView({ name: 'scene', index: view.index + 1, replaying: false });
    }
  }

  function restartStory() {
    setPhoneErased(false);
    setView({ name: 'scene', index: 0, replaying: false });
  }

  return <main className="shell phone-game">
    <section className="phone-hero" aria-labelledby="phone-game-title">
      <div className="phone-hero-copy">
        <h1 id="phone-game-title" tabIndex={-1}>{phoneGameTitle}</h1>
        <p>Your phone is missing. Decide what to do while you look for it.</p>
        <span><Icon name="clock" size={16} /> Untimed</span>
      </div>
      <img src={cafePhoto} alt="" width="900" height="600" />
    </section>
    {view.name === 'scene' ? (
      <Scene key={view.index} index={view.index} phoneErased={phoneErased}
        replaying={view.replaying} onContinue={continueStory} />
    ) : (
      <section className="phone-panel phone-scene" aria-labelledby="phone-summary-title">
        <h2 id="phone-summary-title" ref={summaryHeading} tabIndex={-1}>You got your phone back</h2>
        <p className="phone-situation">
          {phoneErased ? 'In this story, the phone came back erased. Your backup gave you a way to recover saved data.' : 'The café returned your phone. You can replay any decision to see how another choice would have played out.'}
        </p>
        <ol className="phone-choices phone-replay-list">
          {phoneScenes.map(({ id }, index) => (
            <li key={id}>
              <button type="button" className="phone-choice" onClick={() => setView({ name: 'scene', index, replaying: true })}>
                {getPhoneScene(index, phoneErased).title}<Icon name="replay" size={17} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="primary" onClick={restartStory}>Play the whole story again<Icon name="arrow" size={17} /></button>
      </section>
    )}
    <footer><Icon name="shield" size={15} /> All choices are simulated.</footer>
  </main>;
}
