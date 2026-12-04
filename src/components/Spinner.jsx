const Spinner = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="relative h-14 w-14">
      <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-violet-500 border-r-fuchsia-500" />
      <div className="absolute inset-2 animate-spin rounded-full border-4 border-transparent border-b-cyan-400 [animation-direction:reverse] [animation-duration:1.4s]" />
    </div>
  </div>
);

export default Spinner;
