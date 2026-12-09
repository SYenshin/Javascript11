const employees = [
  {
    id: 1,
    name: 'Oliver James',
    age: 29,
    department: 'Development',
    isActive: true,
    projects: ['Website', 'Mobile App', 'API'],
    salary: 3500,
    hobbies: ['football', 'reading'],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: 'Emma Wilson',
    age: 25,
    department: 'Design',
    isActive: true,
    projects: ['Mobile App', 'Brand Identity'],
    salary: 2800,
    hobbies: ['painting', 'photography', 'traveling'],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: 'Noah Brown',
    age: 34,
    department: 'Development',
    isActive: false,
    projects: ['API', 'CRM System', 'Website'],
    salary: 4200,
    hobbies: ['gaming', 'chess'],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: 'Ava Taylor',
    age: 27,
    department: 'Marketing',
    isActive: true,
    projects: ['Brand Identity', 'Social Media'],
    salary: 3100,
    hobbies: ['reading', 'yoga'],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: 'Liam Martin',
    age: 31,
    department: 'Finance',
    isActive: true,
    projects: ['Budget Planning', 'CRM System'],
    salary: 3900,
    hobbies: ['cycling', 'football'],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: 'Sophia White',
    age: 24,
    department: 'Design',
    isActive: false,
    projects: ['Website', 'Mobile App'],
    salary: 2500,
    hobbies: ['photography', 'drawing', 'reading'],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: 'Lucas Anderson',
    age: 28,
    department: 'Marketing',
    isActive: true,
    projects: ['Social Media', 'Email Campaign'],
    salary: 3300,
    hobbies: ['gaming', 'traveling'],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: 'Mia Thompson',
    age: 32,
    department: 'Development',
    isActive: true,
    projects: ['API', 'CRM System'],
    salary: 4500,
    hobbies: ['yoga', 'reading', 'cycling'],
    worksRemotely: true,
    experience: 8,
  },
];
// ---------------------------1. Робота з reduce()--------------------------
const arrayActiveEmployee = employees.reduce((acc, item) => {
  if (item.isActive) {
    acc.push(item.name);
  }
  return acc;
}, []);
console.log(arrayActiveEmployee);
const totalSalary = employees.reduce((acc, employee) => {
  let sum = acc + employee.salary;
  return sum;
}, 0);
console.log(totalSalary);
const filteredEmployees = employees.reduce(
  (acc, employee) => {
    if (employee.worksRemotely) {
      acc.remote.push(employee.name);
    } else {
      acc.office.push(employee.name);
    }
    return acc;
  },
  {
    remote: [],
    office: [],
  }
);
console.log(filteredEmployees);
const objectEmployee = employees.reduce((acc, employee) => {
  if (!acc[employee.department]) {
    acc[employee.department] = [];
  }
  acc[employee.department].push(employee.name);
  return acc;
}, {});
console.log(objectEmployee);
// ---------------------------2. Робота з flatMap() та filter()--------------------------
const allProjects = employees.flatMap(({ projects }) => projects);
console.log(allProjects);
const allHobbies = employees.flatMap(({ hobbies }) => hobbies);
console.log(allHobbies);
const uniqueHobbies = allHobbies.filter((item, idx) => {
  return allHobbies.indexOf(item) === idx;
});
console.log(uniqueHobbies);
// ---------------------------3. Додаткове завдання — reduce()--------------------------
const employeeCountByDepartment = employees.reduce((acc, employee) => {
  if (acc[employee.department]) {
    acc[employee.department]++;
  } else {
    acc[employee.department] = 1;
  }
  return acc;
}, {});
console.log(employeeCountByDepartment);
