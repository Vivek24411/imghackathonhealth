import { VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

const TimelineEvent = ({ date, event, reason, chatSnippet, onClick }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <VerticalTimelineElement
      className="vertical-timeline-element--work cursor-pointer"
      contentStyle={{ 
        background: 'rgb(33, 150, 243)', 
        color: '#fff',
        cursor: 'pointer'
      }}
      contentArrowStyle={{ borderRight: '7px solid rgb(33, 150, 243)' }}
      date={formatDate(date)}
      iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
      icon={<div className="flex items-center justify-center text-sm font-bold">📅</div>}
      onTimelineElementClick={() => onClick({ event, reason, chatSnippet })}
    >
      <h3 className="vertical-timeline-element-title font-semibold text-lg">
        {event}
      </h3>
      <p className="text-blue-100 mt-2 text-sm">
        Click to see details and related chat
      </p>
    </VerticalTimelineElement>
  );
};

export default TimelineEvent;
