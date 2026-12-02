# The Velvet Hour

A browser bartender arcade with an illustrated back bar, 30 cocktail orders, and a waiter's notebook. Each shift starts with a random order. Refreshing the tab skips the last drink when browser session storage is available. [Play The Velvet Hour](https://happy-wave-08ae5020f.6.azurestaticapps.net/).

Switch between the Spirits, Liqueurs & aperitifs, and Mixers shelves to find 24 bottles. The notebook lists the shelf for each ingredient. Click bottles and one of seven garnishes, choose **Shake**, **Stir**, or **Build**, then **Serve drink**. Click a selected bottle again to remove it. **Clear glass** starts the current mix over.

Listen to the martini order. The classic gin and vodka martinis are stirred and served with an olive. The Bond-style vodka martini uses the same bottles as the vodka martini but calls for a shake. The Vesper gets a lemon twist, the Manhattan a cocktail cherry, and the Mint Julep a mint sprig.

- **Easy** keeps the recipe open. A customer waits while you correct a missed order.
- **Rush** gives you 90 seconds. Peek at the notebook while the clock runs. Each correct drink scores one point. A miss brings the next order.

## Run locally

Serve the project root with any static HTTP server, such as `python -m http.server 8000`, and open `http://localhost:8000`.

Run the recipe tests with `node --test tests/rules.test.mjs`. The deployment workflow publishes the game files to Azure Static Web Apps on pushes to main.
