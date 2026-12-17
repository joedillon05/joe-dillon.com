/*
  PHOTO LIST
  To add a photo:
    1. Put the image in the img/ folder (JPEG, about 1600px on the long side).
    2. Add one line below with its file, a short caption, and the section it belongs in.
  Sections: "golf" (the golf wall) or "life" (the off-the-clock gallery).
  "wide: true" lets a landscape photo span two columns on the golf wall; "full: true" spans the whole row.
*/
window.PHOTOS = [
  { src: "img/high-school-team.jpg",     caption: "Bloomfield Hills varsity golf",         section: "golf", wide: true },
  { src: "img/scorecard-73.jpg",         caption: "73 at Huron Meadows",                   section: "golf" },
  { src: "img/carnoustie.jpg",           caption: "Carnoustie, Scotland",                  section: "golf", wide: true },
  { src: "img/scotland-with-dad.jpg",    caption: "Scotland, with my dad",                 section: "golf" },
  { src: "img/golf-with-friend.jpg",     caption: "A round with a friend",                 section: "golf" },
  { src: "img/scotland-with-cousin.jpg", caption: "Scotland, with my younger cousin",      section: "golf", full: true },

  { src: "img/friends-and-family.jpg",   caption: "Friends and family",                    section: "life" },
  { src: "img/with-mom.jpg",             caption: "With my mom",                           section: "life" },
  { src: "img/us-open.jpg",              caption: "US Open",                               section: "life" },
  { src: "img/alaska.jpg",               caption: "Alaska",                                section: "life" },
  { src: "img/jdrf-walk.jpg",            caption: "JDRF event",                         section: "life" },
  { src: "img/commencement.jpg",         caption: "Commencement, 2024",                    section: "life" }
];
