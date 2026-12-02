import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const StudentsContext = createContext(null);

const starterStudents = [
  {
    id: 1,
    firstName: "Emma",
    lastName: "Johnson",
    email: "emma.johnson@example.com",
    phone: "+91 9876543210",
    age: 22,
    gender: "Female",
    address: "12 Main Street",
    city: "Kozhikode",
    state: "Kerala",
    course: "Computer Science",
    joined: "2025-06-12",
    image: "https://i.pravatar.cc/100?img=47"
  },
  {
    id: 2,
    firstName: "Olivia",
    lastName: "Brown",
    email: "olivia.brown@example.com",
    phone: "+91 9876543211",
    age: 21,
    gender: "Female",
    address: "24 Beach Road",
    city: "Kochi",
    state: "Kerala",
    course: "Business Administration",
    joined: "2025-07-02",
    image: "https://i.pravatar.cc/100?img=44"
  },
  {
    id: 3,
    firstName: "William",
    lastName: "Davis",
    email: "william.davis@example.com",
    phone: "+91 9876543212",
    age: 23,
    gender: "Male",
    address: "8 Park Avenue",
    city: "Kannur",
    state: "Kerala",
    course: "Information Technology",
    joined: "2025-08-15",
    image: "https://i.pravatar.cc/100?img=12"
  },
  {
    id: 4,
    firstName: "Sophia",
    lastName: "Wilson",
    email: "sophia.wilson@example.com",
    phone: "+91 9876543213",
    age: 20,
    gender: "Female",
    address: "5 Lake View",
    city: "Thrissur",
    state: "Kerala",
    course: "Data Science",
    joined: "2025-09-10",
    image: "https://i.pravatar.cc/100?img=49"
  },
  {
    id: 5,
    firstName: "James",
    lastName: "Taylor",
    email: "james.taylor@example.com",
    phone: "+91 9876543214",
    age: 24,
    gender: "Male",
    address: "19 Hill Road",
    city: "Kozhikode",
    state: "Kerala",
    course: "Computer Science",
    joined: "2025-10-05",
    image: "https://i.pravatar.cc/100?img=13"
  },
  {
    id: 6,
    firstName: "Ava",
    lastName: "Martin",
    email: "ava.martin@example.com",
    phone: "+91 9876543215",
    age: 22,
    gender: "Female",
    address: "2 Garden Lane",
    city: "Malappuram",
    state: "Kerala",
    course: "Commerce",
    joined: "2025-11-20",
    image: "https://i.pravatar.cc/100?img=45"
  },
  {
    id: 7,
    firstName: "Noah",
    lastName: "Thomas",
    email: "noah.thomas@example.com",
    phone: "+91 9876543216",
    age: 21,
    gender: "Male",
    address: "31 River Road",
    city: "Palakkad",
    state: "Kerala",
    course: "Mathematics",
    joined: "2025-12-01",
    image: "https://i.pravatar.cc/100?img=14"
  },
  {
    id: 8,
    firstName: "Mia",
    lastName: "Garcia",
    email: "mia.garcia@example.com",
    phone: "+91 9876543217",
    age: 20,
    gender: "Female",
    address: "7 Green Street",
    city: "Kozhikode",
    state: "Kerala",
    course: "English",
    joined: "2026-01-18",
    image: "https://i.pravatar.cc/100?img=48"
  }
];

export function StudentsProvider({ children }) {

  const [students, setStudents] = useState(() => {

    try {

      const saved = localStorage.getItem(
        "studentsphere-students"
      );

      return saved
        ? JSON.parse(saved)
        : starterStudents;

    } catch {

      return starterStudents;

    }

  });

  useEffect(() => {

    localStorage.setItem(
      "studentsphere-students",
      JSON.stringify(students)
    );

  }, [students]);

  const addStudent = (student) => {

    const newStudent = {
      ...student,
      id: Date.now(),
      joined:
        student.joined ||
        new Date().toISOString().slice(0, 10),
      image:
        student.image ||
        `https://i.pravatar.cc/100?u=${Date.now()}`
    };

    setStudents((current) => [
      newStudent,
      ...current
    ]);

    return newStudent;

  };

  const updateStudent = (id, changes) => {

    setStudents((current) =>
      current.map((student) =>
        student.id === Number(id)
          ? { ...student, ...changes }
          : student
      )
    );

  };

  const deleteStudent = (id) => {

    setStudents((current) =>
      current.filter(
        (student) => student.id !== Number(id)
      )
    );

  };

  const value = useMemo(
    () => ({
      students,
      addStudent,
      updateStudent,
      deleteStudent
    }),
    [students]
  );

  return (

    <StudentsContext.Provider value={value}>

      {children}

    </StudentsContext.Provider>

  );

}

export function useStudentsContext() {

  const value = useContext(StudentsContext);

  if (!value) {
    throw new Error(
      "useStudentsContext must be used inside StudentsProvider"
    );
  }

  return value;

}