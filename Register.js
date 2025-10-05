import React, {
    useContext,
    useState,
} from 'react';

import { useNavigate } from 'react-router-dom';

import { AuthContext } from '../context/AuthContext';

export default function Register() {
    const [full_name, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleRegister = async(e) => {
        e.preventDefault();
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ full_name, email, password }),
        });
        const data = await res.json();
        if (res.ok) {
            login(data.token);
            navigate('/'); // Redirect after register/login
        } else {
            alert(data.error || data.message || 'Registration failed');
        }
    };

    return ( <
        div className = "card p-4 mx-auto"
        style = {
            { maxWidth: 520 } } >
        <
        h3 > Register < /h3> <
        form onSubmit = { handleRegister } >
        <
        div className = "mb-3" >
        <
        label > Full Name < /label> <
        input className = "form-control"
        value = { full_name }
        onChange = { e => setFullName(e.target.value) }
        required /
        >
        <
        /div> <
        div className = "mb-3" >
        <
        label > Email < /label> <
        input className = "form-control"
        value = { email }
        onChange = { e => setEmail(e.target.value) }
        required /
        >
        <
        /div> <
        div className = "mb-3" >
        <
        label > Password < /label> <
        input type = "password"
        className = "form-control"
        value = { password }
        onChange = { e => setPassword(e.target.value) }
        required /
        >
        <
        /div> <
        button className = "btn btn-primary" > Register < /button> <
        /form> <
        /div>
    );
}