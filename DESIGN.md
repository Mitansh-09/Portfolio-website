# Portfolio design notes

## Audit and decisions

The old hero used an abstract coil unrelated to the work. The new deck links to three working case studies. Each card displays the real project interface at its original aspect ratio. Three thumbnail buttons allow direct selection. The project index retains the screenshots. The previous contact section depended on a visitor already knowing what to request. Service selection now starts a brief with the scope and reply address.

The editorial layout uses Space Grotesk for display, Geist for body, 12px labels and an 8px spacing unit. Aim for roughly 60% base surface, 30% supporting surfaces and type, 10% orange emphasis. The palette inverts at Services unless the reader has saved a preference. Reduced motion keeps a static project image and manual controls.

## Delivery

Vercel builds with `npm run build -- --base=/`. GitHub Pages builds with `npm run build:pages`. The default inquiry action opens an email draft. For automatic delivery, set the public Web3Forms form ID as VITE_WEB3FORMS_KEY in Vercel for Production and redeploy. Never put a private API secret in a VITE_ variable. Verify receipt and Reply-To with a test inquiry. The GitHub Pages build uses draft mode when that variable is absent.

## References

- [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) for the visual audit.
- [Hallmark](https://github.com/almeidamarcell/hallmark-design-skill) for the editorial theme and structure review.
- [BundUI Magnetic Button on 21st.dev](https://mcp.21st.dev/%40bundui/components/magnetic-button) as an interaction reference for the local spring anchor.
- [Astryx](https://github.com/meta/astryx) for the submission control and neutral theme.
