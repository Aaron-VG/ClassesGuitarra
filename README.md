# ClassesGuitarra

A website that teaches guitar and listens through the microphone, made as a birthday present. Plain HTML, CSS and JavaScript, no build step.

- The present: wrapped until it hears a chord. Then a short tour of the site, the songbook, the chord workshop and ten minutes a day
- `js/personal.js`: his name, the present's message, the story of the path, the inside jokes and the surprise at the end of certain songs
- `js/songs.js`: the songs in learning order, in six stages. Playing three different songs of a stage whole moves him to the next. Add one by copying an entry; its `level` must already have its chords. One song stays secret until he finishes another
- `js/detect.js`: recognises chords, single notes and lifted fingers
- `js/listen.js`: microphone and demo guitar
- `js/trail.js`, `js/avatar.js`: the drawn path and the drawn Paco
- `js/tour.js`: the tour he sees after opening the present, and again with «Ayuda»
- `js/store.js`: progress, kept only in his browser, and the link that copies it to another one

Songs under copyright show every chord of the song but no words, with a link to a page that has them. Full lyrics are only for traditional or public-domain songs.

Run it with `python3 -m http.server` and open http://localhost:8000. Test the listening with `npm test`.
The microphone needs `https://` or `localhost`. Sound is analysed in the browser and never sent anywhere.
