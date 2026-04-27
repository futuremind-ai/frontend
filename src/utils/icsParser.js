import ICAL from 'ical.js';

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatTime(icalTime) {
  return `${pad2(icalTime.hour)}:${pad2(icalTime.minute)}`;
}

function formatDate(icalTime) {
  return `${icalTime.year}-${pad2(icalTime.month)}-${pad2(icalTime.day)}`;
}

function extractTeacher(description, summary, organizer) {
  if (description) {
    const labelMatch = description.match(/(?:Teacher|Staff|Instructor|Tutor):\s*(.+)/i);
    if (labelMatch) return labelMatch[1].trim();
  }
  if (summary) {
    const titleMatch = summary.match(/\b(Mr|Mrs|Ms|Miss|Dr|Prof)\.?\s+[A-Z][a-z'-]+/);
    if (titleMatch) return titleMatch[0].trim();
  }
  if (organizer && typeof organizer === 'string') {
    const cnMatch = organizer.match(/CN=([^;:]+)/i);
    if (cnMatch) return cnMatch[1].trim().replace(/^"(.+)"$/, '$1');
  }
  return null;
}

export function startOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export function parseIcs(rawText) {
  const jcalData = ICAL.parse(rawText);
  const comp = new ICAL.Component(jcalData);
  const vevents = comp.getAllSubcomponents('vevent');

  const now = new Date();
  const windowStart = addDays(startOfWeek(now), -7);
  const windowEnd = addDays(startOfWeek(now), 14);

  const events = [];

  for (const vevent of vevents) {
    const event = new ICAL.Event(vevent);

    if (event.startDate && event.startDate.isDate) continue;

    const rawSummary = event.summary || '';
    const location = event.location || '';
    const descProp = vevent.getFirstPropertyValue('description');
    const description = typeof descProp === 'string' ? descProp : '';
    const organizerProp = vevent.getFirstProperty('organizer');
    const organizer = organizerProp ? organizerProp.getFirstValue() : null;
    const teacher = extractTeacher(description, rawSummary, organizer);

    // Strip trailing " - TeacherName" from summary if it matches the teacher
    const summary =
      teacher && rawSummary.endsWith(` - ${teacher}`)
        ? rawSummary.slice(0, -(` - ${teacher}`).length).trim()
        : rawSummary;

    const addOccurrence = (startTime, endTime) => {
      const startJS = startTime.toJSDate();
      const endJS = endTime.toJSDate();
      if (startJS >= windowEnd || startJS < windowStart) return;
      events.push({
        id: `${event.uid || summary}-${formatDate(startTime)}-${formatTime(startTime)}`,
        subject: summary,
        teacher,
        room: location,
        start: startJS,
        end: endJS,
        day: formatDate(startTime),
        startLabel: formatTime(startTime),
        endLabel: formatTime(endTime),
        timeRange: `${formatTime(startTime)} – ${formatTime(endTime)}`,
      });
    };

    if (event.isRecurring()) {
      const expand = new ICAL.RecurExpansion({ component: vevent, dtstart: event.startDate });
      const duration = event.duration;
      let next;
      let limit = 500;
      while ((next = expand.next()) && limit-- > 0) {
        if (next.toJSDate() >= windowEnd) break;
        const occEnd = next.clone();
        occEnd.addDuration(duration);
        addOccurrence(next, occEnd);
      }
    } else {
      addOccurrence(event.startDate, event.endDate);
    }
  }

  events.sort((a, b) => a.start - b.start);
  return events;
}
