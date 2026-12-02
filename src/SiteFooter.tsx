// The site-wide footer, shared by every page so they all match the home page.
// Its look comes from the `footer` and `.footer-contact` rules in index.css.
// Place it outside any max-width column so the black band spans the window.
export default function SiteFooter() {
  return (
    <footer id="contact">
      <p>©2026</p>
      <div className="footer-contact">
        <div>
          <p>Interested to work with me?</p>
          <a href="mailto:ecaldas22@gmail.com">ecaldas22@gmail.com</a>
        </div>
        <div>
          <a href="https://www.behance.net/caldas" rel="noreferrer" target="_blank">
            Behance
          </a>
          <a href="https://www.linkedin.com/in/eva-caldas-58232515/" rel="noreferrer" target="_blank">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
