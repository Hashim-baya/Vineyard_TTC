/** Home only: a full-screen poster with no site header or footer; it fills the window and never scrolls. */
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="sp-main" className="h-dvh overflow-hidden">
      {children}
    </main>
  );
}
