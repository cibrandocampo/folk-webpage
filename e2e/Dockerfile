# Playwright runner. The image version must match @playwright/test in package.json.
FROM mcr.microsoft.com/playwright:v1.66.1-noble

ENV NPM_CONFIG_UPDATE_NOTIFIER=false NPM_CONFIG_FUND=false NPM_CONFIG_AUDIT=false
WORKDIR /e2e
COPY e2e/package.json e2e/package-lock.json ./
RUN npm ci
COPY e2e/playwright.config.js ./
COPY e2e/tests ./tests

CMD ["npx", "playwright", "test"]
