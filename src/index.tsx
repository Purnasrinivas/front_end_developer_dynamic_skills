import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';
import App from './App';
import { usePatientData } from './hooks/usePatientData';
import PatientDetails from './components/PatientDetails';
import PatientProfile from './components/PatientProfile';
import TopNavigation from './components/TopNavigation';
import mainContentStyles from './styles/PatientDetails.module.css';
import PatientList from './components/PatientList';

const Home: React.FC = () => {
  const { data, loading, error } = usePatientData();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  React.useEffect(() => {
    if (data && !selectedPatient) {
      const jessicaTaylor = data.find(p => p.name === 'Jessica Taylor');
      if (jessicaTaylor) {
        setSelectedPatient(jessicaTaylor);
      }
    }
  }, [data, selectedPatient]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <TopNavigation />
      <div className={mainContentStyles.dashboardContainer}>
        <PatientList 
          patients={data} 
          selectedPatient={selectedPatient} 
          onSelectPatient={setSelectedPatient} 
        />
        <main className={mainContentStyles.mainContent}>
          {selectedPatient ? (
            <PatientDetails patient={selectedPatient} />
          ) : (
            <div>Please select a patient from the list.</div>
          )}
        </main>
        {selectedPatient && <PatientProfile patient={selectedPatient} />}
      </div>
    </>
  );
};

export default Home;

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
      <App />
  </React.StrictMode>
);