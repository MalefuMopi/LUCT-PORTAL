import React from 'react';

export default function UniversityHeader() {
    return ( <
        header className = "header" >
        <
        div className = "container d-flex justify-content-between align-items-center" >
        <
        div >
        <
        h4 className = "mb-0" > LUCT University Portal < /h4> <
        small > Student & Lecturer Dashboard < /small> <
        /div> <
        div >
        <
        a className = "btn btn-light btn-sm me-2"
        href = "/login" > Login < /a> <
        a className = "btn btn-outline-light btn-sm"
        href = "/register" > Register < /a> <
        /div> <
        /div> <
        /header>
    );
}