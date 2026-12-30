# Minimalist CV

Simple web app that renders minimalist CV with print-friendly layout.

## Features

- Setup only takes a few minutes [single config file](./src/data/resume-data.tsx)
- Built using Next.js 16, React, Typescript, Shadcn/ui, TailwindCss
- Auto generated Layout
- Responsive for different devices
- Static export deployed to Cloudflare Pages

## Local development

1. Install dependencies:

   ```bash
   bun install
   ```

2. Start the local Server:

   ```bash
   bun dev
   ```

3. Open the [Config file](./src/data/resume-data.tsx) and make changes

## Docker

`Dockerfile` and `docker-compose.yaml` do not work as they stand: they use Node 18, below the
20.9 that Next.js 16 requires, and start the app with `next start`, which cannot serve a static
export.

## References

[Original Repo](https://github.com/bartoszjarocki/cv)

## License

[MIT](https://choosealicense.com/licenses/mit/)
