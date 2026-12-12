.DEFAULT_GOAL := dev
.PHONY:
.SILENT:

build:
	yarn build

dev:
	yarn dev

docker:
	docker buildx build --platform linux/amd64,linux/arm64 --push -t smatthews02/word-clock:latest .

install:
	yarn install

lint:
	yarn lint

serve:
	yarn serve

typecheck:
	yarn typecheck

validate: typecheck lint
