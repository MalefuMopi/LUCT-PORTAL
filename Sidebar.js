import React from 'react';

export default function Sidebar() {
    return ( <
        aside className = "sidebar p-3" >
        <
        h5 > Navigation < /h5> <
        ul className = "nav flex-column" >
        <
        li className = "nav-item" > < a className = "nav-link"
        href = "/" > Dashboard < /a></li >
        <
        li className = "nav-item" > < a className = "nav-link"
        href = "/students" > Students < /a></li >
        <
        li className = "nav-item" > < a className = "nav-link"
        href = "/lecturers" > Lecturers < /a></li >
        <
        li className = "nav-item" > < a className = "nav-link"
        href = "/reports" > Reports < /a></li >
        <
        /ul> <
        /aside>
    );
}