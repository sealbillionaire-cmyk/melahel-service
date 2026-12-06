<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- GitHub Pages builds explicitly prerender public pages and the XML sitemap and upload the client HTML/assets directory, never the server bundle, because Pages is static hosting.
- Keep Vite's base URL, TanStack's build/runtime basepath, and public asset URLs aligned so repository-subpath deployments work without affecting the Lovable root URL.
- Derive sitemap entries from explicit route staticData decisions using the inventory helper; omit lastmod without authoritative page-specific dates to keep discovery accurate.
