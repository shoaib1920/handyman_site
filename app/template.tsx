/** Re-mounts on every navigation: runs a quick paint-roller wipe (CSS only, transform-only). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div aria-hidden="true" className="page-wipe">
        <span />
        <span />
      </div>
    </>
  );
}
