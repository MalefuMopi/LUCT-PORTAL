// src/components/ReportsList.js
import React, { useState } from 'react';

export default function ReportsList({ reports, addReport, deleteReport }) {
    const [newReport, setNewReport] = useState({
        title: '',
        date: '',
        summary: '',
        author: '',
    });

    const handleAdd = () => {
        // Basic validation
        if (!newReport.title.trim() || !newReport.date || !newReport.summary.trim() || !newReport.author.trim()) {
            alert('Please fill in all fields.');
            return;
        }

        addReport(newReport);
        setNewReport({ title: '', date: '', summary: '', author: '' });
    };

    return ( <
        div > { /* Add New Report Form */ } <
        div className = "card shadow-sm mb-5 p-4" >
        <
        h4 className = "mb-3 text-primary" > Add New Report < /h4> <
        div className = "row g-3" >
        <
        div className = "col-md-6" >
        <
        input type = "text"
        className = "form-control"
        placeholder = "Report Title"
        value = { newReport.title }
        onChange = {
            (e) => setNewReport({...newReport, title: e.target.value }) }
        /> <
        /div> <
        div className = "col-md-3" >
        <
        input type = "date"
        className = "form-control"
        value = { newReport.date }
        onChange = {
            (e) => setNewReport({...newReport, date: e.target.value }) }
        /> <
        /div> <
        div className = "col-md-3" >
        <
        input type = "text"
        className = "form-control"
        placeholder = "Author"
        value = { newReport.author }
        onChange = {
            (e) => setNewReport({...newReport, author: e.target.value }) }
        /> <
        /div> <
        div className = "col-12" >
        <
        textarea className = "form-control"
        placeholder = "Summary"
        rows = { 3 }
        value = { newReport.summary }
        onChange = {
            (e) => setNewReport({...newReport, summary: e.target.value }) } >
        < /textarea> <
        /div> <
        /div> <
        button className = "btn btn-success mt-3"
        onClick = { handleAdd } >
        Add Report <
        /button> <
        /div>

        { /* Reports List */ } <
        div className = "row" > {
            reports.length === 0 ? ( <
                p className = "text-center" > No reports available. < /p>
            ) : (
                reports.map((r, i) => ( <
                    div className = "col-md-6 mb-4"
                    key = { i } >
                    <
                    div className = "card shadow-sm h-100" >
                    <
                    div className = "card-body d-flex flex-column" >
                    <
                    div className = "d-flex justify-content-between align-items-center mb-2" >
                    <
                    h5 className = "card-title mb-0" > { r.title } < /h5> <
                    small className = "text-muted" > { new Date(r.date).toLocaleDateString() } < /small> <
                    /div> <
                    p className = "card-text flex-grow-1" > { r.summary } < /p> <
                    small className = "text-secondary mb-3" > Author: { r.author } < /small> <
                    button className = "btn btn-sm btn-danger align-self-start"
                    onClick = {
                        () => deleteReport(i) } >
                    Delete <
                    /button> <
                    /div> <
                    /div> <
                    /div>
                ))
            )
        } <
        /div> <
        /div>
    );
}