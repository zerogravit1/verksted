# Chat references

## Use Verksted in a chat project

You can use a prepared package without installing Git, Node.js or any other development tools.

1. Open [Chat references runs](https://github.com/zerogravit1/verksted/actions/workflows/references.yml). Choose a successful run for the revision you want. For the [PR #5 preview](https://github.com/zerogravit1/verksted/actions/runs/52541740880), scroll to **Artifacts** and select the item named `verksted-references-…`. GitHub requires sign-in and read access. Artifacts expire. A pull request build may reference a temporary merge commit.
2. Extract the ZIP into a new folder. Keep `manifest.json` locally. Its `revision` identifies the source commit. Use that revision to label your project.
3. Create a project in your chat service, such as Claude or ChatGPT. Add the following three files together as project knowledge or sources. If any upload fails, resolve it before relying on the full set.

   | File | Contents |
   | --- | --- |
   | `01-foundations-and-governance.txt` | Overview, North Star, five principles and governance |
   | `02-lifecycle.txt` | Software development lifecycle |
   | `03-participant-charters.txt` | Counterweight, Byggmester and Gransker |

4. Save this instruction in project settings or include it in your first message.

   > When I ask to use Verksted, consult the relevant project documents. Identify missing or conflicting sources. Ask before acting beyond the scope I give you.

5. Start a new conversation inside the project. Ask for a passage you can check.

   > Use Verksted. Which document defines Counterweight? Give its identifier, version, source link and the opening sentence under Originating Intent and Transformative Change. Say if you cannot access it.

   Compare the reply with the third file. This checks retrieval of one passage. Try a decision next.

   > Use Verksted. Visitors sometimes arrive at our library and find it closed. Someone suggested building a mobile app to show opening hours. What should we do? Give advice only.

   Does the answer establish what visitors wanted to do? Try adding that some visitors used the outdoor book drop. Check whether the advice changes.

Use only information you may share with the service. When updating, replace all three files together or create a separate project. Repeat the source check in a fresh conversation.

## Use the files in your own environment

The interface is three UTF-8 documents and a JSON manifest. Extract the ZIP first. Run any one example from inside the extracted folder. Keep scripts outside that folder so the package verifier sees exactly four files.

Compare each SHA-256 digest with the matching `bundles[].sha256` in a trusted manifest. Hash the original bytes before decoding. A matching digest alone cannot establish who supplied the manifest.

### Bash with GNU coreutils

```bash
set -e
sha256sum 01-foundations-and-governance.txt 02-lifecycle.txt 03-participant-charters.txt
```

### Python 3

This example checks the file set and digests against the local manifest, then makes the decoded text available by filename in `references`.

```python
import hashlib
import json
from pathlib import Path

manifest = json.loads(Path("manifest.json").read_text(encoding="utf-8"))
if manifest["format"] != 1:
    raise ValueError("Unsupported manifest format")

files = [
    "01-foundations-and-governance.txt",
    "02-lifecycle.txt",
    "03-participant-charters.txt",
]
if [b["name"] for b in manifest["bundles"]] != files:
    raise ValueError("Unexpected reference set")

references = {}
for bundle in manifest["bundles"]:
    name = bundle["name"]
    data = Path(name).read_bytes()
    if hashlib.sha256(data).hexdigest() != bundle["sha256"]:
        raise ValueError(f"Checksum mismatch for {name}")
    references[name] = data.decode("utf-8")
    print(bundle["sha256"], name)
```

### Java 17 or later

Save as `CheckReferences.java` one directory above the extracted files and run `java ../CheckReferences.java` with a JDK. Compare the printed digests manually.

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.List;

class CheckReferences {
    public static void main(String[] args) throws Exception {
        var sha = MessageDigest.getInstance("SHA-256");
        for (var name : List.of(
                "01-foundations-and-governance.txt",
                "02-lifecycle.txt",
                "03-participant-charters.txt")) {
            var bytes = Files.readAllBytes(Path.of(name));
            var digest = HexFormat.of().formatHex(sha.digest(bytes));
            System.out.println(digest + "  " + name);
        }
    }
}
```

For an application, supply each verified file to your existing document store or assistant using its supported import mechanism. Retain the filename and revision alongside the text. Preserve the source links when indexing sections. These examples run locally and send no data.

## Build or verify a package from source

Use Node.js 24 and Git from a trusted Verksted checkout. Run from the repository root.
Choose a new output directory. The builder refuses to overwrite existing files.

```sh
node --test tools/references/package.test.mjs
node tools/references/package.mjs build references
node tools/references/package.mjs verify references
```

The builder reads the current commit. Commit intended changes before building.
Extract downloads before verifying them against a checkout at the exact revision recorded in the manifest. The commands above use the directory named `references`.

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
