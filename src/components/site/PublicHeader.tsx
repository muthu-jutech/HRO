import { Link } from "@tanstack/react-router";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-bold text-sm">T</div>
          <span className="text-lg font-semibold tracking-tight text-foreground">TalentGrid</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link to="/jobs" className="hover:text-foreground transition-colors">Browse Jobs</Link>
          <Link to="/register/employer" className="hover:text-foreground transition-colors">Post a Job</Link>
          <Link to="/register/candidate" className="hover:text-foreground transition-colors">Upload Resume</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-foreground hover:text-primary">Login</Link>
          <Link
            to="/register/candidate"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-background mt-20">
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-center justify-between gap-4 px-6 py-10">
        <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">© 2026 TalentGrid Platform</p>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <a className="hover:text-foreground" href="#">Privacy</a>
          <a className="hover:text-foreground" href="#">Terms</a>
          <a className="hover:text-foreground" href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}