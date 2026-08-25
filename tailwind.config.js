export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      "colors": {
          "surface-container-lowest": "#ffffff",
          "secondary-container": "#e7e2da",
          "secondary": "#615e58",
          "primary-fixed": "#ffdbd0",
          "on-primary-fixed": "#390b00",
          "surface-bright": "#fdf8f6",
          "background": "#fdf8f6",
          "surface-container-low": "#f7f3f0",
          "primary-container": "#d97757",
          "on-secondary": "#ffffff",
          "secondary-fixed": "#e7e2da",
          "surface-container-high": "#ece7e5",
          "inverse-surface": "#31302f",
          "secondary-fixed-dim": "#cbc6bf",
          "on-secondary-fixed": "#1d1b17",
          "on-tertiary-container": "#103115",
          "on-primary": "#ffffff",
          "on-error": "#ffffff",
          "tertiary": "#446645",
          "tertiary-container": "#779b76",
          "surface-dim": "#ddd9d7",
          "surface-container": "#f1edeb",
          "on-surface-variant": "#55433d",
          "on-error-container": "#93000a",
          "tertiary-fixed": "#c6edc3",
          "on-secondary-fixed-variant": "#494641",
          "on-secondary-container": "#67645e",
          "on-tertiary": "#ffffff",
          "surface-container-highest": "#e6e2df",
          "error-container": "#ffdad6",
          "tertiary-fixed-dim": "#aad0a8",
          "outline-variant": "#dbc1b9",
          "on-primary-fixed-variant": "#7a2f15",
          "primary-fixed-dim": "#ffb59e",
          "inverse-primary": "#ffb59e",
          "on-background": "#1c1b1a",
          "primary": "#99462a",
          "surface-variant": "#e6e2df",
          "on-tertiary-fixed": "#012107",
          "surface": "#fdf8f6",
          "on-primary-container": "#541400",
          "inverse-on-surface": "#f4f0ee",
          "surface-tint": "#99462a",
          "error": "#ba1a1a",
          "on-tertiary-fixed-variant": "#2d4e2f",
          "outline": "#88726c",
          "on-surface": "#1c1b1a",

          "hairline": "#e8e6dc",
          "primary-hover": "#c56545",
          "warning": "#9a6413",
          "warning-container": "#fbe6c4",
          "on-warning-container": "#4d3000",
          "info": "#3d5f77",
          "info-container": "#d7e6f0",
          "on-info-container": "#12303f"
      },
      "borderRadius": {
          "DEFAULT": "0.25rem",
          "lg": "0.5rem",
          "xl": "0.75rem",
          "2xl": "1rem",
          "full": "9999px"
      },
      "spacing": {
          "sm": "8px",
          "xxl": "32px",
          "gutter": "16px",
          "md": "12px",
          "xl": "24px",
          "container-margin": "24px",
          "lg": "16px",
          "xs": "4px",
          "huge": "48px"
      },
      "fontFamily": {
          "headline-lg": ["Inter", "sans-serif"],
          "display-lg": ["Inter", "sans-serif"],
          "code": ["JetBrains Mono", "monospace"],
          "body-lg": ["Inter", "sans-serif"],
          "display-sm": ["Inter", "sans-serif"],
          "label-caps": ["Inter", "sans-serif"],
          "headline-sm": ["Inter", "sans-serif"],
          "body-sm": ["Inter", "sans-serif"]
      },
      "fontSize": {
          "headline-lg": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "500" }],
          "display-lg": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "500" }],
          "code": ["13px", { "lineHeight": "20px", "fontWeight": "400" }],
          "body-lg": ["15px", { "lineHeight": "24px", "fontWeight": "400" }],
          "display-sm": ["30px", { "lineHeight": "36px", "letterSpacing": "-0.02em", "fontWeight": "500" }],
          "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
          "headline-sm": ["18px", { "lineHeight": "24px", "letterSpacing": "-0.01em", "fontWeight": "500" }],
          "body-sm": ["14px", { "lineHeight": "21px", "fontWeight": "400" }]
      },
      "boxShadow": {
          "card": "0 1px 2px rgba(31,30,29,0.04)",
          "card-hover": "0 4px 16px -4px rgba(31,30,29,0.10), 0 1px 2px rgba(31,30,29,0.04)",
          "raised": "0 8px 28px -8px rgba(31,30,29,0.18), 0 2px 6px rgba(31,30,29,0.06)",
          "overlay": "0 24px 60px -16px rgba(31,30,29,0.28), 0 4px 12px rgba(31,30,29,0.08)",
          "focus": "0 0 0 3px rgba(217,119,87,0.22)"
      },
      "keyframes": {
          "fade-in": {
              "from": { "opacity": "0" },
              "to": { "opacity": "1" }
          },
          "rise": {
              "from": { "opacity": "0", "transform": "translateY(8px)" },
              "to": { "opacity": "1", "transform": "translateY(0)" }
          },
          "slide-in-right": {
              "from": { "transform": "translateX(100%)" },
              "to": { "transform": "translateX(0)" }
          },
          "slide-in-left": {
              "from": { "transform": "translateX(-100%)" },
              "to": { "transform": "translateX(0)" }
          },
          "pop": {
              "0%": { "opacity": "0", "transform": "scale(0.96) translateY(6px)" },
              "100%": { "opacity": "1", "transform": "scale(1) translateY(0)" }
          },
          "draw": {
              "from": { "strokeDashoffset": "1" },
              "to": { "strokeDashoffset": "0" }
          },
          "shimmer": {
              "100%": { "transform": "translateX(100%)" }
          }
      },
      "animation": {
          "fade-in": "fade-in 0.25s ease-out both",
          "rise": "rise 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
          "slide-in-right": "slide-in-right 0.28s cubic-bezier(0.22, 1, 0.36, 1) both",
          "slide-in-left": "slide-in-left 0.28s cubic-bezier(0.22, 1, 0.36, 1) both",
          "pop": "pop 0.16s cubic-bezier(0.22, 1, 0.36, 1) both",
          "shimmer": "shimmer 1.6s infinite"
      }
    }
  },
  plugins: []
}
