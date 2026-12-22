# Setup (one time)
1. github.com > New repository `hisab` (Public). Upload all files, then Settings > Pages > Branch: main > Save.
   Your app address: https://YOURNAME.github.io/hisab/
2. console.cloud.google.com > New project > enable "Google Drive API".
3. Google Auth Platform: fill in app name and email, choose External, add your Gmail (and any other users) under Test users.
4. Clients > Create client > Web application. Authorised JavaScript origin: https://YOURNAME.github.io (no /hisab). Copy the Client ID.
5. On GitHub, open index.html > pencil icon > replace PASTE_YOUR_GOOGLE_CLIENT_ID_HERE with the ID > Commit.
6. On Android, open the app address in Chrome > menu > Add to Home screen / Install app.
