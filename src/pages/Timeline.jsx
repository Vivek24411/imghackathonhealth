import { useEffect, useState } from 'react';
import { VerticalTimeline } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import TimelineEvent from '../components/TimelineEvent.jsx';
import Modal from '../components/Modal.jsx';

const Timeline = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    const loadTimeline = async () => {
      try {
        const res = await fetch('/timelineData.json');
        const data = await res.json();
        // Ensure chronological order
        data.sort((a, b) => new Date(a.date) - new Date(b.date));
        setEvents(data);
      } catch (e) {
        console.error('Failed to load timeline data', e);
      } finally {
        setLoading(false);
      }
    };
    loadTimeline();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-600">Loading timeline...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Health Journey Timeline</h2>
      <VerticalTimeline>
        {events.map((evt, idx) => (
          <TimelineEvent
            key={`${evt.date}-${idx}`}
            date={evt.date}
            event={evt.event}
            reason={evt.reason}
            chatSnippet={evt.chatSnippet}
            onClick={(payload) => setModalData({ title: `${evt.event} — ${evt.date}`, ...payload })}
          />
        ))}
      </VerticalTimeline>

      <Modal
        isOpen={!!modalData}
        onClose={() => setModalData(null)}
        title={modalData?.title}
        reason={modalData?.reason}
        chatSnippet={modalData?.chatSnippet}
      />
    </div>
  );
};

export default Timeline;
