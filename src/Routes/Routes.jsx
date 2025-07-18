import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout/MainLayout";
import Home from "../Pages/Home/Home/Home";
import AuthLayout from "../Layouts/AuthLayout/AuthLayout";
import Login from "../Pages/Authentication/Login/Login";
import Register from "../Pages/Authentication/Register/Register";
import PrivateRoutes from "./PrivateRoutes";
import DashboardLayout from "../Layouts/DashboardLayout/DashboardLayout";
import Users from "../Pages/Dashboard/Users";
import DashboardHome from "../Pages/Dashboard/DashboardHome";
import StudySession from "../Pages/StudySession/StudySession";
import SessionDetails from "../Pages/Home/SessionDetails/SessionDetails";
import Payment from "../Pages/Payment/Payment";
import BeATutor from "../Pages/Be A Tutor/BeATutor";
import PendingTutors from "../Pages/PendingTutors/PendingTutors";
import AllTutors from "../Pages/Dashboard/AllTutors";
import AddNewSession from "../Pages/AddNewSession/AddNewSession";
import PendingSessions from "../Pages/PendingSessions/PendingSessions";
import AllSessions from "../Pages/Dashboard/AllSessions";
import RejectedSessions from "../Pages/Dashboard/RejectedSessions";
import EditSession from "../Pages/EditSession/EditSession";
import MySessions from "../Pages/Dashboard/MySessions";
import MyBookedSessions from "../Pages/Dashboard/MyBookedSessions";
import CreateNote from "../Pages/Dashboard/CreateNote";
import MyNotes from "../Pages/Dashboard/MyNotes";
import AllTutor from "../Pages/All Tutor/AllTutor";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "study-sessions",
        element: (
          <PrivateRoutes>
            <StudySession></StudySession>
          </PrivateRoutes>
        ),
      },
      {
        path: "/study-sessions/:id",
        element: <PrivateRoutes><SessionDetails></SessionDetails></PrivateRoutes>
      },
      {
        path:'payment/:id',
        Component: Payment
      },
      {
        path: 'be-a-tutor',
        element: <PrivateRoutes><BeATutor></BeATutor></PrivateRoutes>
      },
      {
        path: 'edit-session/:id',
        element:<PrivateRoutes><EditSession></EditSession></PrivateRoutes>
      },
      {
        path: 'all-tutor',
        Component: AllTutor
      }
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoutes>
        <DashboardLayout></DashboardLayout>
      </PrivateRoutes>
    ),
    children: [
      {
        index: true,
        Component: DashboardHome,
      },
      {
        path: "users",
        Component: Users,
      },
      {
        path: "pending-tutors",
        Component: PendingTutors
      },
      {
        path: 'all-tutors',
        Component: AllTutors
      },
      {
        path: 'pending-sessions',
        Component: PendingSessions
      },
      {
        path: 'all-sessions',
        Component: AllSessions
      },
      {
        path: 'my-rejected-sessions',
        Component: RejectedSessions
      },
      {
        path: 'add-new-session',
        Component: AddNewSession
      },
      {
        path: 'my-sessions',
        Component: MySessions
      },
      {
        path: 'my-booked-sessions',
        Component: MyBookedSessions
      },
      {
        path: 'create-a-note',
        Component: CreateNote
      },
      {
        path: 'my-notes',
        Component: MyNotes
      }
    ],
  },
]);
