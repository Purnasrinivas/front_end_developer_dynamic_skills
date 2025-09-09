export interface VitalSign {
    value: number;
    levels: string;
  }
  
  export interface BloodPressure {
    systolic: VitalSign;
    diastolic: VitalSign;
  }
  
  export interface DiagnosisHistory {
    month: string;
    year: number;
    blood_pressure: BloodPressure;
    heart_rate: VitalSign;
    respiratory_rate: VitalSign;
    temperature: VitalSign;
  }
  
  export interface DiagnosticList {
    name: string;
    description: string;
    status: string;
  }
  
  export interface PatientData {
    name: string;
    gender: string;
    age: number;
    profile_picture: string;
    date_of_birth: string;
    phone_number: string;
    emergency_contact: string;
    insurance_type: string;
    diagnosis_history: DiagnosisHistory[];
    diagnostic_list: DiagnosticList[];
    lab_results: string[];
  }