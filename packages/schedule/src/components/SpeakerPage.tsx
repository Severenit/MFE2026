import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Avatar, Badge, Button, Card, type BadgeTrack } from '@mfe-demo/ui-kit';
import { getSpeakerById } from '../data/speakers';
import { getTalksBySpeaker } from '../data/talks';

const trackBadge: Record<string, BadgeTrack> = {
  React: 'react',
  Architecture: 'architecture',
  DevOps: 'devops',
};

export const SpeakerPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const speaker = getSpeakerById(id || '');
  if (!speaker) {
    return (
      <div style={{ textAlign: 'center', padding: 48 }}>
        <h2>Спикер не найден</h2>
        <Button variant="ghost" onClick={() => navigate(-1)} style={{ marginTop: 16 }}>
          ← Назад
        </Button>
      </div>
    );
  }

  const speakerTalks = getTalksBySpeaker(speaker.id);

  return (
    <div className="speaker-page">
      <div className="speaker-page__back">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Назад к расписанию
        </Button>
      </div>

      <div className="speaker-page__header">
        <Avatar name={speaker.name} size="lg" />
        <div className="speaker-page__info">
          <h1>{speaker.name}</h1>
          <div className="speaker-page__role">
            {speaker.title}, {speaker.company}
          </div>
        </div>
      </div>

      <p className="speaker-page__bio">{speaker.bio}</p>

      <div className="speaker-page__talks">
        <h2>Доклады на конференции</h2>
        <div className="speaker-page__talks-list">
          {speakerTalks.map((talk) => (
            <Card key={talk.id}>
              <div className="speaker-page__talk-item">
                <span className="speaker-page__talk-time">{talk.time}</span>
                <Badge track={trackBadge[talk.track]}>{talk.track}</Badge>
                <span style={{ fontWeight: 500 }}>{talk.title}</span>
              </div>
              <p style={{ color: 'var(--uikit-color-text-muted)', fontSize: 14, marginTop: 8 }}>
                {talk.description}
              </p>
            </Card>
          ))}
        </div>
      </div>

      <div className="speaker-page__socials">
        {speaker.socials.map((social) => (
          <Button key={social.type} variant="secondary" onClick={() => window.open(social.url)}>
            {social.type}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SpeakerPage;
