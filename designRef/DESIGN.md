# Design System Strategy: The Ethereal Vault

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Ethereal Vault."** 

This system moves away from the "flat web" or generic "gaming dashboard" aesthetic. Instead, we are building a high-end, cinematic repository that feels like a physical holographic interface. To achieve a signature visual identity, we reject rigid, repetitive grids in favor of **intentional asymmetry** and **tonal depth**. 

We utilize massive "breathing room" (generous white space), overlapping glass panels to create a sense of three-dimensional space, and high-contrast typography scales that feel more like a luxury editorial magazine than a store. Every element should feel like it is floating in a deep, pressurized vacuum of space—tactile yet weightless.

## 2. Colors & Surface Philosophy
The palette is rooted in deep obsidian and navy hues, providing a high-contrast canvas for vibrant glowing accents and frosted textures.

*   **The "No-Line" Rule:** Designers are strictly prohibited from using 1px solid borders to define sections or layout structures. Boundaries must be defined through **Background Color Shifts**. For example, a `surface_container_low` section should sit directly on a `surface` background to create a subtle, sophisticated edge.
*   **Surface Hierarchy & Nesting:** Treat the UI as a series of physical layers. We use the `surface_container` tiers (Lowest to Highest) to create "nested" depth.
    *   Main Background: `background` (#080e19)
    *   Base Sections: `surface_container_low`
    *   Interactive Cards: `surface_container_highest`
*   **The "Glass & Gradient" Rule:** All floating panels must utilize **Glassmorphism**. Use `surface_variant` at 40-60% opacity with a `backdrop-blur` (20px-40px). 
*   **Signature Textures:** For primary calls to action, use a linear gradient transitioning from `primary` (#58bfff) to `primary_container` (#00b3fe) at a 135-degree angle. This provides a "metallic" soul that a flat fill cannot replicate.

## 3. Typography: The Editorial Edge
The system pairs a high-tech, geometric Display font with a highly legible, human-centric Sans-Serif for a "Futuristic Luxury" feel.

*   **Display & Headlines (Space Grotesk):** Used for brand moments and game titles. These should be set with tight letter-spacing (-2%) to feel authoritative and "engineered."
*   **Body & UI (Manrope):** Used for all functional data. Manrope’s clean apertures ensure readability against dark, glowing backgrounds.
*   **The Scale:** We utilize a dramatic jump between `display-lg` (3.5rem) and `body-md` (0.875rem). This high contrast mimics high-end gaming cinematics, where the focus is singular and undistracted.

## 4. Elevation & Depth
In this system, depth is a functional tool, not just an ornament.

*   **The Layering Principle:** Stack `surface_container` tiers to create a soft, natural lift. An inner game-stats card (`surface_container_highest`) should live inside a shop category container (`surface_container_low`).
*   **Ambient Glows (Shadows):** Standard black shadows are forbidden. When a floating effect is required, use "Ambient Glows"—shadows with large blur values (40px+) and low opacity (8%) using the `primary` or `surface_tint` color. This mimics light refracting through glass.
*   **The "Ghost Border" Fallback:** If a container requires a border for focus or accessibility, use the **Ghost Border**: the `outline_variant` token at 15% opacity. 
*   **Glowing Accents:** For the "Clairvex" signature look, use a 1px inner-border (stroke) on glass panels using a gradient of `primary` to `transparent` to simulate a light source hitting the edge of a glass pane.

## 5. Components

### Buttons
*   **Primary:** A "Metallic Glow" button. Background: `primary` to `primary_dim` gradient. Text: `on_primary`. Corner Radius: `md`. 
*   **Secondary (Glass):** Backdrop blur (12px), `surface_variant` at 30% opacity, and a 1px "Ghost Border" using `primary`.
*   **Tertiary:** No background. Text uses `primary` with a `label-md` uppercase style and +5% letter spacing.

### Cards & Lists
*   **Card Anatomy:** Use `surface_container_highest` with a `xl` corner radius. **Strictly no dividers.** Separate content blocks with 24px or 32px of vertical white space.
*   **Interactive State:** On hover, the card's ghost border should transition from 15% opacity to 60% using the `primary` color, creating a "wake up" glow effect.

### Input Fields
*   **Style:** Underlined or "Soft Box." Use `surface_container_lowest` as the fill. 
*   **Active State:** The bottom border transforms into a `primary` glow, and the `label-sm` floats above, using the `tertiary` color for high-visibility tech-branding.

### Immersive Components (Signature)
*   **The "Hologram" Selection Chip:** Uses `tertiary_container` with a subtle pulse animation.
*   **The Cinematic Scroller:** A horizontal list where the center item is 110% scale and fully opaque, while flanking items use `surface_variant` transparency and 80% scale.

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical layouts (e.g., a massive `display-lg` headline offset to the left with small `body-md` text on the far right).
*   **Do** use `primary_fixed_dim` for icons to give them a constant "lit" appearance.
*   **Do** leverage the "Ghost Border" for subtle containment on busy backgrounds.

### Don't:
*   **Don't** use 100% opaque, solid borders for layout—it breaks the "Vault" immersion.
*   **Don't** use pure white (#FFFFFF) for body text. Always use `on_surface` (#e0e5f6) to reduce eye strain in dark environments.
*   **Don't** use standard "Drop Shadows." If an element needs to pop, use Tonal Layering or an Ambient Glow.