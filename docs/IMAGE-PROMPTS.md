# Visuels illustratifs — provenance et prompts

Générés le 7 décembre 2026 avec l’outil intégré `image_gen` (mode built-in du skill `imagegen`). Aucun appel API personnalisé, aucune image de banque ni photo externe récupérée. Ces scènes ne représentent pas les plats, les mains ou les locaux réels du restaurant. Le logo fourni n’a pas servi de cible de transformation et reste intact.

Les fichiers consommés par le site sont dans `public/images/`. Conversion WebP qualité 84, largeur maximale 1400 px (hero et gestes) ou 900 px (autres), sans agrandissement. Images de plats en 5:4 ; catégories carrées. `next/image` fournit les variantes adaptées au navigateur.

Le rendu a été inspecté dans les captures de l’accueil : poisson/riz/légumes, poulet/oignons, mafé, gestes de cuisine, brochettes, pastels et bissap. Remplacer ces images par des photographies officielles autorisées avant une présentation commerciale réelle, puis mettre à jour les alternatives et les mentions « illustratif ».

## Prompts exacts

### Refonte du 8 décembre 2026 — hero immersif

- Outil intégré `image_gen`, génération originale sans image de référence transmise à l’outil, fond opaque.
- Destination : `public/images/goudia-hero.webp`, 1672 × 941 px, 297 380 octets, WebP qualité 85 via Sharp, sans agrandissement.
- Original conservé : `C:/Users/DELL/.codex/generated_images/01a25219-1274-76b1-a043-ec19576c284b/exec-a01a14ce-962d-40f6-aa36-9ccc42ebbb46.png`.
- Image illustrative, déclarée comme telle dans l’accueil et son alternative. Le logo officiel n’a pas été utilisé pour la génération.
- Prompt exact :

> Use case: photorealistic-natural. Asset type: widescreen culinary website hero background, landscape 2048x1152. Create an original photorealistic editorial food photograph for Les Saveurs de Goudia, a family cuisine restaurant in Dakar. A generous authentic-looking Senegalese thieboudienne sharing platter: orange-red short grain broken rice, a beautifully cooked whole fish, carrot, cassava, cabbage and eggplant, arranged naturally on a large cream handmade ceramic platter. Three-quarter overhead view, appetizing natural food texture, subtle warm light from upper right. Composition is essential: the platter fills the RIGHT HALF, its center at 78% of frame width, the right edge may crop gently; LEFT 48% is quiet clean dark cocoa-brown textured tabletop (#512B1B in deep shadow), empty negative space reserved for website HTML text. Entire platter visually legible, not an extreme food close-up. Small linen napkin in deep burgundy #8B2118, a lime wedge and a small wooden serving spoon near the right-side plate only. Warm artisanal Senegalese family hospitality, inviting and grounded, high-end food editorial quality without ostentation. Restrained warm cream, deep burgundy, cocoa and natural golden food tones. Smooth natural shadow falloff, no black vignette. NO text, NO typography, NO logo, NO watermark, NO UI, NO hands or people, NO restaurant interior, NO unrelated seafood or western dishes. Output only the photograph.

### Visuels initiaux du 7 décembre

Chaque prompt est la concaténation de ce préfixe, du sujet ci-dessous et du suffixe commun.

**Préfixe** : `Use case: photorealistic-natural. Asset type: illustrative placeholder for French Senegalese restaurant website Les Saveurs de Goudia. `

**Suffixe** : ` Photorealistic professional food photography, natural warm daylight, appetizing real food texture, restrained cream chocolate and earthy red palette, sophisticated but homely Modern Heritage mood. No text, no logo, no graphics, no borders, no collage. This is an illustrative generated scene, not a real restaurant photograph.`

Paramètre : `transparent_background: false`. Aucun visuel de référence fourni à ces générations.

### thieboudienne

- Destination : `public/images/thieboudienne.webp`.
- Original généré : `exec-a2c5235a-b47b-46d8-a1cb-6f59b2a80636.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> A Senegalese thieboudienne, a generous piece of cooked fish, broken reddish rice, carrot, eggplant, cabbage and cassava in a large handmade ivory ceramic serving dish. Editorial overhead close-up, dish fills most of frame with a little natural ecru linen and wood visible. Landscape 5:4 composition.

### yassa

- Destination : `public/images/yassa.webp`.
- Original généré : `exec-4a02434e-344b-4933-9682-67ff79a75a73.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> Senegalese chicken yassa, beautifully browned chicken leg, generous soft caramelized onion sauce and white rice on a round cream stoneware plate. Three-quarter overhead food portrait, ivory linen and natural wood. Landscape 5:4.

### mafe

- Destination : `public/images/mafe.webp`.
- Original généré : `exec-3467036f-d11a-4138-b312-21e5a35564b2.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> Senegalese beef mafe, tender beef in rich brown peanut sauce with carrots and white rice served in a shallow terracotta bowl on warm ivory linen. Landscape 5:4 food portrait.

### savoir-faire

- Destination : `public/images/savoir-faire.webp`.
- Original généré : `exec-92282588-be10-4f60-b379-384e5a919a5a.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> Close-up editorial photograph of dark-skinned adult hands stirring a red-orange rice dish with vegetables in a large traditional cooking pot with a wooden spoon. Only hands and apron visible, no face. Warm home kitchen, soft sidelight, honest natural textures, slightly dark background. Landscape 5:4.

### grillades

- Destination : `public/images/grillades.webp`.
- Original généré : `exec-332a67a8-6901-46f8-8198-8b6021602337.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> Charcoal-grilled skewers of chicken and vegetables, appetizing sear marks, lime, on simple cream ceramic plate on natural ecru linen. Close-up centered food portrait, square.

### entrees

- Destination : `public/images/entrees.webp`.
- Original généré : `exec-d6a47419-b3ad-4c45-9f58-be901dca5792.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> A small plate of Senegalese pastels, golden crisp fried fish pastries, with small bowl of tomato dip, on ivory linen. Centered overhead editorial food photograph, square.

### bissap

- Destination : `public/images/bissap.webp`.
- Original généré : `exec-31f553ef-a040-4487-9e81-4f0f69b79b07.png`, conservé dans le dossier Codex `generated_images/01a25219-1274-76b1-a043-ec19576c284b`.
- Sujet exact :

> A clear glass of deep ruby-red hibiscus bissap drink with a few ice cubes, hibiscus petals next to it on a natural light stone table, close-up food editorial photograph, square.
