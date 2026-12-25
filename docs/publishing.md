# Publishing

How the site goes live, and how to go back. "The domain" is the band's own domain; in the commands,
`export DOMAIN=<the domain>` first. Every step here belongs to the owner of the account and the domain.

Merging to `main` publishes: the `deploy` job of `ci.yml` uploads to GitHub Pages the same build that the
end-to-end suite has just tested.

## First time

Keep this order: each step needs the one before.

1. **Turn Pages on**, before merging. Repository → Settings → Pages → Build and deployment → Source:
   **GitHub Actions**. Without it the first deploy fails.
2. **Verify the domain**, so that nobody else can use it on GitHub. Your profile → Settings → Pages →
   Add a domain. GitHub shows a `TXT` record named `_github-pages-challenge-<account>`: create it at the
   registrar and press Verify. Never delete that record.

   ```bash
   dig +short TXT _github-pages-challenge-<account>.$DOMAIN   # the code GitHub gave
   ```
3. **Merge the pull request** and wait for the `Publish` job to finish. The site is built for its own domain:
   at the `github.io` address it looks broken until step 4, and that is expected.
4. **Set the custom domain**. Repository → Settings → Pages → Custom domain: the domain, without `www`.
   GitHub warns that the DNS is not ready: expected.
5. **Stop the dynamic DNS**. If the router, the home server or a script updates the domain's address
   (DynHost), switch it off for this domain: it would undo the next step.
6. **Change the DNS** at the registrar. First write down the present records, for going back.

   | Name | Before | After |
   |------|--------|-------|
   | the domain | two `A` with home addresses | `A` 185.199.108.153 |
   | | | `A` 185.199.109.153 |
   | | | `A` 185.199.110.153 |
   | | | `A` 185.199.111.153 |
   | | | `AAAA` 2606:50c0:8000::153 |
   | | | `AAAA` 2606:50c0:8001::153 |
   | | | `AAAA` 2606:50c0:8002::153 |
   | | | `AAAA` 2606:50c0:8003::153 |
   | `www` | `A` with a home address | `CNAME` `<account>.github.io.` |

   Delete the old `A` records of both names. **Do not touch `MX`, `NS` or the SPF `TXT`**: they are the mail and the
   domain itself. No wildcard records (`*`).
   The change can take up to 24 hours to reach everybody; meanwhile some visitors still see the old site.

   ```bash
   dig +short A $DOMAIN; dig +short AAAA $DOMAIN; dig +short www.$DOMAIN
   dig +short MX $DOMAIN   # the same as before
   ```
7. **Enforce HTTPS**, when GitHub has issued the certificate (up to 24 hours). Repository → Settings → Pages →
   Enforce HTTPS.

   ```bash
   curl -sI https://$DOMAIN/ | head -1            # HTTP/2 200
   curl -sI http://$DOMAIN/ | grep -i location    # https
   curl -sI https://www.$DOMAIN/ | grep -i location
   curl -s https://$DOMAIN/uk/ | grep -i refresh  # the old English address leads to /en/
   ```
8. **Leave the old server on for a week**, then switch it off.

Afterwards: try the site on a phone without a VPN, the six videos included, and add the domain to Google Search
Console with its sitemap (`/sitemap-index.xml`): it is
what makes Google visit the new pages soon.

## Going back

- **To the old site**, at the registrar:
  1. Delete GitHub's four `A` and four `AAAA` records of the domain. The old site had no `AAAA`: if they stay, visitors
     with IPv6 keep reaching GitHub.
  2. Delete the `CNAME` of `www`: it cannot live with an `A` of the same name.
  3. Create the `A` of the domain and of `www` with the home address that answers. On 2026-12-24 only one of the two
     published did, and `www` had the other: check with `curl --resolve $DOMAIN:80:<address> http://$DOMAIN/`.
  4. Switch the dynamic DNS of step 5 on again.
- **To an earlier version of this site**: revert the pull request and merge the revert. To publish the same version again, re-run
  the whole workflow, not only `Publish`: the tested build is kept for one day.

The addresses come from GitHub's documentation, "Managing a custom domain for your GitHub Pages site", checked on
2026-12-24.
