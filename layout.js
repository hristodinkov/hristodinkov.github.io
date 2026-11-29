/* One header and footer for the whole site. Edit them here only. */
(function () {
  // works from the main folder and from /projects/, and on GitHub Pages sub-paths
  const base = new URL(".", document.currentScript.src).href;
  const home = base + "index.html";

  const nav = `
<nav>
  <div class="wrap">
    <a class="brand" href="${home}#home">Hristo Dinkov</a>
    <ul>
      <li><a href="${home}#home">Home</a></li>
      <li><a href="${home}#about">About</a></li>
      <li><a href="${home}#skills">Skills</a></li>
      <li><a href="${home}#projects">Projects</a></li>
      <li><a href="${home}#contact">Contact</a></li>
      <li><a class="resume" href="https://drive.google.com/file/d/1k76umz5N62BG4gwHekaELhmuWudSRFvr/view?usp=sharing" target="_blank" rel="noopener">Resume</a></li>
    </ul>
  </div>
</nav>`;

  const footer = `
<footer>
  <p class="who"><a href="${home}#about">Hristo Dinkov &middot; Game Development Student</a></p>
  <p class="email">hristodinkov34@gmail.com</p>
  <p><a href="https://www.linkedin.com/in/hristo-dinkov-gamedev/">LinkedIn</a> &middot; <a href="https://github.com/hristodinkov">GitHub</a> &middot; <a href="https://icaka-xd.itch.io/">itch.io</a></p>
  <p class="copy">&copy; <span id="year">${new Date().getFullYear()}</span> Hristo Dinkov</p>
</footer>`;

  const n = document.getElementById("site-nav");
  const f = document.getElementById("site-footer");
  if (n) n.outerHTML = nav;
  if (f) f.outerHTML = footer;
})();