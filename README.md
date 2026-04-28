# TypeThing

Simple TypeScript demo with two HTML pages whose viewmodels pass values to each other on button clicks.

## Run

```bash
# Optional if your environment allows npm registry access
npm install
npm run build

# Works immediately (prebuilt JS is included)
npm run start
```

Then open `http://localhost:8080/public/`.

## How data is passed

The two viewmodels use `sessionStorage` through `ViewModelBridge`:

- `PageOneViewModel` saves a message and navigates to `second.html`.
- `PageTwoViewModel` reads that message, lets you send a reply, then navigates back.
- `PageOneViewModel` reads the reply and displays it.
