import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-primary">
        Page not found
      </h1>
      <p className="mt-3 max-w-prose text-muted-foreground">
        The page you were looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
      >
        Back to home
      </Link>
    </div>
  );
}
