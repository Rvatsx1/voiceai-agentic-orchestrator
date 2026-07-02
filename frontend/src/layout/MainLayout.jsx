import Sidebar from "./Sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100">

      <Sidebar />

      <main className="ml-72 p-8">
        {children}
      </main>

    </div>
  );
}