const FormField = ({ label, name, error, children, ...inputProps }) => (
  <div>
    <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-300">
      {label}
    </label>
    {children ?? <input id={name} name={name} className={`field ${error ? "field-error" : ""}`} {...inputProps} />}
    <div className={`grid transition-all duration-300 ${error ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
      <p className="overflow-hidden pt-1.5 text-xs text-rose-300">{error}</p>
    </div>
  </div>
);

export default FormField;
