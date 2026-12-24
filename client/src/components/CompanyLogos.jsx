export function CompanyLogo({ id, className = 'w-8 h-8' }) {
  if (id === 'google') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-label="Google logo">
        <path
          fill="#FFC107"
          d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
        />
        <path
          fill="#FF3D00"
          d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
        />
        <path
          fill="#4CAF50"
          d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
        />
        <path
          fill="#1976D2"
          d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
        />
      </svg>
    );
  }
  if (id === 'microsoft') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-label="Microsoft logo">
        <path fill="#ff5722" d="M6 6H22V22H6z" />
        <path fill="#4caf50" d="M26 6H42V22H26z" />
        <path fill="#ffc107" d="M26 26H42V42H26z" />
        <path fill="#03a9f4" d="M6 26H22V42H6z" />
      </svg>
    );
  }
  if (id === 'meta') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-label="Meta logo">
        <rect width="48" height="48" rx="10" fill="#F0F6FF" />
        <path
          fill="#0668E1"
          d="M14.3 15c-4.7 0-8.3 4.8-8.3 11.4 0 4.3 2.1 6.6 5.3 6.6 3.1 0 5.3-2.5 8.1-7.4l1.5-2.6 1.5 2.6c2.8 4.9 5 7.4 8.1 7.4 3.2 0 5.3-2.3 5.3-6.6 0-6.6-3.6-11.4-8.3-11.4-3.2 0-5.4 2.3-7.6 5.9C19.7 17.3 17.5 15 14.3 15zm0 4c1.6 0 3 1.4 4.8 4.5-2.2 3.7-3.7 5.5-5.6 5.5-1.5 0-2.5-1.1-2.5-3.1 0-4.2 1.6-6.9 3.3-6.9zm19.4 0c1.7 0 3.3 2.7 3.3 6.9 0 2-1 3.1-2.5 3.1-1.9 0-3.4-1.8-5.6-5.5 1.8-3.1 3.2-4.5 4.8-4.5z"
        />
      </svg>
    );
  }
  if (id === 'adobe') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-label="Adobe logo">
        <rect width="48" height="48" rx="8" fill="#FA0F00" />
        <path fill="#FFFFFF" d="M29.4 10H40v28L29.4 10zM18.6 10H8v28L18.6 10zM24 20.5 30.8 38h-4.7l-2.1-5.6h-5.3L24 20.5z" />
      </svg>
    );
  }
  if (id === 'amazon') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-label="Amazon logo">
        <rect width="48" height="48" rx="10" fill="#232F3E" />
        <path
          fill="#FFFFFF"
          d="M27.8 25.5c-.6.6-1.4 1-2.4 1-1.5 0-2.3-.9-2.3-2.2 0-1.6 1.2-2.5 3.4-2.5h1.3v3.7zm3.4 2.1v-6.2c0-2.5-.6-4.2-1.8-5.2-1-.8-2.4-1.2-4.3-1.2-2.3 0-4.4.9-5.6 2.3l2.1 2c.7-.8 1.8-1.4 3.1-1.4 1.8 0 2.8.8 2.8 2.5v.5h-1.6c-4.2 0-6.5 1.8-6.5 4.8 0 2.6 1.9 4.5 4.7 4.5 1.7 0 3-.6 4-1.7l.3 1.4h3c-.1-.7-.2-1.5-.2-2.3z"
        />
        <path
          fill="#FF9900"
          d="M11 33.8c3.6 2.8 8.3 4.3 13.4 4.3 4.3 0 8.5-1.2 12-3.4.5-.3.2-1-.4-.8-3.6 1.4-7.4 2.1-11.4 2.1-4.6 0-9-1.1-13-3.1-.6-.3-1.1.4-.6.9zm26.1-.4c-.4-.6-2.7-.3-3.8-.1-.3 0-.4-.2-.1-.5 1.8-1.3 4.8-.9 5.2-.5.4.5-.1 3.5-1.9 4.9-.3.2-.5.1-.4-.2.4-1 1.3-3.1 1-3.6z"
        />
      </svg>
    );
  }
  if (id === 'uber') {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-label="Uber logo">
        <rect width="48" height="48" rx="10" fill="#000000" />
        <path
          fill="#FFFFFF"
          d="M14 14v11.5c0 4.5 2.7 7.3 7.1 7.3 4.4 0 7.1-2.8 7.1-7.3V14h-3v11.3c0 2.9-1.5 4.7-4.1 4.7-2.6 0-4.1-1.8-4.1-4.7V14H14zm16.6 18.6h2.8v-1.7c.8 1.2 2.1 1.9 3.8 1.9 3.1 0 5.3-2.5 5.3-6.1s-2.2-6.1-5.3-6.1c-1.7 0-3 .7-3.8 1.9V14h-2.8v18.6zm5.9-9.5c1.9 0 3.1 1.5 3.1 3.6s-1.2 3.6-3.1 3.6c-1.9 0-3.1-1.5-3.1-3.6s1.2-3.6 3.1-3.6z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-label="Netflix logo">
      <rect width="48" height="48" rx="10" fill="#141414" />
      <path fill="#B1060F" d="M15 8h6v32h-6V8zm12 0h6v32h-6V8z" />
      <path fill="#E50914" d="M15 8h6l12 32h-6L15 8z" />
    </svg>
  );
}

export const TOPIC_COMPANY_FOCUS = {
  'language-basics': ['microsoft', 'adobe', 'amazon'],
  complexity: ['google', 'microsoft', 'meta', 'amazon'],
  maths: ['adobe', 'google', 'amazon'],
  arrays: ['google', 'microsoft', 'meta', 'amazon', 'adobe'],
  strings: ['microsoft', 'adobe', 'google', 'meta'],
  sorting: ['google', 'microsoft', 'amazon'],
  searching: ['google', 'amazon', 'uber', 'meta'],
  hashing: ['google', 'meta', 'amazon', 'netflix'],
  'two-pointers': ['meta', 'google', 'microsoft', 'amazon'],
  'sliding-window': ['google', 'amazon', 'netflix', 'uber'],
  'prefix-sums': ['meta', 'google', 'netflix'],
  recursion: ['adobe', 'microsoft', 'google'],
  'linked-lists': ['microsoft', 'amazon', 'meta'],
  stacks: ['microsoft', 'amazon', 'google', 'uber'],
  queues: ['uber', 'amazon', 'netflix'],
  trees: ['microsoft', 'meta', 'amazon', 'google'],
  bst: ['microsoft', 'amazon', 'google'],
  heaps: ['amazon', 'meta', 'netflix', 'uber', 'google'],
  backtracking: ['google', 'adobe', 'amazon', 'uber'],
  greedy: ['amazon', 'adobe', 'google'],
  intervals: ['google', 'meta', 'uber', 'amazon'],
  graphs: ['google', 'uber', 'amazon', 'meta'],
  'union-find': ['google', 'uber', 'meta'],
  'dynamic-programming': ['google', 'adobe', 'amazon', 'microsoft'],
  tries: ['google', 'netflix', 'amazon'],
  'bit-manipulation': ['adobe', 'google', 'microsoft'],
  'segment-fenwick-trees': ['google', 'uber'],
};
