import { resolve } from 'node:path';

import { viteConfigAliases } from '@dead-harbour/scss-rigging/config';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type UserConfig } from 'vite';

const config = ({ mode }: UserConfig) => {
    process.env =
        (mode && {
            ...process.env,
            ...loadEnv(mode, process.cwd())
        }) ||
        process.env;

    const { DEV } = process.env;
    const USE_DEV = Boolean(DEV);

    return defineConfig({
        build: {
            copyPublicDir: false,
            emptyOutDir: false,
            lib: {
                entry: ['dialogs', 'menus', 'overlays', 'toasts'].map((exp) => resolve(`./lib/${exp}.ts`)).concat([resolve('./lib/managed.tsx')]),
                formats: ['es'],
                name: 'react-elements'
            },
            minify: !USE_DEV,
            rolldownOptions: {
                external: (id) => id.startsWith('@dead-harbour/') || ['react', 'react/jsx-runtime', 'react-dom', 'uuid'].includes(id),
                output: {
                    globals: {
                        react: 'React'
                    },
                    minify: {
                        compress: {
                            dropConsole: USE_DEV,
                            dropDebugger: USE_DEV
                        }
                    }
                }
            }
        },
        css: {
            lightningcss: {
                errorRecovery: true
            }
        },
        plugins: [react()],
        resolve: {
            alias: {
                ...viteConfigAliases()
            },
            tsconfigPaths: true
        }
    });
};

export default config;
