# Chat references

Use Node.js 24 and Git from a trusted Verksted checkout. Run from the repository root.
Choose a new output directory. The builder refuses to overwrite existing files.

```sh
node --test tools/references/package.test.mjs
node tools/references/package.mjs build references
node tools/references/package.mjs verify references
```

The builder reads the current commit. Commit intended changes before building.
The Chat references workflow also publishes a downloadable artifact for each successful
run. Use a main branch run for adoption. Pull request artifacts can refer to temporary
merge commits. Extract the archive before verification against the matching checkout.

Add the three numbered text files together to your chat project. Keep manifest.json
for verification. Remove earlier copies when updating. Use public or authorized data only.

Start a new chat and ask:

> Use Verksted. Which document defines Counterweight? Give its identifier, version,
> source link and the opening sentence under Originating Intent and Transformative Change.
> Say if you cannot access it.

Compare the reply with the source. Then try a real decision. A correct quotation
only checks retrieval of that passage. Evaluate the reasoning separately.

## What the checks cover

The package includes the README, North Star, five principles, governance, lifecycle
and three participant charters. Repository contributor instructions and internal
records are excluded. Update the explicit inventory and its test together when scope changes.
The builder checks the current simple metadata format and relative inline Markdown
document links. It does not validate external URLs, anchors or all Markdown syntax.

Format 1 records the Git commit, source paths, document identities, versions, status,
approval dates and SHA-256 digests. Source hashes cover original Git bytes. Bundle
hashes cover UTF-8 text with source links, LF line endings and normalized document
separators. Draft status and approval are independent. The verifier reconstructs
all four files from trusted Git sources and rejects changed, missing or extra files.
A standalone manifest cannot authenticate itself or establish what a model used.
