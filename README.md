# XML sitemap generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/xml-sitemap-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Convert a list of same-host page URLs into an escaped XML sitemap. The demo works entirely in your browser and includes a downloadable result.

![XML sitemap generator with example inputs and output](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20xml-sitemap-generator) and mention `xml-sitemap-generator`.

## Try the example

The sample has four lines and one duplicate. Inspect the escaped ampersand in the map URL. Click **Try mixed hosts** to see how another origin is excluded. Select **Save XML** to download `sitemap.xml`.

This generator accepts absolute HTTP or HTTPS URLs without credentials, fragments or raw whitespace. It keeps the first origin, including the scheme and port. It omits optional dates and priorities. See the [Sitemaps protocol](https://www.sitemaps.org/protocol.html) for placement and size limits.

Use only canonical URLs you want indexed. Check the output and the sitemap location before deploying. The demo never crawls a URL or sends your data to an external service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/xml-sitemap-generator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("https://trail.example/").count); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
