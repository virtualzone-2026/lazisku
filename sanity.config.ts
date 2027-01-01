// sanity.config.ts
import { defineConfig, buildLegacyTheme } from 'sanity';
import { structureTool } from 'sanity/structure';
import React from 'react';
import { schemaTypes } from './sanity/schemaTypes';
import { projectId, dataset } from './lib/sanity-config';

const emeraldTheme = buildLegacyTheme({
  '--black': '#1f2937',
  '--white': '#ffffff',
  '--brand-primary': '#10b981', 
  '--component-bg': '#ffffff',
  '--component-text-color': '#1f2937',
  '--focus-color': '#fbbf24',
});

// 🚀 MENGGUNAKAN ID WORKSPACE YANG SESUAI DENGAN PERMINTAAN LENGKAP ANDA
export default defineConfig([
  {
    name: 'lazis-khoiro-ummah', // ➔ Ini menggantikan ID url/teks kecil bawaan 'lazisku'
    title: 'Lazis Khoiro Ummah', // ➔ Ini nama utama di dropdown menu
    projectId,
    dataset,
    basePath: '/studio',

    plugins: [structureTool()],

    schema: {
      types: schemaTypes,
    },

    theme: emeraldTheme,

    studio: {
      components: {
        navbar: (props) => {
          return React.createElement(
            'div',
            { style: { display: 'flex', flexDirection: 'column' } },
            React.createElement(
              'div',
              {
                style: {
                  background: '#e6f7f0', 
                  padding: '16px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  borderBottom: '1px solid #c2ebd9',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
                }
              },
              React.createElement('img', {
                src: '/images/lazisku.png',
                alt: 'Logo lazisku',
                style: {
                  height: '52px', 
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block'
                }
              })
            ),
            props.renderDefault(props)
          );
        },
      },
    },
  }
]);