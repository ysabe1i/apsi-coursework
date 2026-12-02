# Reflection Journal — Week 2

## Week of: 27–28 September 2026

## My goal this week

I wanted to fix the login screen, make logging in real, and set up a database so that each person's kits and projects are saved to their own account. I wanted me and other people to be able to log out, come back later, log in again and still find what we saved.

## What I did

- Redesigned the login screen. The one from week 1 was a plain email and password box with no design effort, where anyone could sign up.
- Set up Firebase for logging in. I turned on email verification and Google sign-in.
- Saved kits, projects and notes in a PostgreSQL database on Neon, with an Express API on Render, so everything is tied to the user's account and stays there after they log out.
- Deployed it live: the site on GitHub Pages, the API on Render and the database on Neon. A friend tested it by making their own account, kits and projects.
- I kept switching between VS Code, Firebase, GitHub, Render and Neon to get all the settings to match up.

I used Render and Neon because my course stack needs an Express API and a PostgreSQL database, and both have free plans. Firebase only handles logging in, meaning it knows who I am. It doesn't store my kits in this setup, so the kits go into Postgres, saved with my Firebase user ID.

## What blocked me

- There was a lot to keep track of at once, and I lose track easily when I'm switching between many tabs and windows. Having more screens would help.
- After signing up, Home said "failed to fetch". I hadn't started the server. The site and the server both have to be running at the same time, in separate terminals.
- Firebase's private key wouldn't load from my .env file, because the key has line breaks in it. I fixed it by saving the key as its own file that git ignores.
- Render's setup form defaulted to Docker. I switched it to Node and pointed it at the server folder.
- Render's free plan puts the API to sleep when nobody is using it, so the first visit after a while can take up to a minute.
- Render's free plan also wipes its disk, so uploaded logos and fonts would have disappeared. I moved uploads into the database instead.
- The kits I made on localhost didn't show up on the live site, because they use different databases. Only the account is shared.
- Neon's free plan has only 0.5 GB of storage in total, so I capped each user at 25 MB of uploads. I don't want to pay for a bigger plan, because this is a school project. I'll look at plans if I decide to release it as a personal project later.

## What I learned

- Logging in and saving data are two separate jobs. Firebase tells the app who I am, and the database keeps what I saved, matched to me by my user ID. That's why my kits are still there when I log out and log back in.
- Free plans have limits I have to plan around: the API sleeps, the disk gets wiped and the storage is small.
- The live site and my laptop are two separate setups with their own settings and their own databases, so I have to set things up in both places.
- The part I understand least is writing the JavaScript files. I asked Claude Code for most of them, so I can read and use them better than I could write them myself. I could explain about 60% of the code without help.
- I still get lost in GitHub's settings.
- What I'd do differently: be more careful about what I commit and keep my private information private. My personal email address ended up in my first three commits, and the Firebase key file wasn't being ignored until I checked. Next time I'll look at what's about to be committed and set up my private email address before my first commit.
