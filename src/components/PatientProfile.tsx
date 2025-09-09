
import React from 'react';
import { PatientData } from '../types/PatientData';
import LabResults from './LabResults';
import styles from '../styles/PatientProfile.module.css';

interface PatientProfileProps {
  patient: PatientData;
}

const PatientProfile: React.FC<PatientProfileProps> = ({ patient }) => {
  return (
    <aside className={styles.patientProfile}>
      <div className={styles.profileSection}>
        <img
          src={patient.profile_picture}
          alt={`${patient.name}'s profile`}
          className={styles.profileImage}
        />
        <h3>{patient.name}</h3>
        <p className={styles.genderAge}>{patient.gender}, {patient.age}</p>
        <div className={styles.infoSection}>
          <div className={styles.infoRow}>
            <img src="/dob-icon.png" alt="Date of Birth Icon" className={styles.infoIcon} />
            <p><strong>Date of Birth:</strong> {patient.date_of_birth}</p>
          </div>
          <div className={styles.infoRow}>
            <img src="/gender-icon.png" alt="Gender Icon" className={styles.infoIcon} />
            <p><strong>Gender:</strong> {patient.gender}</p>
          </div>
          <div className={styles.infoRow}>
            <img src="/phone-icon.png" alt="Phone Icon" className={styles.infoIcon} />
            <p><strong>Phone:</strong> {patient.phone_number}</p>
          </div>
          <div className={styles.infoRow}>
            <img src="/emergency-contact-icon.png" alt="Emergency Contact Icon" className={styles.infoIcon} />
            <p><strong>Emergency Contact:</strong> {patient.emergency_contact}</p>
          </div>
          <div className={styles.infoRow}>
            <img src="/insurance-icon.png" alt="Insurance Icon" className={styles.infoIcon} />
            <p><strong>Insurance Type:</strong> {patient.insurance_type}</p>
          </div>
        </div>
        <button className={styles.infoButton}>Show All Information</button>
      </div>
      <LabResults results={patient.lab_results} />
    </aside>
  );
};

export default PatientProfile;