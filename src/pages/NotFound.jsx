import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <h1 className="text-gradient animate-float font-display text-9xl font-bold">404</h1>
    <p className="mt-4 text-lg text-slate-400">Looks like this page skipped class.</p>
    <Link to="/" className="btn-primary mt-8">Back to home</Link>
  </div>
);

export default NotFound;
