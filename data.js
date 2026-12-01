/* =====================================================================
   ART BASECAMP — all the content lives here.
   Edit this file and every page (browse + AR) updates.

   PIECES ORDER MATTERS FOR AR: the Nth piece below must be the Nth photo
   you upload on compile.html (the AR "targets.mind" file is built in this order).

   photo: put a straight-on photo of the finished piece in assets/art/
          (e.g. "assets/art/p01.jpg"). Leave null to show a placeholder.
   ===================================================================== */

window.EVENT = {
  name: "Art BaseCamp",
  edition: "Student Edition",
  dates: "December 2026",
  place: "BaseCamp305 · Miami Beach",
  intro: "Three classrooms. One art fair. Every piece made by a BaseCamp305 artist, grades 3 to 6. Walk the booths, point your camera at any piece, and watch it flip to tell you its story."
};

window.ROOMS = [
  { id:"booth-a", booth:"A", name:"Color & Pattern",  color:"#E87A9E", animal:"flamingo",  where:"Classroom 1",
    blurb:"Bold color studies, pattern play and big feelings in paint." },
  { id:"booth-b", booth:"B", name:"Pixels & Screens", color:"#0490C2", animal:"jellyfish", where:"Classroom 2",
    blurb:"Pixel art, animation and digital worlds made on screens." },
  { id:"booth-c", booth:"C", name:"Build & Sculpt",   color:"#2FB3AE", animal:"octopus",   where:"Classroom 3",
    blurb:"Things you can walk around: sculpture, collage and found objects." }
];

window.ARTISTS = [
  { id:"maya-r",     name:"Maya R.",     grade:"4th grade", mediums:["Watercolor","Pixel art"],
    bio:"Maya loves the ocean and draws it every chance she gets. She wants to be a marine biologist who also paints." },
  { id:"leo-g",      name:"Leo G.",      grade:"5th grade", mediums:["Sculpture","Cardboard"],
    bio:"Leo builds things. If it can be stacked, glued or balanced, he's tried it." },
  { id:"sofia-m",    name:"Sofia M.",    grade:"3rd grade", mediums:["Marker","Collage"],
    bio:"Sofia's favorite color is 'all of them'. She makes patterns that never repeat." },
  { id:"ethan-k",    name:"Ethan K.",    grade:"6th grade", mediums:["Pixel art","Animation"],
    bio:"Ethan animates his drawings frame by frame and dreams of making video games." },
  { id:"ava-p",      name:"Ava P.",      grade:"4th grade", mediums:["Acrylic","Pastel"],
    bio:"Ava paints the city: buildings, palm trees and sunsets from her window." },
  { id:"noah-d",     name:"Noah D.",     grade:"5th grade", mediums:["Found objects","Sculpture"],
    bio:"Noah turns recycled stuff into creatures. Every bottle cap gets a second life." },
  { id:"isabella-t", name:"Isabella T.", grade:"3rd grade", mediums:["Pencil","Pixel art"],
    bio:"Isabella likes tiny details. Look closely, there's always something hidden." },
  { id:"lucas-v",    name:"Lucas V.",    grade:"6th grade", mediums:["Generative art","Digital"],
    bio:"Lucas mixes code and art. His favorite tool is a loop." }
];

window.PIECES = [
  // Booth A
  { id:"p01", room:"booth-a", artist:"sofia-m",    title:"Rainbow Machine",       medium:"Marker on paper",       photo:null,
    blurb:"I wanted to see what happens if every color gets a turn. I made a rule: no color can touch itself.", quote:"It took me three days and five markers ran out." },
  { id:"p02", room:"booth-a", artist:"ava-p",      title:"Collins Ave at 6pm",    medium:"Acrylic on canvas",     photo:null,
    blurb:"This is the view from our car on the way home. The sky was orange and pink at the same time.", quote:"Sunsets in Miami look fake but they're real." },
  { id:"p03", room:"booth-a", artist:"maya-r",     title:"Deep Blue",             medium:"Watercolor",            photo:null,
    blurb:"A coral reef with all the fish I know the names of. The turtle is my favorite part.", quote:"I hid 12 fish. Can you find them?" },
  { id:"p04", room:"booth-a", artist:"isabella-t", title:"Garden Under a Leaf",   medium:"Pencil & color pencil", photo:null,
    blurb:"I imagined a tiny world living under one leaf. There are bugs having a party.", quote:"Look for the ladybug with the hat." },
  // Booth B
  { id:"p05", room:"booth-b", artist:"ethan-k",    title:"Harbour at Night",      medium:"Pixel animation",       photo:null,
    blurb:"Part of our class Victoria Harbour mural. I animated the boats and the lights on the water.", quote:"Every boat is 16 frames." },
  { id:"p06", room:"booth-b", artist:"maya-r",     title:"Pixel Jellyfish",       medium:"Pixel art (Piskel)",    photo:null,
    blurb:"I made a jellyfish that glows. I learned that dark backgrounds make colors look brighter.", quote:"It's 32 by 32 pixels." },
  { id:"p07", room:"booth-b", artist:"lucas-v",    title:"Loop #7",               medium:"Generative art",        photo:null,
    blurb:"I wrote a program that draws circles that get smaller each time. Number 7 was the best one.", quote:"The computer drew it, but I told it how." },
  { id:"p08", room:"booth-b", artist:"isabella-t", title:"Temple Street Market",  medium:"Pixel art",             photo:null,
    blurb:"For our Hong Kong pixel world. I drew the market stalls and the lanterns.", quote:"The lanterns were the hardest part." },
  // Booth C
  { id:"p09", room:"booth-c", artist:"leo-g",      title:"Tower of Balance",      medium:"Cardboard & tape",      photo:null,
    blurb:"I wanted to build the tallest tower that doesn't fall. It fell four times before this one.", quote:"Please don't touch it. Seriously." },
  { id:"p10", room:"booth-c", artist:"noah-d",     title:"Bottle Cap Octopus",    medium:"Found objects",         photo:null,
    blurb:"Made from 140 bottle caps my family saved for a month. Each arm is a different color.", quote:"My mom says we drink too much soda now." },
  { id:"p11", room:"booth-c", artist:"sofia-m",    title:"Paper Parade",          medium:"Collage",               photo:null,
    blurb:"I cut shapes from old magazines and made them march across the page like a parade.", quote:"There's a dog leading the parade." },
  { id:"p12", room:"booth-c", artist:"leo-g",      title:"Robot Friend",          medium:"Mixed materials",       photo:null,
    blurb:"A robot that would help at school. It carries lunch trays and tells jokes.", quote:"Its name is Bolt." }
];

/* ---------- shared helpers ---------- */
window.ABC = (() => {
  const room = id => ROOMS.find(r => r.id === id);
  const artist = id => ARTISTS.find(a => a.id === id);
  const piece = id => PIECES.find(p => p.id === id);
  const lot = p => String(PIECES.indexOf(p) + 1).padStart(2, "0");
  function rng(seed){ let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
  // placeholder artwork until real photos are added
  function placeholderSVG(p){
    const r = rng(p.id + p.title), c = room(p.room).color;
    const pal = [c, "#1D3E70", "#FFC93C", "#FBF6EE", "#E87A9E", "#4AC2BF", "#0490C2"];
    const pick = () => pal[Math.floor(r() * pal.length)];
    let s = `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#FBF6EE"/>`;
    if (p.room === "booth-b") {
      for (let y = 0; y < 13; y++) for (let x = 0; x < 10; x++) if (r() > .45) s += `<rect x="${x*40}" y="${y*40}" width="40" height="40" fill="${pick()}"/>`;
    } else if (p.room === "booth-c") {
      for (let i = 0; i < 7; i++) { const x = r()*300, y = r()*400, w = 60 + r()*140, h = 40 + r()*160;
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r()*40}" fill="${pick()}" stroke="#1D3E70" stroke-width="4" transform="rotate(${(r()-.5)*30} ${x+w/2} ${y+h/2})"/>`; }
    } else {
      for (let i = 0; i < 9; i++) s += `<circle cx="${r()*400}" cy="${r()*500}" r="${30 + r()*120}" fill="${pick()}" opacity="${.65 + r()*.35}"/>`;
      s += `<path d="M0 ${380 + r()*60} Q 200 ${300 + r()*80} 400 ${380 + r()*60} L400 500 L0 500Z" fill="#1D3E70" opacity=".9"/>`;
    }
    return s + `</svg>`;
  }
  const artSrc = p => p.photo || ("data:image/svg+xml;charset=utf-8," + encodeURIComponent(placeholderSVG(p)));
  return { room, artist, piece, lot, artSrc, worksBy: id => PIECES.filter(p => p.artist === id), inRoom: id => PIECES.filter(p => p.room === id) };
})();
