import { ImageResponse } from 'next/og';
import { forest, forest_deep } from './colours';

export const ogSize = { width: 1200, height: 630 };

/** Share card used by the opengraph-image files. Rendered once at build time. */
export function ogImage(title: string, subtitle: string) {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 80,
                    background: `linear-gradient(to bottom, ${forest_deep}, ${forest})`,
                    color: '#DCE7E0',
                }}
            >
                <div style={{ display: 'flex', fontSize: 28, letterSpacing: 10 }}>GRANT DONG</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', fontSize: 92, lineHeight: 1.1 }}>{title}</div>
                    <div style={{ display: 'flex', fontSize: 36, lineHeight: 1.4, marginTop: 28, color: '#8FA79A' }}>{subtitle}</div>
                </div>
                <div style={{ display: 'flex', width: 160, height: 6, background: '#39c934' }} />
            </div>
        ),
        ogSize
    );
}
