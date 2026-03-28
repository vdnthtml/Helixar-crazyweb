export function ExposedGrid() {
    return (
        <div 
            style={{
                position: 'fixed',
                inset: 0,
                pointerEvents: 'none',
                zIndex: 0,
                display: 'flex',
                justifyContent: 'center'
            }}
        >
            <div 
                style={{
                    width: '100%',
                    maxWidth: '1400px',
                    height: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    borderLeft: '1px solid rgba(26,25,22,0.08)',
                    borderRight: '1px solid rgba(26,25,22,0.08)',
                }}
            >
                {Array.from({ length: 11 }).map((_, i) => (
                    <div 
                        key={i} 
                        style={{
                            borderRight: '1px solid rgba(26,25,22,0.08)',
                            height: '100%'
                        }}
                    />
                ))}
            </div>

            {/* Horizontal scanline sub-grid for extra mechanical feel */}
            <div 
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(26,25,22,0.03) 39px, rgba(26,25,22,0.03) 40px)',
                    zIndex: -1
                }}
            />
        </div>
    )
}
