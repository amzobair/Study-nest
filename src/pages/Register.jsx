import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import AuthCard from "../components/AuthCard";
import FormField from "../components/FormField";
import GoogleButton from "../components/GoogleButton";
import Dots from "../components/Dots";
import { firebaseMessage, validateRegister } from "../utils/validate";

const initialForm = { name: "", email: "", password: "", confirmPassword: "", terms: false };

const Register = () => {
  const { createUser, updateUserProfile, signInWithGoogle, setUser, setLoading } = useAuth();
  const navigate = useNavigate();

  // Controlled form state
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    // Live validation once a field has been touched
    if (touched[name]) setErrors(validateRegister(next));
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
    setErrors(validateRegister(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const found = validateRegister(form);
    setErrors(found);
    setTouched({ name: true, email: true, password: true, confirmPassword: true, terms: true });
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      const result = await createUser(form.email, form.password);
      await updateUserProfile({ displayName: form.name.trim() });
      setUser({ ...result.user, displayName: form.name.trim() });
      setForm(initialForm);
      navigate("/dashboard");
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
      navigate("/dashboard");
    } catch (err) {
      setServerError(firebaseMessage(err));
      setLoading(false);
    }
  };

  const show = (field) => (touched[field] ? errors[field] : "");

  return (
    <AuthCard title="Create your account" subtitle="Start planning your study sessions today.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Full name" name="name" value={form.name}
          onChange={handleChange} onBlur={handleBlur} error={show("name")} placeholder="Jane Doe" />
        <FormField label="Email" name="email" type="email" value={form.email}
          onChange={handleChange} onBlur={handleBlur} error={show("email")} placeholder="you@example.com" />
        <FormField label="Password" name="password" type={showPassword ? "text" : "password"}
          value={form.password} onChange={handleChange} onBlur={handleBlur} error={show("password")}
          placeholder="At least 6 chars, A-z and 0-9" />
        <FormField label="Confirm password" name="confirmPassword" type={showPassword ? "text" : "password"}
          value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur}
          error={show("confirmPassword")} />

        <label className="flex items-center gap-2 text-sm text-slate-400">
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
          Show passwords
        </label>

        <div>
          <label className="flex items-center gap-2 text-sm text-slate-400">
            <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} onBlur={handleBlur} />
            I accept the terms and conditions
          </label>
          {show("terms") && <p className="mt-1 text-xs text-rose-300">{errors.terms}</p>}
        </div>

        {serverError && <p className="alert-error">{serverError}</p>}

        <button type="submit" disabled={submitting}
          className="btn-primary w-full">
          {submitting ? <><Dots /> Creating account</> : "Create account →"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs tracking-widest text-slate-500">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" /> OR <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>
      <GoogleButton onClick={handleGoogle} disabled={submitting} />

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link to="/login" className="link">Log in</Link>
      </p>
    </AuthCard>
  );
};

export default Register;
