// ── Shared app state ─────────────────────────────────────────
export const appState = {
  currentPage: 'landing',
  activePet: 0,
  pets: [
    {
      id: 1, name: 'Buddy', species: 'Dog', breed: 'Golden Retriever',
      age: '3 years', weight: '28 kg', emoji: '🐕', status: 'healthy',
      healthScore: 92,
      owner: 'Mohammad Shokin',
      dob: '2022-03-15',
      color: 'Golden',
      microchip: 'MC-882934-X',
      vaccines: [
        { name: 'Rabies', date: '2024-12-01', next: '2025-12-01', status: 'done' },
        { name: 'DHPP', date: '2024-09-15', next: '2025-09-15', status: 'done' },
        { name: 'Bordetella', date: '2024-11-01', next: '2025-11-01', status: 'upcoming' },
      ],
      vitals: { heartRate: 85, temp: 38.5, weight: 28, activity: 78 },
      diet: { type: 'Balanced', calories: 1400, mealsPerDay: 2 },
    },
    {
      id: 2, name: 'Luna', species: 'Cat', breed: 'Persian', emoji: '🐱',
      age: '2 years', weight: '4.2 kg', status: 'alert',
      healthScore: 74,
      owner: 'Mohammad Shokin',
      dob: '2023-07-20',
      color: 'White & Grey',
      microchip: 'MC-774521-Y',
      vaccines: [
        { name: 'FVRCP', date: '2024-07-20', next: '2025-07-20', status: 'done' },
        { name: 'Rabies', date: '2024-07-20', next: '2026-07-20', status: 'done' },
        { name: 'FeLV', date: '2024-01-10', next: '2025-01-10', status: 'overdue' },
      ],
      vitals: { heartRate: 140, temp: 39.2, weight: 4.2, activity: 45 },
      diet: { type: 'Low-calorie', calories: 280, mealsPerDay: 3 },
    },
  ],
  reminders: [
    { id: 1, title: 'Buddy – Flea Treatment', time: 'Today, 6:00 PM',   icon: '💊', urgency: 'high'   },
    { id: 2, title: 'Luna – Vet Checkup',     time: 'Tomorrow, 10:00 AM',icon: '🏥', urgency: 'medium' },
    { id: 3, title: 'Buddy – Bath Time',      time: 'May 9, 4:00 PM',    icon: '🛁', urgency: 'low'    },
    { id: 4, title: 'Luna – FeLV Vaccine',    time: 'May 10, 11:00 AM',  icon: '💉', urgency: 'high'   },
    { id: 5, title: 'Buddy – Deworming',      time: 'May 12, 9:00 AM',   icon: '💊', urgency: 'medium' },
  ],
  aiInsights: [
    { icon: '🧠', title: 'Anomaly Detected', body: 'Luna\'s activity dropped 30% over 3 days. Possible lethargy – consider vet visit.', severity: 'warning' },
    { icon: '🍖', title: 'Diet Optimization', body: 'Buddy\'s caloric intake is within range. Increase fiber by ~10% for better digestion.', severity: 'info' },
    { icon: '❤️', title: 'Heart Rate Normal', body: 'Buddy\'s resting heart rate (85 bpm) is healthy for a 3-year-old Golden Retriever.', severity: 'success' },
    { icon: '⚠️', title: 'Overdue Vaccine', body: 'Luna\'s FeLV vaccination is 4 months overdue. Schedule immediately to avoid risk.', severity: 'danger' },
    { icon: '🏃', title: 'Exercise Target', body: 'Buddy achieved 78% of weekly exercise goal. Add one 20-min walk to hit target.', severity: 'info' },
  ],
};

export function getActivePet() {
  return appState.pets[appState.activePet];
}
