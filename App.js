import React from 'react';

import {
    BrowserRouter as Router,
    Route,
    Routes,
} from 'react-router-dom';

import Sidebar from './components/Sidebar';
import UniversityHeader from './components/UniversityHeader';
import { AuthProvider } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import LecturersPage from './pages/LecturersPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportsPage from './pages/ReportsPage';
import StudentsPage from './pages/StudentsPage';

export default function App() {
    return ( <
        AuthProvider >
        <
        Router >
        <
        UniversityHeader / >
        <
        div className = "d-flex" >
        <
        Sidebar / >
        <
        div className = "content flex-fill" >
        <
        Routes >
        <
        Route path = "/"
        element = { < Dashboard / > }
        /> <
        Route path = "/students"
        element = { < StudentsPage / > }
        /> <
        Route path = "/lecturers"
        element = { < LecturersPage / > }
        /> <
        Route path = "/reports"
        element = { < ReportsPage / > }
        /> <
        Route path = "/login"
        element = { < Login / > }
        /> <
        Route path = "/register"
        element = { < Register / > }
        /> <
        /Routes> <
        /div> <
        /div> <
        /Router> <
        /AuthProvider>
    );
}