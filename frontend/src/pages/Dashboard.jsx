import MainLayout from "../layout/MainLayout";

export default function Dashboard() {
  return (
    <MainLayout>

      <h1 className="text-4xl font-bold">
        Dashboard
      </h1>

      <p className="text-slate-500 mt-2">
        Executive overview of your AI sales campaigns.
      </p>

    </MainLayout>
  );
}