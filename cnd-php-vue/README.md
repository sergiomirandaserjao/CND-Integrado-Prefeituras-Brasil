PHP plain + Vue (simple) project
--------------------------------
Structure:
- api/  -> contains api/index.php, crawlers and sqlite helper
- web/  -> simple frontend to call api
- data/ -> sqlite DB created on first run

Run:
- Start a PHP server serving the web/ folder, with document root pointing to web/:
    php -S localhost:8080 -t web
- Ensure api is accessible via relative path ../api/index.php from the web folder.
