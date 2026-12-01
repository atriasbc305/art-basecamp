/* =====================================================================
   BASEL AROUND THE WORLD — all the content lives here.
   Edit this file and every page (browse + AR) updates.

   SAMPLE CONTENT: names, titles, countries and blurbs below are placeholders.

   PIECES ORDER MATTERS FOR AR: the Nth piece below must be the Nth photo
   on compile.html (targets.mind is built in this order).

   photo:  straight-on photo of the finished piece, e.g. "assets/art/p01.jpg"
           (null = placeholder art)
   aspect: height / width of that photo (compile.html prints these for you)
   ===================================================================== */

window.EVENT = {
  name: "Basel Around the World",
  short: "Basel",
  edition: "Around the World",
  dates: "December 2026",
  place: "BaseCamp305 · Miami Beach",
  intro: "Three classrooms, one world tour. Our artists, grades 3 to 6, take you everywhere from street markets to harbours. Pick a gate, point your camera at any piece, and watch it flip to tell you where it's from and the story behind it."
};

/* Each classroom is a departure "gate" */
window.ROOMS = [
  { id:"gate-a", booth:"A", name:"Gate A", region:"Asia & the Pacific", color:"#E87A9E", animal:"jellyfish", where:"Classroom 1",
    blurb:"Lanterns, harbours and night markets, from Hong Kong to Tokyo." },
  { id:"gate-b", booth:"B", name:"Gate B", region:"Europe & Africa",    color:"#0490C2", animal:"seahorse",  where:"Classroom 2",
    blurb:"Mosaics, markets and coastlines from Lisbon to Marrakech." },
  { id:"gate-c", booth:"C", name:"Gate C", region:"The Americas",       color:"#2FB3AE", animal:"flamingo",  where:"Classroom 3",
    blurb:"Carnival colors, rainforests and our own Miami Beach." }
];

window.ARTISTS = [
  { id:"river-a",    name:"River A.",    grade:"3rd grade", from:"Miami",       mediums:["Pixel art"],          bio:"River loves drawing animals and wants to visit every aquarium in the world." },
  { id:"milo-b",     name:"Milo B.",     grade:"4th grade", from:"Miami",       mediums:["Marker","Collage"],    bio:"Milo collects maps and wants to visit every country on them." },
  { id:"juno-c",      name:"Juno C.",      grade:"3rd grade", from:"Miami",       mediums:["Watercolor"],          bio:"Juno paints oceans in every shade of blue she can mix." },
  { id:"ines-d",      name:"Ines D.",      grade:"4th grade", from:"Miami",       mediums:["Acrylic"],             bio:"Ines likes big, bold shapes and even bolder colors." },
  { id:"kai-e",    name:"Kai E.",    grade:"5th grade", from:"Miami",       mediums:["Pencil","Ink"],        bio:"Kai draws buildings. Tiny windows are her specialty." },
  { id:"pia-f", name:"Pia F.", grade:"6th grade", from:"Miami",       mediums:["Pixel art","Animation"], bio:"Pia animates everything she draws, frame by frame." },
  { id:"omar-g",    name:"Omar G.",    grade:"5th grade", from:"Miami",       mediums:["Sculpture"],           bio:"Omar builds with whatever he can find. Cardboard is his favorite." },
  { id:"tess-h",    name:"Tess H.",    grade:"4th grade", from:"Miami",       mediums:["Collage"],             bio:"Tess cuts up old magazines and turns them into whole cities." },
  { id:"quinn-i",     name:"Quinn I.",     grade:"6th grade", from:"Miami",       mediums:["Generative art"],      bio:"Quinn writes code that makes art, then picks the best one." },
  { id:"maya-j",      name:"Maya J.",      grade:"3rd grade", from:"Miami",       mediums:["Crayon","Pastel"],     bio:"Maya draws her family's trips so she never forgets them." },
  { id:"leo-k",       name:"Leo K.",       grade:"5th grade", from:"Miami",       mediums:["Clay"],                bio:"Leo sculpts tiny food. Yes, it looks real. No, you can't eat it." },
  { id:"sofia-l",     name:"Sofia L.",     grade:"4th grade", from:"Miami",       mediums:["Painting"],            bio:"Sofia's favorite color is 'all of them'." },
  { id:"ethan-m",     name:"Ethan M.",     grade:"6th grade", from:"Miami",       mediums:["Digital"],             bio:"Ethan wants to design video game worlds someday." },
  { id:"ava-n",       name:"Ava N.",       grade:"3rd grade", from:"Miami",       mediums:["Marker"],              bio:"Ava draws the city from her window: palm trees, buildings and sunsets." },
  { id:"noah-o",      name:"Noah O.",      grade:"5th grade", from:"Miami",       mediums:["Found objects"],       bio:"Noah turns recycled stuff into creatures." },
  { id:"isabella-p",  name:"Isabella P.",  grade:"4th grade", from:"Miami",       mediums:["Pencil"],              bio:"Isabella hides tiny details in every drawing. Look closely." },
  { id:"lucas-q",     name:"Lucas Q.",     grade:"6th grade", from:"Miami",       mediums:["Photography"],         bio:"Lucas takes photos of patterns nobody else notices." },
  { id:"zoe-r",       name:"Zoe R.",       grade:"5th grade", from:"Miami",       mediums:["Textile"],             bio:"Zoe weaves, stitches and knots. Her art is soft on purpose." }
];

window.PIECES = [
  // Gate A · Asia & the Pacific
  { id:"p01", room:"gate-a", artist:"pia-f", country:"Hong Kong",   title:"Harbour at Night",     medium:"Pixel animation",  photo:null, aspect:null,
    blurb:"Victoria Harbour at night. I animated the boats and the lights on the water.", quote:"Every boat is 16 frames." },
  { id:"p02", room:"gate-a", artist:"kai-e",    country:"Hong Kong",   title:"Temple Street",        medium:"Ink on paper",     photo:null, aspect:null,
    blurb:"The night market, with all the stalls and lanterns I could fit.", quote:"The lanterns took forever." },
  { id:"p03", room:"gate-a", artist:"river-a",    country:"Australia",   title:"Reef Friends",         medium:"Pixel art",        photo:null, aspect:null,
    blurb:"The Great Barrier Reef and the fish that live there.", quote:"I hid a turtle. Find it!" },
  { id:"p04", room:"gate-a", artist:"leo-k",       country:"Japan",       title:"Tiny Ramen Shop",      medium:"Clay",             photo:null, aspect:null,
    blurb:"A ramen shop small enough to fit in your hand. Every noodle is clay.", quote:"Please don't eat it." },
  { id:"p05", room:"gate-a", artist:"maya-j",      country:"India",       title:"Festival of Lights",   medium:"Crayon & pastel",  photo:null, aspect:null,
    blurb:"Diwali, with lamps glowing everywhere.", quote:"I used every yellow crayon in the box." },
  { id:"p06", room:"gate-a", artist:"quinn-i",     country:"South Korea", title:"Seoul in Code",        medium:"Generative art",   photo:null, aspect:null,
    blurb:"I wrote a program that draws a city skyline. This is version 12.", quote:"The computer drew it, I told it how." },
  // Gate B · Europe & Africa
  { id:"p07", room:"gate-b", artist:"ines-d",      country:"Portugal",    title:"Lisbon Tiles",         medium:"Acrylic",          photo:null, aspect:null,
    blurb:"Blue and white tiles like the ones on buildings in Lisbon.", quote:"No two tiles are the same." },
  { id:"p08", room:"gate-b", artist:"tess-h",    country:"France",      title:"Paper Paris",          medium:"Collage",          photo:null, aspect:null,
    blurb:"The Eiffel Tower made from old magazines.", quote:"There's a dog on the tower. Look." },
  { id:"p09", room:"gate-b", artist:"zoe-r",       country:"Morocco",     title:"Market Rug",           medium:"Textile",          photo:null, aspect:null,
    blurb:"A woven rug inspired by the markets in Marrakech.", quote:"I learned to weave for this." },
  { id:"p10", room:"gate-b", artist:"lucas-q",     country:"Italy",       title:"Patterns of Rome",     medium:"Photography",      photo:null, aspect:null,
    blurb:"Close-up photos of patterns that look like old Roman mosaics.", quote:"Patterns are everywhere." },
  { id:"p11", room:"gate-b", artist:"juno-c",      country:"Greece",      title:"Blue Domes",           medium:"Watercolor",       photo:null, aspect:null,
    blurb:"White houses and blue roofs by the sea.", quote:"I mixed nine blues." },
  { id:"p12", room:"gate-b", artist:"noah-o",      country:"Kenya",       title:"Bottle Cap Safari",    medium:"Found objects",    photo:null, aspect:null,
    blurb:"A giraffe and an elephant made from bottle caps my family saved.", quote:"140 bottle caps!" },
  // Gate C · The Americas
  { id:"p13", room:"gate-c", artist:"ava-n",       country:"USA",         title:"Collins Ave at 6pm",   medium:"Marker",           photo:null, aspect:null,
    blurb:"The view from our car on the way home. The sky was orange and pink at the same time.", quote:"Miami sunsets look fake but they're real." },
  { id:"p14", room:"gate-c", artist:"milo-b",     country:"Brazil",      title:"Carnival",             medium:"Marker & collage", photo:null, aspect:null,
    blurb:"A parade with feathers, drums and dancers.", quote:"It's loud if you listen." },
  { id:"p15", room:"gate-c", artist:"sofia-l",     country:"Mexico",      title:"Papel Picado",         medium:"Painting",         photo:null, aspect:null,
    blurb:"Colorful cut-paper flags strung over a street party.", quote:"My abuela helped me pick the colors." },
  { id:"p16", room:"gate-c", artist:"omar-g",    country:"Peru",        title:"Mountain City",        medium:"Cardboard",        photo:null, aspect:null,
    blurb:"A cardboard Machu Picchu, built one block at a time.", quote:"It fell twice before this one." },
  { id:"p17", room:"gate-c", artist:"isabella-p",  country:"Costa Rica",  title:"Rainforest Hide & Seek", medium:"Pencil",        photo:null, aspect:null,
    blurb:"A rainforest full of animals hiding in the leaves.", quote:"There are 9 animals. Can you find them all?" },
  { id:"p18", room:"gate-c", artist:"ethan-m",     country:"Canada",      title:"Northern Lights",      medium:"Digital",          photo:null, aspect:null,
    blurb:"The aurora over a frozen lake.", quote:"I've never seen it in real life. Yet." }
];

/* ---------- shared helpers ---------- */
window.ABC = (() => {
  const room = id => ROOMS.find(r => r.id === id);
  const artist = id => ARTISTS.find(a => a.id === id);
  const piece = id => PIECES.find(p => p.id === id);
  const lot = p => String(PIECES.indexOf(p) + 1).padStart(2, "0");
  function rng(seed){ let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
  // placeholder artwork until real photos are added (3 styles, varied per piece)
  function placeholderSVG(p){
    const r = rng(p.id + p.title), c = room(p.room).color, style = PIECES.indexOf(p) % 3;
    const pal = [c, "#1D3E70", "#FFC93C", "#FBF6EE", "#E87A9E", "#4AC2BF", "#0490C2"];
    const pick = () => pal[Math.floor(r() * pal.length)];
    let s = `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#FBF6EE"/>`;
    if (style === 1) {
      for (let y = 0; y < 13; y++) for (let x = 0; x < 10; x++) if (r() > .45) s += `<rect x="${x*40}" y="${y*40}" width="40" height="40" fill="${pick()}"/>`;
    } else if (style === 2) {
      for (let i = 0; i < 8; i++) { const x = r()*300, y = r()*400, w = 60 + r()*140, h = 40 + r()*160;
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r()*40}" fill="${pick()}" stroke="#1D3E70" stroke-width="4" transform="rotate(${(r()-.5)*30} ${x+w/2} ${y+h/2})"/>`; }
    } else {
      for (let i = 0; i < 10; i++) s += `<circle cx="${r()*400}" cy="${r()*500}" r="${30 + r()*120}" fill="${pick()}" opacity="${.65 + r()*.35}"/>`;
      s += `<path d="M0 ${380 + r()*60} Q 200 ${300 + r()*80} 400 ${380 + r()*60} L400 500 L0 500Z" fill="#1D3E70" opacity=".9"/>`;
    }
    return s + `</svg>`;
  }
  const artSrc = p => p.photo || ("data:image/svg+xml;charset=utf-8," + encodeURIComponent(placeholderSVG(p)));
  return { room, artist, piece, lot, artSrc, worksBy: id => PIECES.filter(p => p.artist === id), inRoom: id => PIECES.filter(p => p.room === id) };
})();
