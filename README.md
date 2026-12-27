# ClassesGuitarra

Mock-ups for a website that teaches guitar and listens through the microphone. Plain HTML, CSS and JavaScript, no build step.

- `index.html`: four screens to compare (the present, songbook, chord workshop, ten minutes a day)
- `js/detect.js`: recognises chords, single notes and lifted fingers
- `js/listen.js`: microphone and demo guitar
- `js/songs.js`: the songs, with chords in brackets

Run it with `python3 -m http.server` and open http://localhost:8000. Test the listening with `npm test`.
The microphone needs `https://` or `localhost`. Sound is analysed in the browser and never sent anywhere.
