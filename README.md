# Name service

Run `npm ci` and `npm run dev` to compile and start the service on port 8000.

## Store and retrieve a value

```sh
curl -G http://localhost:8000/put --data-urlencode 'key=demo' --data-urlencode 'value=hello world'
curl http://localhost:8000/get/demo
```

Expect `saved your key-pair` followed by `{"value":"hello world"}`. Repeat the first request with a different value to replace the entry. The [map](src/lib/utils.ts) lives in memory, so a restart clears it.

Use sample data only. The write route uses GET query parameters, which can appear in logs. The [router](src/index.ts) also exposes a key generation endpoint that returns private key material.

## Player validation

`POST /hitme` accepts JSON and checks it against the [Player schema](src/lib/schema.ts). Inspect the response’s `success` field. A successful validation echoes the parsed data without writing a player record to the map.
