Music Toolkit source (157 tools)

head.html   page markup and styles (everything before the main script)
js/         the main script, one file per tool or shared section, in load order
tail.html   the end of the page
build.py    joins them back into index.html:  python3 build.py

Each tool marked lazyTool('id', ...) only starts the first time you open it.
