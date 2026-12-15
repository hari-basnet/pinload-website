# Pinload website

Static site (no build step): home, support, privacy policy, terms and delete-account pages.

Before publishing:
- Replace `managerliteapp@gmail.com` in every file (`grep -rl managerliteapp@gmail.com .`).
- The URLs use `https://hari-basnet.github.io/pinload-website`. If you add a custom domain, replace it in the HTML, `sitemap.xml`, `robots.txt` and `llms.txt`, and add a `CNAME` file.
- GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/ (root)`.
- The support form posts to formsubmit.co, which asks you to confirm the email once on first use.

Play Console wants the privacy policy at `/privacy-policy.html` and account deletion at `/delete-account.html`.
