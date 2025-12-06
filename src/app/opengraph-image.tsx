import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Girma Worku | Full-Stack AI Solutions Architect';
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#0F172A',
                    backgroundImage: 'radial-gradient(circle at 25px 25px, #2DD4BF 2%, transparent 0%), radial-gradient(circle at 75px 75px, #2DD4BF 2%, transparent 0%)',
                    backgroundSize: '100px 100px',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#0F172A',
                        padding: '40px 80px',
                        border: '2px solid #2DD4BF',
                        borderRadius: '20px',
                        boxShadow: '0 0 50px rgba(45, 212, 191, 0.2)',
                    }}
                >
                    <div
                        style={{
                            fontSize: 60,
                            fontWeight: 800,
                            color: 'white',
                            marginBottom: 20,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Girma<span style={{ color: '#2DD4BF' }}>.Worku</span>
                    </div>
                    <div
                        style={{
                            fontSize: 30,
                            fontWeight: 600,
                            color: '#94A3B8',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                        }}
                    >
                        Full-Stack AI Solutions Architect
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
