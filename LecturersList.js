import React, { useState } from 'react';

export default function LecturersList({ lecturers, addLecturer, deleteLecturer }) {
    const [newLecturer, setNewLecturer] = useState({
        full_name: '',
        email: '',
        department: '',
    });

    const handleAdd = () => {
        if (!newLecturer.full_name || !newLecturer.email) return;
        addLecturer(newLecturer);
        setNewLecturer({ full_name: '', email: '', department: '' });
    };

    return ( <
        div >
        <
        div className = "mb-4" >
        <
        input className = "form-control mb-2"
        placeholder = "Full Name"
        value = { newLecturer.full_name }
        onChange = {
            (e) => setNewLecturer({...newLecturer, full_name: e.target.value }) }
        /> <
        input className = "form-control mb-2"
        placeholder = "Email"
        value = { newLecturer.email }
        onChange = {
            (e) => setNewLecturer({...newLecturer, email: e.target.value }) }
        /> <
        input className = "form-control mb-2"
        placeholder = "Department"
        value = { newLecturer.department }
        onChange = {
            (e) => setNewLecturer({...newLecturer, department: e.target.value }) }
        /> <
        button className = "btn btn-primary"
        onClick = { handleAdd } >
        Add Lecturer <
        /button> <
        /div>

        <
        div className = "row" > {
            lecturers.map((lecturer, i) => ( <
                div className = "col-md-4 mb-3"
                key = { i } >
                <
                div className = "card p-3" >
                <
                h5 > { lecturer.full_name } < /h5> <
                small > { lecturer.email } < /small> <
                br / >
                <
                small > { lecturer.department } < /small> <
                br / >
                <
                button className = "btn btn-sm btn-danger mt-2"
                onClick = {
                    () => deleteLecturer(i) } >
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