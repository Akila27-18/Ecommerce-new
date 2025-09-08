import React, { createContext, useState } from 'react';


export const PreferencesContext = createContext(null);


export function PreferencesProvider({ children }) {
const [preferences, setPreferences] = useState({ theme: 'light', units: 'metric' });


const toggleTheme = () => setPreferences(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
const toggleUnits = () => setPreferences(prev => ({ ...prev, units: prev.units === 'metric' ? 'imperial' : 'metric' }));


return (
<PreferencesContext.Provider value={{ preferences, toggleTheme, toggleUnits }}>
{children}
</PreferencesContext.Provider>
);
}