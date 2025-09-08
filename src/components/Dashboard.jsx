import React from 'react';


export default function Dashboard({ workouts, isMobile, units }) {
return (
<div className={`dashboard ${isMobile ? 'mobile' : 'desktop'}`}>
<h2>Workout History</h2>
{workouts.length === 0 ? (
<p>No workouts logged yet.</p>
) : (
<ul>
{workouts.map((w, idx) => (
<li key={idx}>
{new Date(w.date).toLocaleString()} - Steps: {w.steps}, Calories: {w.calories} {units === 'metric' ? 'kcal' : 'Cal'}, Exercise: {w.exercise}
</li>
))}
</ul>
)}
</div>
);
}