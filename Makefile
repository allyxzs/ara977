# ARA 977 — Colonização Espacial
.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara977 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara977 demo
grafico:
	./bin/ara977 grafico assets/grafico.svg
serve:
	./bin/ara977 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara977 grafico /tmp/ara977-grafico-check.svg
	diff assets/grafico.svg /tmp/ara977-grafico-check.svg
	./bin/ara977 demo > /dev/null
	./bin/ara977 simular exemplo/habitat.json > /dev/null
clean:
	rm -rf node_modules dist
