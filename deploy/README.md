# Deploying to the VPS

The server only serves files. Nothing is built on it and Node is not needed: GitHub builds the site and publishes the result as plain files on the `build` branch.

Domain used below: `axiom-il.co` (the app stays on `gates.axiom-il.co`). Replace it if yours differs.

## One-time setup

1. DNS: the `A` record for `@` must already point to the VPS IP (it does).
2. Install git if missing: `sudo apt install -y git`
3. Get the site:
   ```bash
   sudo git clone --depth 1 --branch build https://github.com/abuelhijarwad/abuelhijarwad.github.io.git /var/www/axiom
   ```
4. Webhook for the contact form (kept outside the web folder, so updates never overwrite it):
   ```bash
   sudo mkdir -p /etc/axiom
   sudo tee /etc/axiom/runtime-config.js >/dev/null <<'JS'
   window.__AXIOM_CONFIG__ = { discordWebhook: 'PASTE_THE_DISCORD_WEBHOOK_URL_HERE' }
   JS
   ```
   Without it the form opens the visitor's email app instead.
5. nginx: copy `nginx-axiom.conf` to `/etc/nginx/conf.d/axiom-site.conf`, then
   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```
6. HTTPS: `sudo certbot --nginx -d axiom-il.co` (choose to redirect HTTP to HTTPS).

## Automatic updates

Every push to `main` makes GitHub rebuild the site and refresh the `build` branch. Let the server check for it every 5 minutes (run these from the folder that contains `update.sh`):

```bash
sudo install -m 755 update.sh /usr/local/bin/axiom-update
echo '*/5 * * * * root /usr/local/bin/axiom-update >/dev/null 2>&1' | sudo tee /etc/cron.d/axiom-update
sudo axiom-update          # test once; prints nothing when already up to date
```

A change shows up on the site about 2 to 7 minutes after the push. If a build fails, the server keeps the last working version.

## Without git

Download the contents of the `build` branch as a zip or tar file, then:
```bash
scp axiom-site.tar.gz user@SERVER:/tmp/
ssh user@SERVER 'sudo mkdir -p /var/www/axiom && sudo tar -xzf /tmp/axiom-site.tar.gz -C /var/www/axiom'
```
In that case skip `update.sh` and repeat the two commands for each update.
