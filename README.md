# bo2-portfolio

This is the Black Ops 2 menu rebuilt in the browser, with a small game for each of my projects. My actual portfolio is [abdallaeldoumani.com](https://abdallaeldoumani.com). This one is for fun.

![The main menu, with the seven screens listed on the left and a featured project on the right](docs/lobby.jpg)

You can open it at [bo2-portfolio.vercel.app](https://bo2-portfolio.vercel.app). The arrow keys move, Enter picks, and Escape goes back, like in the game. A mouse or a thumb works too.

## What's in it

Service Record is about me, Create a Class is what I work with, and Combat Record is the jobs I've had. Mission Select has twenty projects, and each one comes with a game that takes 20 to 25 seconds and has something to do with the project. For AEOS, my operating system, you boot a kernel by hitting each stage on time. For Regex FSM you're the state machine, and you pick the arrow that reads the next letter.

The games add up to a career with XP, ranks and medals, and it stays in your browser. There's also one game that isn't on the list.

Nothing in here is taken from Black Ops 2. The scenes, the emblems and the portrait are SVG files made for this site, and the menu sounds are generated in the browser when you press something. It isn't affiliated with Activision or Treyarch.

## Run it

```bash
npm install
npm run dev
```

`npm test`, `npm run lint`, `npm run typecheck` and `npm run build` do what you'd expect. The Scoreboard reads my public GitHub numbers once an hour, and when GitHub doesn't answer it shows a saved copy with its date.

## What it doesn't do well

On a phone the games shrink to fit the screen, so the text inside them gets small. The resume page and `public/resume.pdf` are two separate copies, so changing one means changing the other.

## If you want to take it apart

Nearly all the text is in `lib/data`, and the colours are at the top of `app/globals.css`. [docs/field-sims.md](docs/field-sims.md) shows how a game is put together and how to add one, [docs/architecture.md](docs/architecture.md) covers the keyboard and the parts around every screen, and [docs/make-it-yours.md](docs/make-it-yours.md) is for turning it into your own.
