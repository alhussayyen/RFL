/* =========================================================
   RFL COFFEE — Site data & behaviour
   Edit the RFL object below to update brand info everywhere
   on the site. Nothing else needs to change.
   ========================================================= */

const RFL = {
  name: "RFL COFFEE",
  tagline: "Refined Flavor Lifestyle",
  email: "Rfl.cofe@gmail.com",
  instagram: "https://www.instagram.com/rfl.ksa/",
  tiktok: "https://www.tiktok.com/@rfl.ksa/",
  location: "https://maps.app.goo.gl/89Z336zke2pvXUrm7?g_st=iw"
};

(function initRFL(){
  const linkMap = {
    instagram: RFL.instagram,
    tiktok: RFL.tiktok,
    location: RFL.location,
    email: "mailto:" + RFL.email
  };

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    const url = linkMap[key];
    if (!url) return;
    el.setAttribute("href", url);
    if (key === "email") {
      // mailto links should not open a new tab/target
      el.removeAttribute("target");
    }
  });

  document.title = RFL.name + " — " + RFL.tagline;

  // Gracefully hide brand icons if the icon CDN can't be reached,
  // instead of showing a broken-image glyph.
  document.querySelectorAll(".link-icon img").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
    });
  });
})();
