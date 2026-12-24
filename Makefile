# Every project command runs in Docker (CLAUDE.md §9).
DC  := docker compose -f dev/docker-compose.yml
RUN := $(DC) run --rm --no-deps -T frontend

.PHONY: help build-dev dev-up dev-down dev-logs lint check build qa format hooks

help: ## List targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-12s %s\n", $$1, $$2}'

build-dev: ## Build the dev image; renews the dependencies volume (after changing package.json)
	$(DC) down -v
	$(DC) build

dev-up: ## Start the dev server at http://localhost:14321 and wait until healthy
	$(DC) up -d --build --wait

dev-down: ## Stop the dev server
	$(DC) down

dev-logs: ## Follow the dev server logs
	$(DC) logs -f

lint: ## ESLint and Prettier check
	$(RUN) sh -c "npm run lint && npm run format:check"

check: ## Types of the Astro and TypeScript files
	$(RUN) npm run check

build: ## Production build into frontend/dist
	$(RUN) npm run build

qa: lint check build ## Everything CI checks

format: ## Format the frontend
	$(RUN) npm run format

hooks: ## Install the git pre-commit hook
	sh scripts/install-hooks.sh
