export function ShellUiFooter() {
  return (
    <footer className="flex justify-center border-t border-white/10 bg-zinc-950 p-2 text-zinc-500">
      <div className="text-xs">
        Generated with{' '}
        <a
          className="text-lime-300 hover:underline"
          href="https://github.com/create-seed/create-seed"
          rel="noreferrer"
          target="_blank"
        >
          create-seed
        </a>
      </div>
    </footer>
  )
}
