import { useState, useEffect } from 'react';
import { fetchPatientData } from '../services/api';
import { PatientData } from '../types/PatientData';

interface UsePatientDataResult {
  data: PatientData[] | null;
  loading: boolean;
  error: string | null;
}

export const usePatientData = (): UsePatientDataResult => {
  const [data, setData] = useState<PatientData[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const patientData = await fetchPatientData();
        setData(patientData);
      } catch (err) {
        setError("An error occurred while fetching data.");
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  return { data, loading, error };
};