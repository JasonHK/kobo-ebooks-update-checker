import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import monkey, { npmCdn } from "vite-plugin-monkey";

export default defineConfig(
    {
        plugins: [
            preact(),
            monkey(
                {
                    entry: "src/index.tsx",
                    userscript: {
                        "name": {
                            "": "Kobo e-Books Update Checker",
                            "zh-TW": "Kobo 電子書更新檢查器",
                        },
                        "description": {
                            "": "Checks whether updates are available for your Kobo e-books.",
                            "zh-TW": "檢查你擁有的 Kobo 電子書是否有可用更新。",
                        },
                        "icon": "https://icons.duckduckgo.com/ip3/www.kobo.com.ico",
                        "namespace": "https://jasonhk.dev/",
                        "match": [
                            "https://www.kobo.com/*/*/library/books",
                            "https://www.kobo.com/*/*/library/books?*",
                            "https://www.kobo.com/*/*/library/Books",
                            "https://www.kobo.com/*/*/library/Books?*",
                            "https://www.kobo.com/*/*/library/archive",
                            "https://www.kobo.com/*/*/library/archive?*",
                        ],
                        "run-at": "document-end",
                        "updateURL": "https://github.com/JasonHK/kobo-ebooks-update-checker/releases/latest/download/kobo-ebooks-update-checker.meta.js",
                        "downloadURL": "https://github.com/JasonHK/kobo-ebooks-update-checker/releases/latest/download/kobo-ebooks-update-checker.user.js",
                    },
                    metaFile: true,
                    externalGlobals: {
                        "clsx": npmCdn.unpkg({ name: "clsx", path: "dist/clsx.min.js" }),
                        "preact": npmCdn.unpkg({ name: "preact", path: "dist/preact.min.umd.js" }),
                        "preact/hooks": npmCdn.unpkg({ name: "preactHooks", path: "hooks/dist/hooks.umd.js" }),
                        "preact-render-to-string": npmCdn.unpkg({ name: "preactRenderToString", path: "dist/index.umd.js" }),
                        "typesafe-i18n": npmCdn.unpkg({ name: "typesafeI18n", path: "dist/i18n.all.min.js" }),
                    },
                }),
        ],
    });
