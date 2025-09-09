import React from 'react';
import styles from '../styles/PatientList.module.css';
import { PatientData } from '../types/PatientData';

interface PatientListProps {
  patients: PatientData[] | null;
  selectedPatient: PatientData | null;
  onSelectPatient: (patient: PatientData) => void;
}

const PatientList: React.FC<PatientListProps> = ({ patients, selectedPatient, onSelectPatient }) => {
  return (
    <aside className={styles.patientList}>
      <div className={styles.listHeader}>
        <h2>Patients</h2>
        {/* Placeholder for search icon */}
        <span className={styles.searchIcon}>🔍</span>
      </div>
      {patients?.map((patient) => (
        <div 
          key={patient.name} 
          className={`${styles.patientCard} ${selectedPatient?.name === patient.name ? styles.activeCard : ''}`}
          onClick={() => onSelectPatient(patient)}
        >
          <div className={styles.cardContent}>
            <img 
              src={patient.profile_picture} 
              alt={`${patient.name}'s profile`} 
              className={styles.profilePic} 
            />
            <div className={styles.patientInfo}>
              <p className={styles.name}>{patient.name}</p>
              <p className={styles.genderAge}>{patient.gender}, {patient.age}</p>
            </div>
          </div>
          <span className={styles.dots}>...</span>
        </div>
      ))}
    </aside>
  );
};

export default PatientList;