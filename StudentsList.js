import React, { useState } from 'react';

export default function StudentsList({ students, addStudent, deleteStudent }) {
    const [newStudent, setNewStudent] = useState({
        full_name: '',
        email: '',
        faculty: '',
        year: ''
    });

    const handleAdd = () => {
        if (!newStudent.full_name || !newStudent.email) return;

        const studentToAdd = {
            ...newStudent,
            year: newStudent.year ? Number(newStudent.year) : ''
        };

        addStudent(studentToAdd);
        setNewStudent({ full_name: '', email: '', faculty: '', year: '' });
    };

    return ( <
        div >
        <
        h3 > Students < /h3>

        <
        div className = "mb-4" >
        <
        input className = "form-control mb-2"
        placeholder = "Full Name"
        value = { newStudent.full_name }
        onChange = {
            (e) => setNewStudent({...newStudent, full_name: e.target.value }) }
        /> <
        input className = "form-control mb-2"
        placeholder = "Email"
        value = { newStudent.email }
        onChange = {
            (e) => setNewStudent({...newStudent, email: e.target.value }) }
        /> <
        input className = "form-control mb-2"
        placeholder = "Faculty"
        value = { newStudent.faculty }
        onChange = {
            (e) => setNewStudent({...newStudent, faculty: e.target.value }) }
        /> <
        input className = "form-control mb-2"
        type = "number"
        placeholder = "Year"
        value = { newStudent.year }
        onChange = {
            (e) => setNewStudent({...newStudent, year: e.target.value }) }
        /> <
        button className = "btn btn-primary"
        onClick = { handleAdd } >
        Add Student <
        /button> <
        /div>

        <
        div className = "row" > {
            students.map((s, i) => ( <
                div className = "col-md-4 mb-3"
                key = { i } >
                <
                div className = "card p-3" >
                <
                h5 > { s.full_name } < /h5> <
                small > { s.email } < /small> <
                br / >
                <
                small > { s.faculty }•
                Year { s.year } <
                /small> <
                br / >
                <
                button className = "btn btn-sm btn-danger mt-2"
                onClick = {
                    () => deleteStudent(i) } >
                Delete <
                /button> <
                /div> <
                /div>
            ))
        } <
        /div> <
        /div>
    );
}