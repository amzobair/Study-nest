const code = "rounded bg-white/10 px-1.5 py-0.5 text-violet-200";

const SetupNotice = () => (
  <div className="flex min-h-screen items-center justify-center px-4">
    <div className="glass max-w-lg animate-scale-in border-amber-400/30 p-8">
      <h1 className="text-2xl font-bold text-white">⚙️ Firebase is not configured</h1>
      <p className="mt-2 text-sm text-slate-400">StudyNest needs your Firebase keys to run. Add them, then restart the dev server.</p>
      <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm text-slate-300">
        <li>Copy <code className={code}>.env.example</code> to a new file named <code className={code}>.env</code> in the project root.</li>
        <li>Firebase Console → Project settings → Your apps → Web app: paste the config values into <code className={code}>.env</code>.</li>
        <li>Stop the server (Ctrl + C) and run <code className={code}>npm run dev</code> again.</li>
      </ol>
    </div>
  </div>
);

export default SetupNotice;
