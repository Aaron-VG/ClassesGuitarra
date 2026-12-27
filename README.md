# ClassesGuitarra

A website that teaches guitar and listens through the microphone, made as a birthday present. Plain HTML, CSS and JavaScript, no build step.

- The present: wrapped until it hears a chord. Then the songbook, the chord workshop and ten minutes a day
- `js/personal.js`: his name, the birthday message and the inside jokes
- `js/songs.js`: the songs. Add one by copying an entry; it can use any chord listed in `js/music.js`
- `js/detect.js`: recognises chords, single notes and lifted fingers
- `js/listen.js`: microphone and demo guitar
- `js/store.js`: progress, kept only in his browser

Songs under copyright show chords only. Full lyrics are only for traditional or public-domain songs.

Run it with `python3 -m http.server` and open http://localhost:8000. Test the listening with `npm test`.
The microphone needs `https://` or `localhost`. Sound is analysed in the browser and never sent anywhere.
