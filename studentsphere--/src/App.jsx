import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentForm from "./pages/StudentForm";
import StudentDetails from "./pages/StudentDetails";
import Weather from "./pages/Weather";
import Settings from "./pages/Settings";

export default function App() {

  return (

    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/students" element={<Students />} />

        <Route
          path="/students/new"
          element={<StudentForm />}
        />

        <Route
          path="/students/:id/edit"
          element={<StudentForm />}
        />

        <Route
          path="/students/:id"
          element={<StudentDetails />}
        />

        <Route
          path="/weather"
          element={<Weather />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Route>

    </Routes>

  );

}