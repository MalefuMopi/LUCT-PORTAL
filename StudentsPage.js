import React, {
    useEffect,
    useState,
} from 'react';

import StudentsList from '../components/StudentsList';

export default function StudentsPage() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch('/api/students')
            .then((res) => res.json())
            .then((data) => setStudents(data))
            .catch(() => {});
    }, []);

    // Function to add a student
    const addStudent = (student) => {
        setStudents((prevStudents) => [...prevStudents, student]);
    };

    // Function to delete a student by index
    const deleteStudent = (index) => {
        setStudents((prevStudents) => prevStudents.filter((_, i) => i !== index));
    };

    return ( <
        div >
        <
        h3 > Students < /h3> <
        StudentsList students = { students }
        addStudent = { addStudent }
        deleteStudent = { deleteStudent }
        /> <
        /div>
    );
}