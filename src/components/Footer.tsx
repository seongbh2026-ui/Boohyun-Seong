export function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-surface-dim mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center max-w-7xl mx-auto px-4 md:px-8 py-10 gap-8">
        <div className="flex flex-col gap-3">
          <div className="text-2xl font-bold text-primary tracking-tight">Boohyun Seong</div>
          <p className="text-sm font-medium text-on-surface-variant">© 2026 Editing by Boohyun Seong.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
          <div className="text-on-surface hover:text-primary-light transition-colors font-semibold text-sm cursor-pointer flex items-center h-8">Email: seongbh2026@gmail.com</div>
          <div className="text-on-surface hover:text-primary-light transition-colors font-semibold text-sm cursor-pointer flex items-center h-8">Phone: +82-10-4142-5432</div>
          <div className="text-on-surface-variant hover:text-primary-light transition-colors text-sm cursor-pointer flex items-center h-8 font-medium">Privacy Policy</div>
          <div className="text-on-surface-variant hover:text-primary-light transition-colors text-sm cursor-pointer flex items-center h-8 font-medium">Terms of Service</div>
        </div>
      </div>
    </footer>
  );
}
