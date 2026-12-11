# MEC Lander on Linode

The public URL is [madrascollege.ac.in/dummy/dummy-home](https://madrascollege.ac.in/dummy/dummy-home).
GitHub Actions connects to `194.195.116.136` as `mecdeploy`. The server builds the current `main` commit and serves it on loopback port 3100.

## Server setup

Run these checks as an administrator on the server. The app needs Node.js 22.13 or later, npm, git, curl, and systemd. The service runs `/usr/bin/node`. If Node is installed elsewhere, use its absolute path in the service and ensure the deployment account can find both Node and npm over SSH.

```sh
/usr/bin/node --version
id mecdeploy
nginx -T 2>/dev/null | grep -En 'madrascollege[.]ac[.]in|location.*dummy|3100'
```

Create the unprivileged service account if it is missing. Prepare the release directories and clone the repository as that account if a checkout is missing.

```sh
id mecdeploy >/dev/null 2>&1 || useradd --create-home --shell /bin/bash mecdeploy
install -d -m 0755 -o mecdeploy -g "$(id -gn mecdeploy)" /srv/meclander /srv/meclander/releases
test -d /srv/meclander/repo/.git || sudo -u mecdeploy git clone --single-branch --branch main https://github.com/ilayabharathi-ags/meclander.git /srv/meclander/repo
```

From a trusted checkout of this revision, install the service and deployment script as root.

```sh
install -m 0755 deploy/linode/deploy-meclander /usr/local/bin/deploy-meclander
install -m 0644 deploy/linode/meclander.service /etc/systemd/system/meclander.service
visudo -f /etc/sudoers.d/meclander
systemctl daemon-reload
systemctl enable meclander.service
```

The sudoers entry is `mecdeploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart meclander.service`.

The apex domain redirects to `www.madrascollege.ac.in`. In the existing HTTPS vhost that serves `www.madrascollege.ac.in`, add the locations from [nginx.conf](nginx.conf). If the earlier MEC Lander snippet is installed, replace that snippet so the broad `/dummy/` proxy and redirects are removed. Keep the existing website's vhost and static directory configuration. Run `nginx -t` before `systemctl reload nginx`.

## GitHub Actions setup

In the [linode-preview environment](https://github.com/ilayabharathi-ags/meclander/settings/environments), configure the following values.

| Name | Type | Value |
| --- | --- | --- |
| `LINODE_HOST` | Variable | `194.195.116.136` |
| `LINODE_SSH_KEY` | Secret | Private key dedicated to the `mecdeploy` account |
| `LINODE_KNOWN_HOSTS` | Secret | Verified server host-key line for `194.195.116.136` |

Install the deploy key's **public** half in `~mecdeploy/.ssh/authorized_keys` with the `restrict` option. Set the directory and file modes to 0700 and 0600 respectively, owned by `mecdeploy`. To get a known-hosts line directly from the server console, use `awk '{print "194.195.116.136", $1, $2}' /etc/ssh/ssh_host_ed25519_key.pub`.

Once these settings are in place, merge to `main` or run [Deploy MEC Lander to Linode](https://github.com/ilayabharathi-ags/meclander/actions/workflows/deploy-linode.yml) manually on `main`. The workflow verifies the public page and its font after deployment. For a service failure, inspect `journalctl -u meclander.service -n 50 --no-pager` on the server.
