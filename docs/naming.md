# File naming

Every portrait file is named for what it shows, in three parts separated by underscores; each part is lowercase words joined by hyphens:

```
<category>_<source>_<content>.<ext>
game_metal-gear-solid_salute-beret-eyepatch.webp
```

- **category** — one of the fixed list below.
- **source** — the work, artist, technique or format the image follows: `metal-gear-solid`, `van-gogh`, `cross-stitch`, `polaroid`.
- **content** — one to four words for what is in this image: the costume, pose, prop or scene that sets it apart (`salute-beret-eyepatch`, `ink-action-aim`). Never a generic word such as `portrait`, `image`, `final` or a number on its own.

The original and the deployed file share the same stem; only the extension differs (`….png` in the package, `….webp` on the site). A replacement keeps the stem unless its content changes.

Every new file is renamed to this structure as soon as it arrives, before anything else is done with it, including references and candidates that never reach the site. It then moves to the owner's portfolio folder: `queue/` until it is live, `originals/` once it is, `archive/` for references and versions that were not chosen.

## Categories

| Category | For |
| --- | --- |
| `game` | video games |
| `anime` | Japanese anime and manga |
| `manhwa` | Korean comics |
| `cartoon` | Western animation |
| `comic` | comics and strips |
| `art` | fine art and art movements |
| `craft` | crafts and physical media |
| `tech` | computing looks |
| `format` | printed and collectible formats |
| `movie` | films |
| `tv` | live-action TV |
| `naples` | Neapolitan heritage |
| `occasion` | the dated and time-of-day avatars in `public/avatars/occasions/` |
| `everyday` | the everyday portrait and its live layers |

## Working files

Files that are not deployed add a fourth part, or use a `ref-` content, so they sort next to the image they belong to:

| Pattern | Meaning |
| --- | --- |
| `<category>_<source>_ref-<what>` | a reference picture, such as `game_ace-attorney_ref-edgeworth-arms-crossed` |
| `<stem>_candidate` or `_candidate-<n>` | a version that was not chosen |
| `<stem>_superseded` | a version that was live and was replaced |
| `<stem>_crop-2x3` | a prepared crop |
| `<stem>_duplicate` | a byte-identical copy |
| `<stem>_site-copy` | a copy of the deployed file |
