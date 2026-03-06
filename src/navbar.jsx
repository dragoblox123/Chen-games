export const Navbar = () => {
    const navStyle = {
        background: '#111',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'white',
    };

    const menuStyle = {
        display: 'flex',
        gap: '1rem 2rem',
        listStyle: 'none',
        fontSize: '1.1rem',
        cursor: 'pointer',
    };

    return (
        <nav style={navStyle}>
            <div style={{ fontWeight: 'bold', fontSize: '1.4rem' }}>
                <img src = "src/assets/Copilot_20260206_172520.png" height="50"></img>
            </div>

            <ul style={menuStyle}>
            <div style={{fontWeight:'bold', fontsize: '1.1rem', display: 'flex', gap: '1rem 2rem'}}>
                <img src="src/assets/Copilot_20260306_162009.png" height="50"></img>
                <img src="src/assets/Copilot_20260206_171306.png" height="50"></img>
            </div>
            </ul>

            <button style={{
                background: '#00eaff',
                border: 'none',
                padding: '0.6rem 1.2rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
            }}>
                Entrar
            </button>
        </nav>
    );
};