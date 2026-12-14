# Week 14 Node.js lab

A small server made only with Node's built-in `http` module.

```
npm install        # installs dotenv
cp .env.example .env
npm start          # http://localhost:3000
```

| Route | Answer |
|---|---|
| `GET /` | welcome text |
| `GET /time` | current time, also in Seoul time |
| `GET /data` | `data.json`, read with `fs` |
| `GET /hello?name=Shuhratkhon` | a greeting |
| anything else | 404 |
