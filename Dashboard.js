import React, { useState } from 'react';

import StudentsList from '../components/StudentsList';

export default function Dashboard() {
    const [tab, setTab] = useState('students');
    const [students, setStudents] = useState([
        { full_name: 'Thabo Mokoena', email: 'thabo@luct.edu.ls', faculty: 'IT', year: 2 },
        { full_name: 'Palesa Mahlatsi', email: 'palesa@luct.edu.ls', faculty: 'Business', year: 3 },
        { full_name: 'Lerato Nkoana', email: 'lerato@luct.edu.ls', faculty: 'Science', year: 1 },
        { full_name: 'Kabelo Mohapi', email: 'kabelo@luct.edu.ls', faculty: 'Engineering', year: 4 },
        { full_name: 'Mpho Khama', email: 'mpho@luct.edu.ls', faculty: 'Education', year: 2 },
        { full_name: 'Tshepo Dlamini', email: 'tshepo@luct.edu.ls', faculty: 'Law', year: 3 },
        { full_name: 'Naledi Motsoahae', email: 'naledi@luct.edu.ls', faculty: 'Health Sciences', year: 1 },
        { full_name: 'Khotso Makhetha', email: 'khotso@luct.edu.ls', faculty: 'IT', year: 4 },
        { full_name: 'Pule Mahlangu', email: 'pule@luct.edu.ls', faculty: 'Business', year: 2 },
        { full_name: 'Boitumelo Seema', email: 'boitumelo@luct.edu.ls', faculty: 'Science', year: 3 },
    ]);

    const addStudent = (student) => setStudents([...students, student]);
    const deleteStudent = (index) => setStudents(students.filter((_, i) => i !== index));

    return ( <
        div className = "container mt-4" >
        <
        h2 > Dashboard < /h2> <
        div >
        <
        button onClick = {
            () => setTab('students') } > Students < /button> <
        /div>

        <
        div > {
            tab === 'students' && ( <
                StudentsList students = { students }
                addStudent = { addStudent }
                deleteStudent = { deleteStudent }
                />
            )
        } <
        /div> <
        /div>
    );
}