/**
 * @fileoverview Footer Section — Site Footer
 *
 * A minimal footer with the Society branding, social links, and copyright.
 * Uses CSS classes defined in globals.css for styling.
 */
"use client";

/**
 * Footer — The site footer component.
 *
 * Displays the Society logo, social navigation links, and copyright notice.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">The Sorbet Society</div>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-copy">
          © 2026 The Sorbet Society. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
