import { LayoutGuide } from '../lib';

export default function Page() {
  return (
    <main className="relative min-h-screen w-full p-8 flex items-center justify-center">
      <LayoutGuide preset="figma-desktop" fixed={true} />
      <div className="relative z-10 text-center space-y-4 max-w-lg">
        <h1 className="text-2xl font-bold text-slate-100">Layout Guide Package Sandbox</h1>
        <p className="text-sm text-slate-400">
          The landing page UI has been removed as requested. You can test your pure code component here or build a custom landing page later.
        </p>
      </div>
    </main>
  );
}
