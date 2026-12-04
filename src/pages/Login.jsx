import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import AuthCard from "../components/AuthCard";
import FormField from "../components/FormField";
import GoogleButton from "../components/GoogleButton";
import Dots from "../components/Dots";
import { firebaseMessage, validateEmail, validateLogin } from "../utils/validate";

const Login = () => {
  const { signInUser, signInWithGoogle, resetPassword, setLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [info, setInfo] = useState("");

  const handleChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (errors[e.target.name]) setErrors(validateLogin(next));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setInfo("");
    const found = validateLogin(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      await signInUser(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(firebaseMessage(err));
      setLoading(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setServerError("");
    try {
      await signInWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(firebaseMessage(err));
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    setServerError("");
    setInfo("");
    const emailErr = validateEmail(form.email);
    if (emailErr) {
      setErrors({ ...errors, email: emailErr + " to reset your password" });
      return;
    }
    try {
      await resetPassword(form.email);
      setInfo("Password reset email sent. Check your inbox.");
    } catch (err) {
      setServerError(firebaseMessage(err));
    }
  };

  return (
    <AuthCard title="Welcome back" subtitle="Log in to see your study plan.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Email" name="email" type="email" value={form.email}
          onChange={handleChange} error={errors.email} placeholder="you@example.com" />
        <FormField label="Password" name="password" type="password" value={form.password}
          onChange={handleChange} error={errors.password} />
        <div className="text-right">
          <button type="button" onClick={handleForgot} className="link text-sm">
            Forgot password?
          </button>
        </div>

        {serverError && <p className="alert-error">{serverError}</p>}
        {info && <p className="alert-success">{info}</p>}

        <button type="submit" disabled={submitting}
          className="btn-primary w-full">
          {submitting ? <><Dots /> Logging in</> : "Log in →"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs tracking-widest text-slate-500">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" /> OR <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>
      <GoogleButton onClick={handleGoogle} disabled={submitting} />

      <p className="mt-6 text-center text-sm text-slate-400">
        New to StudyNest?{" "}
        <Link to="/register" className="link">Create an account</Link>
      </p>
    </AuthCard>
  );
};

export default Login;
