export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-center px-4 text-sm text-zinc-500 dark:text-zinc-400">
        <p>&copy; {new Date().getFullYear()} my-blog. Built with Next.js.</p>
      </div>
    </footer>
  );
}
