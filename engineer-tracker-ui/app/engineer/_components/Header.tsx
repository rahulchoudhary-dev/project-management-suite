export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Creative
          </span>{' '}
          Engineer Portal
        </h1>
        <p className="text-muted-foreground">
          Welcome back, User! Submit creative updates and track your progress.
        </p>
      </div>
    </div>
  );
}
