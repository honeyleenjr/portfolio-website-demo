# Interactive Résumé & Portfolio Template

A reusable, responsive résumé and portfolio website built with v0, Next.js, React, Tailwind CSS, and v0 CMS. Visitors can explore experience, education, skills, certifications, and projects, or open a printable résumé and save it as a PDF.

**Demo only:** Alex Morgan is a fictional example. The experience, education, credentials, and projects shown are illustrative and do not describe the creator. The example links are placeholders.

## Getting started

1. Fork or clone this repository.
2. Use a Node.js version supported by Next.js and the pnpm version declared in `package.json`.
3. Run `pnpm install`, then `pnpm dev`.
4. Open `http://localhost:3000`. The printable résumé is at `/resume`.
5. Customize the Markdown frontmatter in `.v0-cms/` (profile, experience, education, skills, certifications, projects). Set `onResume` to control which entries appear in the printable résumé.
6. Run `pnpm build` to create a production build. Deploy your own copy using Vercel or another compatible Next.js host.

## Privacy

Use sample data for public demos. If you create a personal résumé, keep sensitive source material in a separate private repository. A publicly accessible website may be viewed, shared, or indexed by anyone, even when its source repository is private. Do not include credentials, private addresses, personal documents or secrets.

## License

The original template code and documentation are released under the [MIT License](LICENSE). Third-party dependencies and assets remain subject to their respective licenses.
