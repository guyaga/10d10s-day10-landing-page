# Directions file (`plan/directions.json`)

`scripts/directions.mjs` reads this file and makes one image per entry, all in parallel.

```json
{
  "model": "sunburst",
  "quality": "high",
  "size": "2048x1280",
  "out": "plan/directions",
  "items": [
    {
      "id": "a",
      "idea": "The page behaves like a bakery's flour-dusted order slip, because every loaf is made to order.",
      "prompt": "A finished website first screen, straight-on, filling the whole frame, no browser or device around it. <the idea, in visual words>. Headline, exactly: \"...\". Navigation, exactly: \"Menu · Order · Visit\". Button, exactly: \"Order for tomorrow\". <typeface character, colours with hex, the photo and its crop, where everything sits>. No other text. Not a template: no icon cards, no gradients.",
      "ref": ["brand/logo.png"]
    },
    { "id": "b", "idea": "...", "prompt": "..." },
    { "id": "c", "idea": "...", "prompt": "..." }
  ]
}
```

| Field | Default | Notes |
|---|---|---|
| `model` | `sunburst` | `sunburst` = GPT Image 2.5 Sunburst (best). `flare` = GPT Image 2.5 Flare (fast, cheaper drafts). Any full model id also works |
| `quality` | `high` | `low`, `medium`, `high` |
| `size` | `2048x1280` | First screen desktop. Phone first screen: `1024x1536`. Section strips: `2048x1280` or `1536x1024` |
| `out` | `plan/directions` | Folder for `<id>.png` |
| `items[].ref` | none | Up to 4 reference images (logo, product, the chosen direction). With refs the call is an edit, so the look carries over |

## Writing a good direction prompt
- Say it is a **finished website screen, straight-on, no browser frame**, or the model draws a laptop.
- Give the exact headline, navigation and button text in quotes, and say "No other text".
- Name the type character ("tall condensed grotesk, very large"), colours as hex, the photo and its crop, and where each thing sits.
- Make the three ideas different in structure, not only colour: for example a giant photo with one line / a typographic poster / a product floating on a plain ground.
- Hebrew pages: say "Hebrew text, right-to-left layout" and keep the Hebrew lines short; image models still misspell long Hebrew. The real page uses real text anyway.

## Cost (GPT Image 2.5, December 2026)
About $0.05 for one `high` 2048x1280 Sunburst image (measured 29.12.2026), less for `medium` or Flare. The script prints the cost the API reports for each image. `--dry-run` prints the prompts and an estimate without calling anything.

## Codex route (`--codex`)
For members with ChatGPT and Codex CLI: each image is made by `codex exec` with its built-in image tool, on the ChatGPT plan instead of API credit. Slower, one at a time, and the image model is whatever Codex uses. Refs are passed with `-i`.
