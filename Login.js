import React, {
    useContext,
    useState,
} from 'react';

import { useNavigate } from 'react-router-dom';

import { AuthContext } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async(e) => {
        e.preventDefault();
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (res.ok) {
            login(data.token);
            navigate('/'); // Redirect after login
        } else {
            alert(data.error || data.message || 'Login failed');
        }
    };

    return ( <
        div className = "card p-4 mx-auto"
        style = {
            { maxWidth: 520 } } >
        <
        h3 > Login < /h3> <
        form onSubmit = { handleLogin } >
        <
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
        button className = "btn btn-primary" > Login < /button> <
        /form> <
        /div>
    );
}