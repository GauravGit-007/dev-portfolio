'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { mainProjects } from '@/lib/data/projects';
import { Sprite } from './sprite';

const total = mainProjects.length;

export function Console() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [mono, setMono] = useState(false);
  const project = mainProjects[index];

  const move = (step: number) => setIndex((i) => (i + step + total) % total);
  const open = () => router.push(`/projects/${project.slug}`);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(-1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="console" role="group" aria-label="Project picker. Use the arrow keys to browse." onKeyDown={onKeyDown}>
      <span className="shoulder l" aria-hidden="true" />
      <span className="shoulder r" aria-hidden="true" />
      <div className="console-body">
        <div className="pad-side">
          <div className="dpad">
            <button type="button" className="up" aria-label="Up, previous project" onClick={() => move(-1)} />
            <button type="button" className="left" aria-label="Previous project" onClick={() => move(-1)} />
            <span aria-hidden="true" />
            <button type="button" className="right" aria-label="Next project" onClick={() => move(1)} />
            <button type="button" className="down" aria-label="Down, next project" onClick={() => move(1)} />
          </div>
          <div className="pills">
            <button type="button" onClick={() => router.push('/projects')}>Start</button>
            <button type="button" aria-pressed={mono} aria-label="Select: change screen colours" onClick={() => setMono((m) => !m)}>Select</button>
          </div>
        </div>

        <div className="bezel">
          <div className={mono ? 'screen mono' : 'screen'} style={mono ? undefined : { background: project.color }}>
            <div className="screen-top">
              <span>{index + 1}/{total}</span>
              <span>{project.year}</span>
            </div>
            <div key={project.slug} className="screen-main">
              <Sprite name={project.sprite} />
              <div aria-live="polite">
                <strong>{project.name}</strong>
                <p>{project.line}</p>
              </div>
            </div>
            <div className="screen-foot">Press A to open</div>
          </div>
        </div>

        <div className="ab-side">
          <button type="button" className="btn-a" aria-label={`A: open ${project.name}`} onClick={open}>A</button>
          <button type="button" className="btn-b" aria-label="B: previous project" onClick={() => move(-1)}>B</button>
          <span className="speaker" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
