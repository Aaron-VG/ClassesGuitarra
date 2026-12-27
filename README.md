# ClassesGuitarra

A website that teaches guitar and listens through the microphone, made as a birthday present. Plain HTML, CSS and JavaScript, no build step.

- The present: wrapped until it hears a chord. Then a short tour of the site, the songbook, the chord workshop and ten minutes a day
- `js/personal.js`: his name, the present's message, the story of the path, the inside jokes and the surprise at the end of certain songs
- `js/songs.js`: the songs. Add one by copying an entry. The ones he sees first are in `CHOSEN`, in `js/personal.js`; the rest are his library, from easy to hard (worked out from the chords and the strumming). He picks the one he is learning and he says when it is completed. Any three different songs played whole move him to the next stop of the story. One song stays secret until he finishes another
- `js/detect.js`: recognises chords, single notes and lifted fingers
- `js/listen.js`: microphone and demo guitar
- `js/rhythm.js`: the strumming pattern of each song, played aloud or marked with lights only. A song's pattern is its `strum`, and `RITMOS.md` says where each one comes from
- `js/trail.js`, `js/avatar.js`: the drawn path and the drawn Paco
- `js/tour.js`: the tour he sees after opening the present, and again with «Ayuda»
- `js/store.js`: progress, kept only in his browser, and the link that copies it to another one

Songs under copyright show every chord of the song but no words, with a link to a page that has them. Full lyrics are only for traditional or public-domain songs.

Run it with `python3 -m http.server` and open http://localhost:8000. Test the listening with `npm test`.
The microphone needs `https://` or `localhost`. Sound is analysed in the browser and never sent anywhere.
