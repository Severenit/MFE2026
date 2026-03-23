import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Avatar, Badge, type BadgeTrack } from '@mfe-demo/ui-kit';
import { talks, tracks, timeSlots, getTalksByTimeAndTrack, type Track } from '../data/talks';

const trackBadge: Record<string, BadgeTrack> = {
  React: 'react',
  Architecture: 'architecture',
  DevOps: 'devops',
};

// Event bus — отправляем событие при клике на доклад
function emitTalkSelected(talkId: string, title: string) {
  const bus = (window as any).__EVENT_BUS__;
  if (bus) {
    bus.emit('talk:selected', { talkId, title });
  }
}

export const SchedulePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="schedule-header">
        <h1>Расписание</h1>
        <p>PodlodkaConf 2025 — 3 трека, 8 докладов, 1 день чистого фронтенда</p>
      </div>

      {/* Track column headers */}
      <div className="track-headers">
        <div className="track-headers__spacer" />
        {tracks.map((track) => (
          <div key={track} className="track-headers__label">
            <Badge track={trackBadge[track]}>{track}</Badge>
          </div>
        ))}
      </div>

      {/* Time slots */}
      <div className="schedule-grid">
        {timeSlots.map((time) => (
          <div key={time} className="time-slot">
            <div className="time-slot__label">{time}</div>
            {tracks.map((track) => {
              const talk = getTalksByTimeAndTrack(time, track);
              if (!talk) {
                return (
                  <div key={`${time}-${track}`} className="talk-card__empty">
                    Нет доклада
                  </div>
                );
              }
              return (
                <Card
                  key={talk.id}
                  interactive
                  onClick={() => {
                    emitTalkSelected(talk.id, talk.title);
                    navigate(`/speaker/${talk.speakerId}`);
                  }}
                >
                  <div className="talk-card">
                    <div className="talk-card__title">{talk.title}</div>
                    <div className="talk-card__speaker">
                      <Avatar name={talk.speakerName} size="sm" />
                      <span>{talk.speakerName}</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SchedulePage;
