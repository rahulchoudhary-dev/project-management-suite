'use client';

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Creative Glu
          </span>{' '}
          Admin Panel
        </h1>
        <p className="text-muted-foreground">Manage users, roles, and creative project settings.</p>
      </div>
    </div>
  );
}
