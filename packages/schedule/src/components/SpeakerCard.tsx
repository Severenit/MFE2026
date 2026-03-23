import React from 'react';
import { Avatar, Badge, type BadgeTrack } from '@mfe-demo/ui-kit';
import type { Speaker } from '../data/speakers';
import type { Talk } from '../data/talks';

interface SpeakerCardProps {
  speaker: Speaker;
  talks: Talk[];
  onClick?: () => void;
}

const trackMap: Record<string, BadgeTrack> = {
  React: 'react',
  Architecture: 'architecture',
  DevOps: 'devops',
};

export const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, talks, onClick }) => (
  <div
    className="uikit-card uikit-card--interactive"
    onClick={onClick}
    style={{ display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer' }}
  >
    <Avatar name={speaker.name} size="md" />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>{speaker.name}</div>
      <div style={{ fontSize: 13, color: 'var(--uikit-color-text-muted)', marginBottom: 8 }}>
        {speaker.title}, {speaker.company}
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {talks.map((talk) => (
          <Badge key={talk.id} track={trackMap[talk.track] || 'default'}>
            {talk.track}
          </Badge>
        ))}
      </div>
    </div>
  </div>
);
