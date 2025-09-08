import React from 'react';
import { Container } from 'react-bootstrap';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './Calendar.css';

const localizer = momentLocalizer(moment);

interface CalendarProps {
  tasks: any[];
  onSelectEvent: (event: any) => void;
}

const Calendar: React.FC<CalendarProps> = ({ tasks, onSelectEvent }) => {
  // Convert tasks to calendar events
  const events = tasks.map(task => ({
    id: task.id,
    title: task.title,
    start: new Date(task.dueDate),
    end: new Date(new Date(task.dueDate).getTime() + 60 * 60 * 1000), // 1 hour duration
    allDay: false,
    resource: task,
  }));

  // Custom event component
  const EventComponent = ({ event }: { event: any }) => {
    const task = event.resource;
    return (
      <div className={`rbc-event-content ${task.priority}-priority`}>
        <strong>{event.title}</strong>
        <div className="event-time">
          {moment(event.start).format('h:mm A')}
        </div>
      </div>
    );
  };

  return (
    <Container className="calendar-container">
      <h2>My Calendar</h2>
      <div className="calendar-wrapper">
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: '70vh' }}
          onSelectEvent={onSelectEvent}
          components={{
            event: EventComponent,
          }}
          defaultView="month"
          views={['month', 'week', 'day', 'agenda']}
          popup
          selectable
        />
      </div>
    </Container>
  );
};

export default Calendar;
