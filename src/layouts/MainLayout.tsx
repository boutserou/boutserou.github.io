import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";

import { useGSAP, ScrollSmoother, prefersReducedMotion } from "../lib/gsap";

export default function MainLayout() {
  useGSAP(() => {
  if (!ScrollSmoother.get()) {
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: prefersReducedMotion() ? 0 : 1,
        effects: !prefersReducedMotion(),
      });
    }
  });

  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector<HTMLElement>("#main h1")?.focus({ preventScroll: true });
        }}
      >
        Skip to content
      </a>
      <NavBar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="grid" id="main">
            <div className="gutter">
              <Outlet />
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}