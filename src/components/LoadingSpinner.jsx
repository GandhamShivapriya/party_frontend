export default function LoadingSpinner({ fullScreen = false }) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-bgLight dark:bg-bgDark">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary border-t-accent rounded-full animate-spin" />
          <p className="text-primary dark:text-accent font-heading font-semibold text-lg">Loading...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center items-center py-12">
      <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin" />
    </div>
  );
}
