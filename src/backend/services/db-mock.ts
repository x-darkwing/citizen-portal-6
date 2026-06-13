export const mockDb = {
  users: [
    { 
      id: 'citizen_1', 
      cnic: '12345-6789012-3',
      email: 'citizen@gov.local', 
      password: 'password123', 
      name: 'Ahmed Khan', 
      phone: '+92 300 1234567',
      dob: '1985-10-15',
      address: 'House 42, Block C, Islamabad'
    },
  ],
  services: [
    { id: 'srv_1', name: 'Birth Certificate Application', department: 'NADRA', processingTime: '7-14 Days', category: 'Identity' },
    { id: 'srv_2', name: 'Driving License Renewal', department: 'Traffic Police', processingTime: '48 Hours', category: 'Transport' },
    { id: 'srv_3', name: 'Domicile Certificate', department: 'District Admin', processingTime: '7 Days', category: 'Identity' },
    { id: 'srv_4', name: 'Property Tax Payment', department: 'Excise & Taxation', processingTime: 'Instant', category: 'Taxes' },
    { id: 'srv_5', name: 'Voter Registration', department: 'Elections Commission', processingTime: '30 Days', category: 'Civic' },
    { id: 'srv_6', name: 'Report Infrastructure Issue', department: 'Public Works', processingTime: '1 Week', category: 'Complaints' },
  ],
  complaints: [] as any[],
  tickets: [
    { id: 'TKT-1029', title: 'Streetlight Not Working', status: 'In Progress', date: '2023-10-24', type: 'Infrastructure' },
    { id: 'TKT-0982', title: 'Tax Query', status: 'Completed', date: '2023-09-15', type: 'Taxes' }
  ],
  documents: [
    { id: 'DOC-1', name: 'National ID (CNIC)', issueDate: '2015-05-20', status: 'Valid', icon: 'IdCard' },
    { id: 'DOC-2', name: 'Driving License', issueDate: '2018-11-10', status: 'Valid', icon: 'Car' },
    { id: 'DOC-3', name: 'COVID-19 Vaccination Certificate', issueDate: '2021-08-05', status: 'Valid', icon: 'ShieldPlus' },
  ],
  bills: [
    { id: 'BILL-E1', provider: 'Electricity (IESCO)', amount: 4500, dueDate: '2023-11-15', status: 'Unpaid' },
    { id: 'BILL-G1', provider: 'Gas (SNGPL)', amount: 1200, dueDate: '2023-11-10', status: 'Paid' },
    { id: 'BILL-W1', provider: 'Water (WASA)', amount: 800, dueDate: '2023-11-18', status: 'Unpaid' },
  ]
};

export const simulateDbDelay = () => new Promise(resolve => setTimeout(resolve, 600));
