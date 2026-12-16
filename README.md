# ahoy_button

Voice buttons of virtual Youtuber Hosho Marin. Not support IE.

## Screenshots

main page:
![](screenshots/mainpage.jpg)

playlist:
![](screenshots/playlist.jpg)

## Project setup
Use Node.js `^22.18.0 || >=24.11.0`. Node.js 24.11+ on the 24.x line is recommended.

```sh
npm install
```

### Voice data generator (optional)

The generator requires Python 3.10 or later. Run these commands from the project root.

```sh
python3 -m venv src/ahoy_button_venv
# macOS and Linux
source src/ahoy_button_venv/bin/activate
# Windows (Git Bash)
# source src/ahoy_button_venv/Scripts/activate
python -m pip install -r src/requirements.txt
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```
