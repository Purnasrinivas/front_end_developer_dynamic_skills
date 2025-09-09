
import React from 'react';
import { PatientData } from '../types/PatientData';
import styles from '../styles/PatientDetails.module.css';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface PatientDetailsProps {
  patient: PatientData;
}

const PatientDetails: React.FC<PatientDetailsProps> = ({ patient }) => {
  const latestDiagnosis = patient.diagnosis_history[0];

  const sortedHistory = [...patient.diagnosis_history].sort((a, b) => {
    const dateA = new Date(`${a.month} 1, ${a.year}`);
    const dateB = new Date(`${b.month} 1, ${b.year}`);
    return dateA.getTime() - dateB.getTime();
  });

  // Ensure we only take the last 6 months for the chart
  const lastSixMonthsData = sortedHistory.slice(-6);

  const chartData = {
    labels: lastSixMonthsData.map(d => `${d.month.substring(0, 3)}. ${d.year}`),
    datasets: [
      {
        label: 'Systolic',
        data: lastSixMonthsData.map(d => d.blood_pressure.systolic.value),
        borderColor: '#E66155', // Reddish color for Systolic
        backgroundColor: 'rgba(230, 97, 85, 0.1)', // Light fill below the line (if desired)
        fill: false, // Do not fill the area below the line for the mockup
        tension: 0.4,
      },
      {
        label: 'Diastolic',
        data: lastSixMonthsData.map(d => d.blood_pressure.diastolic.value),
        borderColor: '#8884d8', // Purplish color for Diastolic
        backgroundColor: 'rgba(136, 132, 216, 0.1)', // Light fill below the line (if desired)
        fill: false, // Do not fill the area below the line for the mockup
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Still hide default legend, as we're building a custom one
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          display: true,
        },
        beginAtZero: false,
        min: 60,
        max: 180,
      },
    },
  };

  const getVitalCardClass = (level: string) => {
    switch (level) {
      case 'Normal':
        return styles.vitalCardNormal;
      case 'Higher than Average':
        return styles.vitalCardHigh;
      case 'Lower than Average':
        return styles.vitalCardLow;
      default:
        return '';
    }
  };

  return (
    <div className={styles.mainContent}>
      <div className={styles.diagnosisHistory}>
        <div className={styles.chartTitleContainer}> {/* New wrapper for title and "Last 6 months" */}
          <div className={styles.chartTitle}>
            <h3>Diagnosis History</h3>
            <p>Blood Pressure</p>
          </div>
          <div className={styles.legendDropdown}>
              <p>Last 6 months</p>
              <span>&#9660;</span>
            </div>
        </div>

        <div className={styles.chartAndSideInfo}> {/* New wrapper for chart and side info */}
          <div className={styles.chartContainer}>
             <Line data={chartData} options={chartOptions} />
          </div>
          <div className={styles.sideLegend}> {/* The legend is now beside the chart */}
            <div className={styles.legendItem}>
              <div className={styles.legendRow}>
                <span className={styles.systolicDot}></span>
                <p className={styles.legendLabel}>Systolic</p>
              </div>
              <p className={styles.legendValue}>{latestDiagnosis.blood_pressure.systolic.value}</p>
              <p className={styles.legendLevel}>{latestDiagnosis.blood_pressure.systolic.levels}</p>
            </div>
            <div className={styles.legendItem}>
              <div className={styles.legendRow}>
                <span className={styles.diastolicDot}></span>
                <p className={styles.legendLabel}>Diastolic</p>
              </div>
              <p className={styles.legendValue}>{latestDiagnosis.blood_pressure.diastolic.value}</p>
              <p className={styles.legendLevel}>{latestDiagnosis.blood_pressure.diastolic.levels}</p>
            </div>
          </div>
        </div>

        <div className={styles.vitalsSection}>
          <div className={`${styles.vitalCard} ${getVitalCardClass(latestDiagnosis.respiratory_rate.levels)}`}>
            <img src="/respiratory-icon.png" alt="Respiratory Icon" className={styles.vitalIcon} />
            <h3>Respiratory Rate</h3>
            <p>{latestDiagnosis.respiratory_rate.value} bpm</p>
            <span>{latestDiagnosis.respiratory_rate.levels}</span>
          </div>
          <div className={`${styles.vitalCard} ${getVitalCardClass(latestDiagnosis.temperature.levels)}`}>
            <img src="/temperature-icon.png" alt="Temperature Icon" className={styles.vitalIcon} />
            <h3>Temperature</h3>
            <p>{latestDiagnosis.temperature.value}°F</p>
            <span>{latestDiagnosis.temperature.levels}</span>
          </div>
          <div className={`${styles.vitalCard} ${getVitalCardClass(latestDiagnosis.heart_rate.levels)}`}>
            <img src="/heart-icon.png" alt="Heart Rate Icon" className={styles.vitalIcon} />
            <h3>Heart Rate</h3>
            <p>{latestDiagnosis.heart_rate.value} bpm</p>
            <span>{latestDiagnosis.heart_rate.levels}</span>
          </div>
        </div>
      </div>
      <div className={styles.diagnosisListSection}>
        <h3>Diagnostic List</h3>
        <table className={styles.diagnosticTable}>
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {patient.diagnostic_list.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientDetails;