
import React from 'react';
import styles from '../styles/LabResults.module.css';

interface LabResultsProps {
  results: string[];
}

const LabResults: React.FC<LabResultsProps> = ({ results }) => {
  return (
    <div className={styles.labResultsContainer}>
      <h3>Lab Results</h3>
      <ul>
        {results.map((result, index) => (
          <li key={index} className={styles.labResultItem}>
            <span>{result}</span>
            <img src="/download-icon.png" alt="Download" className={styles.downloadIcon} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LabResults;