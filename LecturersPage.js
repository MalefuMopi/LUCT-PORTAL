import React, {
    useEffect,
    useState,
} from 'react';

import LecturersList from '../components/LecturersList';

export default function LecturersPage() {
    const [lecturers, setLecturers] = useState([]);

    useEffect(() => {
        fetch('/api/lecturers')
            .then((r) => r.json())
            .then((d) => setLecturers(d))
            .catch(() => {});
    }, []);

    const addLecturer = (lecturer) => {
        setLecturers([...lecturers, lecturer]);
    };

    const deleteLecturer = (index) => {
        setLecturers(lecturers.filter((_, i) => i !== index));
    };

    return ( <
        div >
        <
        h3 > Lecturers < /h3> <
        LecturersList lecturers = { lecturers }
        addLecturer = { addLecturer }
        deleteLecturer = { deleteLecturer }
        /> <
        /div>
    );
}