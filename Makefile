# Every project command runs in Docker (CLAUDE.md §9).
DC  := docker compose -f dev/docker-compose.yml
RUN := $(DC) run --rm --no-deps -T frontend
E2E := docker compose -f e2e/docker-compose.yml
E2E_FILES := /e2e/package.json /e2e/playwright.config.js /e2e/tests
export HOST_UID := $(shell id -u)
export HOST_GID := $(shell id -g)

.PHONY: help build-dev dev-up dev-down dev-logs lint check build qa e2e e2e-run format hooks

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
	$(RUN) sh -c "npm run lint && npm run format:check && npx prettier --config .prettierrc.json --check $(E2E_FILES)"

check: ## Types of the Astro and TypeScript files
	$(RUN) npm run check

build: ## Production build into frontend/dist
	$(RUN) npm run build

qa: lint check build ## Lint, types and build

e2e: build e2e-run ## Build and run the end-to-end suite; report in e2e/artifacts/report

e2e-run: ## End-to-end suite on the existing frontend/dist
	mkdir -p e2e/artifacts
	$(E2E) build
	@# Tear down even when interrupted or failing; keep the runner's exit status.
	trap '$(E2E) down -v --remove-orphans' EXIT INT TERM; $(E2E) run --rm -T playwright

format: ## Format the frontend
	$(RUN) sh -c "npm run format && npx prettier --config .prettierrc.json --write $(E2E_FILES)"

hooks: ## Install the git pre-commit hook
	sh scripts/install-hooks.sh
