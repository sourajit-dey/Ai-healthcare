export const doctors = [
  {
    id: "dr-arnab-chatterjee",
    name: "Dr. Arnab Chatterjee",
    specialisation: "Cardiologist",
    qualification: "MBBS, MD Cardiology (IPGME&R)",
    nmc_number: "WB-2019-04821",
    nmc_verified: true,
    clinic_name: "Chatterjee Heart Care Centre",
    address: "DD-14, Sector 3, Salt Lake, Kolkata - 700106",
    city: "Kolkata",
    area: "Salt Lake",
    phone: "033-2337-XXXX",
    languages: ["Bengali", "Hindi", "English"],
    fee: 700,
    experience: 8,
    conditions: ["Chest Pain", "Hypertension", "ECG Abnormality", "Heart Palpitations"],
    satisfaction_rate: 94,
    total_reviews: 47,
    avg_visits: 2.1,
    condition_breakdown: [
      { condition: "Chest Pain", rate: 91, count: 23 },
      { condition: "Hypertension", rate: 96, count: 15 },
      { condition: "ECG Abnormality", rate: 88, count: 9 }
    ],
    reviews: [
      { id: "r1", patient_area: "Salt Lake", condition: "Chest Pain", outcome: "fully_improved", visits: "2-3 visits", communication: "Explained very clearly", would_revisit: true, comment: "I thought my chest pain was gas trouble for months. Dr. Chatterjee ran proper tests and explained everything clearly. Fully recovered after treatment.", month_year: "January 2025", verified: true },
      { id: "r2", patient_area: "Bidhannagar", condition: "Hypertension", outcome: "fully_improved", visits: "4+ visits", communication: "Explained very clearly", would_revisit: true, comment: "My BP is now under control after 3 months of treatment. Very patient doctor.", month_year: "November 2024", verified: true },
      { id: "r3", patient_area: "Dum Dum", condition: "Heart Palpitations", outcome: "partially_improved", visits: "2-3 visits", communication: "Somewhat explained", would_revisit: true, comment: "Condition improved but still occasional episodes. Doctor is knowledgeable but clinic waiting time is long.", month_year: "February 2025", verified: true },
      { id: "r4", patient_area: "New Town", condition: "Chest Pain", outcome: "fully_improved", visits: "1 visit", communication: "Explained very clearly", would_revisit: true, comment: "Turned out to be muscular pain not cardiac. He explained the difference clearly and saved me from panic.", month_year: "March 2025", verified: true }
    ]
  },
  {
    id: "dr-priya-mukherjee",
    name: "Dr. Priya Mukherjee",
    specialisation: "Dermatologist",
    qualification: "MBBS, DVD (Calcutta Medical College)",
    nmc_number: "WB-2021-07634",
    nmc_verified: true,
    clinic_name: "Skin & You Clinic",
    address: "72/B MG Road, Koramangala, Bangalore - 560034",
    city: "Bangalore",
    area: "Koramangala",
    phone: "098300-XXXXX",
    languages: ["English", "Hindi", "Kannada"],
    fee: 500,
    experience: 5,
    conditions: ["Acne", "Eczema", "Skin Allergy", "Hair Fall"],
    satisfaction_rate: 91,
    total_reviews: 38,
    avg_visits: 2.4,
    condition_breakdown: [
      { condition: "Acne", rate: 94, count: 18 },
      { condition: "Eczema", rate: 87, count: 12 },
      { condition: "Skin Allergy", rate: 92, count: 8 }
    ],
    reviews: [
      { id: "r5", patient_area: "Koramangala", condition: "Acne", outcome: "fully_improved", visits: "2-3 visits", communication: "Explained very clearly", would_revisit: true, comment: "My acne cleared up in 6 weeks. She explained what was causing it and gave a clear skincare routine to follow.", month_year: "December 2024", verified: true },
      { id: "r6", patient_area: "Indiranagar", condition: "Eczema", outcome: "partially_improved", visits: "4+ visits", communication: "Explained very clearly", would_revisit: true, comment: "Eczema is much better but not fully gone. She told me it requires long term management which is fair.", month_year: "January 2025", verified: true },
      { id: "r7", patient_area: "HSR Layout", condition: "Hair Fall", outcome: "no_improvement", visits: "2-3 visits", communication: "Did not explain", would_revisit: false, comment: "Hair fall did not improve at all. Felt the consultation was very rushed.", month_year: "February 2025", verified: true }
    ]
  },
  {
    id: "dr-sanjoy-das",
    name: "Dr. Sanjoy Das",
    specialisation: "General Physician",
    qualification: "MBBS, DNB General Medicine",
    nmc_number: "DL-2017-02193",
    nmc_verified: true,
    clinic_name: "Das Family Clinic",
    address: "12/A Saket, New Delhi - 110017",
    city: "Delhi",
    area: "Saket",
    phone: "011-2641-XXXX",
    languages: ["Hindi", "English"],
    fee: 300,
    experience: 11,
    conditions: ["Fever", "Infection", "Diabetes", "General Checkup"],
    satisfaction_rate: 89,
    total_reviews: 124,
    avg_visits: 1.8,
    condition_breakdown: [
      { condition: "Fever & Infection", rate: 93, count: 67 },
      { condition: "Diabetes Management", rate: 84, count: 31 },
      { condition: "General Checkup", rate: 91, count: 26 }
    ],
    reviews: [
      { id: "r8", patient_area: "Saket", condition: "Fever", outcome: "fully_improved", visits: "1 visit", communication: "Explained very clearly", would_revisit: true, comment: "Had viral fever for 5 days. Dr. Das prescribed the right medicines and I recovered within 2 days. Very affordable consultation.", month_year: "January 2025", verified: true },
      { id: "r9", patient_area: "Dwarka", condition: "Diabetes", outcome: "partially_improved", visits: "4+ visits", communication: "Somewhat explained", would_revisit: true, comment: "Sugar levels are better but not fully controlled. He is trying different approaches which gives me hope.", month_year: "December 2024", verified: true },
      { id: "r10", patient_area: "Rohini", condition: "General Checkup", outcome: "fully_improved", visits: "1 visit", communication: "Explained very clearly", would_revisit: true, comment: "Went for annual checkup. Very thorough examination. Explained all reports in detail.", month_year: "February 2025", verified: true },
      { id: "r11", patient_area: "Vasant Kunj", condition: "Infection", outcome: "no_improvement", visits: "2-3 visits", communication: "Did not explain", would_revisit: false, comment: "Throat infection did not improve after two visits. Had to go to a different doctor eventually.", month_year: "March 2025", verified: true }
    ]
  },
  {
    id: "dr-reema-bose",
    name: "Dr. Reema Bose",
    specialisation: "Gynecologist",
    qualification: "MBBS, MS Obstetrics & Gynaecology",
    nmc_number: "MH-2018-05571",
    nmc_verified: true,
    clinic_name: "Bose Women's Health Clinic",
    address: "34 Turner Road, Bandra West, Mumbai - 400050",
    city: "Mumbai",
    area: "Bandra",
    phone: "098110-XXXXX",
    languages: ["Hindi", "Marathi", "English"],
    fee: 800,
    experience: 9,
    conditions: ["Pregnancy Care", "PCOS", "Menstrual Issues"],
    satisfaction_rate: 97,
    total_reviews: 83,
    avg_visits: 2.9,
    condition_breakdown: [
      { condition: "Pregnancy Care", rate: 98, count: 42 },
      { condition: "PCOS", rate: 94, count: 27 },
      { condition: "Menstrual Issues", rate: 96, count: 14 }
    ],
    reviews: [
      { id: "r12", patient_area: "Bandra", condition: "Pregnancy Care", outcome: "fully_improved", visits: "4+ visits", communication: "Explained very clearly", would_revisit: true, comment: "Dr. Bose handled my entire pregnancy journey. She was available even at odd hours. My delivery went smoothly thanks to her care.", month_year: "November 2024", verified: true },
      { id: "r13", patient_area: "Andheri", condition: "PCOS", outcome: "fully_improved", visits: "4+ visits", communication: "Explained very clearly", would_revisit: true, comment: "PCOS symptoms reduced significantly. She gave a holistic plan including diet, exercise, and medication.", month_year: "January 2025", verified: true },
      { id: "r14", patient_area: "Powai", condition: "Menstrual Issues", outcome: "partially_improved", visits: "2-3 visits", communication: "Explained very clearly", would_revisit: true, comment: "Irregular periods have become more regular but still not fully consistent. Treatment is ongoing.", month_year: "February 2025", verified: true },
      { id: "r15", patient_area: "Dadar", condition: "PCOS", outcome: "no_improvement", visits: "2-3 visits", communication: "Somewhat explained", would_revisit: false, comment: "Visited twice but saw no improvement. Felt she was too busy with too many patients. Might try another doctor.", month_year: "March 2025", verified: true }
    ]
  },
  {
    id: "dr-kaushik-roy",
    name: "Dr. Kaushik Roy",
    specialisation: "Orthopedic Surgeon",
    qualification: "MBBS, MS Orthopedics (NRS Medical College)",
    nmc_number: "TN-2020-09342",
    nmc_verified: true,
    clinic_name: "Roy Bone & Joint Centre",
    address: "15 Anna Nagar Main Road, Chennai - 600040",
    city: "Chennai",
    area: "Anna Nagar",
    phone: "097480-XXXXX",
    languages: ["Tamil", "English", "Hindi"],
    fee: 600,
    experience: 6,
    conditions: ["Knee Pain", "Back Pain", "Sports Injury", "Fracture"],
    satisfaction_rate: 88,
    total_reviews: 29,
    avg_visits: 3.2,
    condition_breakdown: [
      { condition: "Knee Pain", rate: 86, count: 14 },
      { condition: "Back Pain", rate: 91, count: 11 },
      { condition: "Sports Injury", rate: 83, count: 4 }
    ],
    reviews: [
      { id: "r16", patient_area: "Anna Nagar", condition: "Back Pain", outcome: "fully_improved", visits: "4+ visits", communication: "Explained very clearly", would_revisit: true, comment: "Had severe lower back pain for months. Dr. Roy gave physiotherapy exercises along with medicines. Much better now.", month_year: "January 2025", verified: true },
      { id: "r17", patient_area: "T. Nagar", condition: "Knee Pain", outcome: "partially_improved", visits: "2-3 visits", communication: "Explained very clearly", would_revisit: true, comment: "Knee pain is less but not gone completely. He said it needs long-term physiotherapy. Fair assessment.", month_year: "December 2024", verified: true },
      { id: "r18", patient_area: "Velachery", condition: "Sports Injury", outcome: "no_improvement", visits: "1 visit", communication: "Did not explain", would_revisit: false, comment: "Went for a football injury. Felt the doctor was dismissive. Just gave painkillers without proper examination.", month_year: "February 2025", verified: true }
    ]
  },
  {
    id: "dr-tanmoy-ghosh",
    name: "Dr. Tanmoy Ghosh",
    specialisation: "Neurologist",
    qualification: "MBBS, DM Neurology (NIMHANS)",
    nmc_number: "KA-2016-01847",
    nmc_verified: true,
    clinic_name: "Ghosh Neuro Clinic",
    address: "7/C Banjara Hills, Hyderabad - 500034",
    city: "Hyderabad",
    area: "Banjara Hills",
    phone: "040-2329-XXXX",
    languages: ["Telugu", "Hindi", "English"],
    fee: 1000,
    experience: 12,
    conditions: ["Headache & Migraine", "Vertigo", "Memory Issues", "Nerve Pain"],
    satisfaction_rate: 92,
    total_reviews: 61,
    avg_visits: 2.7,
    condition_breakdown: [
      { condition: "Headache & Migraine", rate: 94, count: 31 },
      { condition: "Vertigo", rate: 89, count: 18 },
      { condition: "Memory Issues", rate: 87, count: 12 }
    ],
    reviews: [
      { id: "r19", patient_area: "Banjara Hills", condition: "Headache & Migraine", outcome: "fully_improved", visits: "2-3 visits", communication: "Explained very clearly", would_revisit: true, comment: "Suffered from chronic migraines for years. Dr. Ghosh identified the triggers and gave me a treatment plan that actually worked.", month_year: "January 2025", verified: true },
      { id: "r20", patient_area: "Secunderabad", condition: "Vertigo", outcome: "fully_improved", visits: "2-3 visits", communication: "Explained very clearly", would_revisit: true, comment: "Vertigo episodes have stopped completely. He ran thorough tests before starting treatment. Very systematic approach.", month_year: "December 2024", verified: true },
      { id: "r21", patient_area: "Madhapur", condition: "Memory Issues", outcome: "partially_improved", visits: "4+ visits", communication: "Somewhat explained", would_revisit: true, comment: "My father's memory issues have slightly improved. Doctor is attentive but the recovery is slow. Still continuing treatment.", month_year: "February 2025", verified: true },
      { id: "r22", patient_area: "Jubilee Hills", condition: "Nerve Pain", outcome: "no_improvement", visits: "2-3 visits", communication: "Did not explain", would_revisit: false, comment: "Nerve pain in my arm did not improve. Medicines had side effects and doctor didn't seem interested in adjusting the treatment.", month_year: "March 2025", verified: true }
    ]
  }
];

export function getDoctorById(id) {
  return doctors.find(d => d.id === id);
}

export function getOutcomeLabel(outcome) {
  switch (outcome) {
    case 'fully_improved': return 'Fully Improved';
    case 'partially_improved': return 'Partially Improved';
    case 'no_improvement': return 'No Improvement';
    default: return outcome;
  }
}

export function getOutcomeIcon(outcome) {
  switch (outcome) {
    case 'fully_improved': return '✅';
    case 'partially_improved': return '🔄';
    case 'no_improvement': return '❌';
    default: return '•';
  }
}
