export default function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-red-600 border-t-transparent" />

        <p className="mt-4 text-slate-500">Memuat dashboard...</p>
      </div>
    </div>
  );
}
