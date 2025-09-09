// src/services/api.ts
import { PatientData } from '../types/PatientData';

const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';

// API credentials from the documentation
const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

// Encode the credentials to base64
const encodedCredentials = btoa(`${USERNAME}:${PASSWORD}`);

export const fetchPatientData = async (): Promise<PatientData[]> => {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        // The header is now correctly formatted for Basic authentication
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Network response was not ok, status: ${response.status}`);
    }

    const data: PatientData[] = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch patient data:", error);
    throw error;
  }
};