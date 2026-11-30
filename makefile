build:
	@echo ⌛ building...
	yarn run build
	@echo done

check.search:
	@echo ⌛ checking every class has a docs page...
	yarn run check:search
	@echo done

install:
	@echo ⌛ installing...
	yarn
	@echo done

lint:
	@echo ⌛ linting...
	yarn run lint && yarn run lint:stylelint
	@echo done

run:
	@echo ⌛ running development...
	yarn run development

run.production:
	@echo ⌛ running production...
	yarn run production

start:
	@echo ⌛ starting...
	yarn install && yarn run start
	@echo ✅ done

typecheck:
	@echo ⌛ type checking...
	yarn run typecheck
	@echo done

# This repo's English, sent to KICL_I18N_URL in .env the way each deploy's Words step sends it. A release later, words.prune also removes the keys the files no longer have.
words:
	@node --env-file-if-exists=.env scripts/words.mjs Design/src/locales

words.prune:
	@node --env-file-if-exists=.env scripts/words.mjs Design/src/locales prune
