import React, { useState } from 'react';

export default function WorkoutForm({ workouts, setWorkouts, units }) {
  const [steps, setSteps] = useState('');
  const [calories, setCalories] = useState('');
  const [exercise, setExercise] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setWorkouts([...workouts, { steps, calories, exercise, date: new Date() }]);
    setSteps('');
    setCalories('');
    setExercise('');
  };

  return (
    <form onSubmit={handleSubmit} className="workout-form">
      <input type="number" placeholder={`Steps`} value={steps} onChange={e => setSteps(e.target.value)} required />
      <input type="number" placeholder={`Calories (${units === 'metric' ? 'kcal' : 'Cal'})`} value={calories} onChange={e => setCalories(e.target.value)} required />
      <input type="text" placeholder="Exercise" value={exercise} onChange={e => setExercise(e.target.value)} required />
      <button type="submit">Add Workout</button>
    </form>
  );
}
