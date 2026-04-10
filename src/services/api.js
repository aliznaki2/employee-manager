// =============================================
// Local Data Store (no backend required)
// =============================================

let nextEmployeeId = 7;
let nextDepartmentId = 5;

let employees = [
  {
    id: 1,
    name: "Ali Znaki",
    email: "ali.znaki@gmail.com",
    phone: "+212 6 12 34 56 78",
    poste: "Frontend Developer",
    department: "Développement",
    status: "Actif",
    hireDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Sara Benali",
    email: "sara.benali@gmail.com",
    phone: "+212 6 98 76 54 32",
    poste: "UI/UX Designer",
    department: "Design",
    status: "Actif",
    hireDate: "2024-03-01",
  },
  {
    id: 3,
    name: "Youssef Amrani",
    email: "youssef.amrani@gmail.com",
    phone: "+212 6 55 44 33 22",
    poste: "Backend Developer",
    department: "Développement",
    status: "Actif",
    hireDate: "2023-11-20",
  },
  {
    id: 4,
    name: "Fatima Zahra",
    email: "fatima.zahra@gmail.com",
    phone: "+212 6 11 22 33 44",
    poste: "Chef de Projet",
    department: "Management",
    status: "Actif",
    hireDate: "2023-06-10",
  },
  {
    id: 5,
    name: "Karim Idrissi",
    email: "karim.idrissi@gmail.com",
    phone: "+212 6 77 88 99 00",
    poste: "Marketing Manager",
    department: "Marketing",
    status: "Inactif",
    hireDate: "2024-05-22",
  },
  {
    id: 6,
    name: "Nadia El Fassi",
    email: "nadia.elfassi@gmail.com",
    phone: "+212 6 66 55 44 33",
    poste: "RH Spécialiste",
    department: "Ressources Humaines",
    status: "Actif",
    hireDate: "2024-08-14",
  },
];

let departments = [
  { id: 1, name: "Développement", description: "Équipe de développement logiciel" },
  { id: 2, name: "Design", description: "Équipe UI/UX et design graphique" },
  { id: 3, name: "Marketing", description: "Marketing et communication" },
  { id: 4, name: "Ressources Humaines", description: "Gestion des ressources humaines" },
];

// Helper to simulate async behavior
const delay = (ms = 100) => new Promise((resolve) => setTimeout(resolve, ms));

// =============================================
// Fake API that mirrors axios response shape
// =============================================
const localApi = {
  async get(url) {
    await delay();

    if (url === "/employees") {
      return { data: [...employees] };
    }

    if (url === "/departments") {
      return { data: [...departments] };
    }

    // GET /employees/:id
    const employeeMatch = url.match(/^\/employees\/(\d+)$/);
    if (employeeMatch) {
      const id = parseInt(employeeMatch[1], 10);
      const emp = employees.find((e) => e.id === id);
      if (emp) return { data: { ...emp } };
      throw new Error("Employé non trouvé");
    }

    throw new Error(`Route inconnue: ${url}`);
  },

  async post(url, data) {
    await delay();

    if (url === "/employees") {
      const newEmployee = { ...data, id: nextEmployeeId++ };
      employees.push(newEmployee);
      return { data: { ...newEmployee } };
    }

    if (url === "/departments") {
      const newDept = { ...data, id: nextDepartmentId++ };
      departments.push(newDept);
      return { data: { ...newDept } };
    }

    throw new Error(`Route inconnue: ${url}`);
  },

  async put(url, data) {
    await delay();

    const employeeMatch = url.match(/^\/employees\/(\d+)$/);
    if (employeeMatch) {
      const id = parseInt(employeeMatch[1], 10);
      employees = employees.map((e) => (e.id === id ? { ...data, id } : e));
      return { data: { ...data, id } };
    }

    throw new Error(`Route inconnue: ${url}`);
  },

  async patch(url, data) {
    await delay();

    const deptMatch = url.match(/^\/departments\/(\d+)$/);
    if (deptMatch) {
      const id = parseInt(deptMatch[1], 10);
      departments = departments.map((d) =>
        d.id === id ? { ...d, ...data } : d
      );
      const updated = departments.find((d) => d.id === id);
      return { data: { ...updated } };
    }

    throw new Error(`Route inconnue: ${url}`);
  },

  async delete(url) {
    await delay();

    const employeeMatch = url.match(/^\/employees\/(\d+)$/);
    if (employeeMatch) {
      const id = parseInt(employeeMatch[1], 10);
      employees = employees.filter((e) => e.id !== id);
      return { data: {} };
    }

    const deptMatch = url.match(/^\/departments\/(\d+)$/);
    if (deptMatch) {
      const id = parseInt(deptMatch[1], 10);
      departments = departments.filter((d) => d.id !== id);
      return { data: {} };
    }

    throw new Error(`Route inconnue: ${url}`);
  },
};

export default localApi;
