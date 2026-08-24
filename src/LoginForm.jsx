import { useState } from "react";

function LoginForm() {
    const [form, setForm] = useState({ email: "", password: "" });

    function handleChange(e) {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    return (
        <form>
            <input name="email" value={form.email} onChange={handleChange} />
            <input name="password" value={form.password} onChange={handleChange} />
            <button>Log In</button>
        </form>
    );
}

export default LoginForm;
