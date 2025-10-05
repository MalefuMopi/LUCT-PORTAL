// src/pages/ReportsPage.js
import React, {
    useEffect,
    useState,
} from 'react';

import ReportsList from '../components/ReportsList';

export default function ReportsPage() {
    const [reports, setReports] = useState([]);

    useEffect(() => {
        fetch('/api/reports')
            .then((r) => r.json())
            .then((data) => setReports(data))
            .catch(() => {
                // fallback sample reports if API fails
                setReports([{
                        title: 'Annual Financial Report',
                        date: '2024-01-15',
                        summary: 'Summary of the financial year 2023, including revenue, expenses, and net profit.',
                        author: 'Finance Department',
                    },
                    {
                        title: 'Student Enrollment Overview',
                        date: '2024-02-20',
                        summary: 'Trends and statistics on student enrollment across all faculties.',
                        author: 'Registrar Office',
                    },
                ]);
            });
    }, []);

    const addReport = (report) => {
        setReports([...reports, report]);
    };

    const deleteReport = (index) => {
        setReports(reports.filter((_, i) => i !== index));
    };

    return ( <
        div className = "container my-5" >
        <
        h2 className = "mb-4 text-center" > Reports Dashboard < /h2> <
        ReportsList reports = { reports }
        addReport = { addReport }
        deleteReport = { deleteReport }
        /> <
        /div>
    );
}