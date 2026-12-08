# e2e: a repeated `--reporter` drops the earlier value

`--reporter list --reporter junit` runs only `junit`, and `--reporter junit --reporter list` runs only `list`. The earlier value is dropped without a warning, and the run exits 0. `--reporter list,junit` runs both.

`--target`, `--tag`, `--exclude-tag`, `--agent`, `--grep`, and `--grep-invert` each take several values when the flag is repeated.

A repeated flag also gets past a check: `--reporter list,dot` is `INVALID_CONFIG` (exit 2), and `--reporter list --reporter dot` runs `dot` alone.

No browser is needed: the config uses an engine that never opens anything.

## Run

```sh
npm install
npx e2e run --reporter list,junit
npx e2e run --reporter list --reporter junit
npx e2e run --reporter junit --reporter list
npx e2e run --reporter list,dot
npx e2e run --reporter list --reporter dot
```

Delete `.e2e` between runs to see which files each run writes.

Tested with e2e 0.26.1 on Node 22.22.3, Node 24.22.3, and Bun 1.4.5, and on e2e main at 9f760ece9 on Node 22.22.3 and 24.22.3.

`e2e merge-reports` does the same:

```sh
npx e2e run --shard 1/1 --output .e2e/shard-1
npx e2e merge-reports .e2e/shard-1 --output .e2e/merged --reporter junit --reporter markdown
```

`.e2e/merged` gets `summary.md` and no `junit.xml`; `--reporter junit,markdown` writes both.

## Output

`--reporter list,junit`: both run.

```
   ✓ |none| tests/example.e2e.ts > passes
 ✓ |none| tests/example.e2e.ts (1 test)

 Test Files  1 passed (1)
      Tests  1 passed (1)

      JUnit  .e2e/junit.xml
```

`--reporter list --reporter junit`: nothing is printed, exit 0, and `.e2e/junit.xml` is written.

`--reporter junit --reporter list`: exit 0, and no `.e2e/junit.xml`.

```
   ✓ |none| tests/example.e2e.ts > passes
 ✓ |none| tests/example.e2e.ts (1 test)

 Test Files  1 passed (1)
      Tests  1 passed (1)
```

`--reporter list,dot`: exit 2.

```
 ERROR  configuration error INVALID_CONFIG (config)
reporters "list" and "dot" are all interactive: each would show the run in the terminal, everything printed twice; run one of them
```

`--reporter list --reporter dot`: exit 0, `dot` alone.

```
.

 Test Files  1 passed (1)
      Tests  1 passed (1)
```
