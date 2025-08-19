import Header from "@/components/Header";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/tasks/_layout")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Top navigation/header */}
      <Header />

      {/* Main content area */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="rounded-lg bg-white shadow p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
