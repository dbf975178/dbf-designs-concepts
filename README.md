# DBF Design concept sites

Seven fictional campaign websites for Democratic, nonpartisan and independent campaigns: city council, ballot measure, mayoral movement, U.S. Senate, county party, state party and governor.

All names, committees and places are invented.

## Run it
Open `index.html`, or serve the folder: `python3 -m http.server`.

## Publish on GitHub Pages
Push to a repo, then Settings > Pages > Deploy from branch > `main` / root. All links are relative, so it works at `username.github.io/repo-name/`.

## Imagery
All imagery in the samples is original illustration drawn for this project. The samples contain no stock photos or other third-party photographs.

## Structure
- `index.html`: gallery
- `sites/<slug>/index.html`: one self-contained site each
- `sites/<slug>/art/` (council: `img/`): original SVG illustrations for that site
- `assets/`: shared script and image credits
- `previews/`: gallery thumbnails

Built by DBF Design.
