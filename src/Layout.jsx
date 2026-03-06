import { Navbar } from "./navbar";

export const Layout = ({ children }) => {
    const layoutStyle = {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
    };

    const mainstyle = {
        flex: '1',
    };

    return (
        <div style={layoutStyle}>
            <Navbar />

            <main style={mainstyle}>{children}</main>

            <footer style={{
                padding: '1rem',
                background: '#333',
                color: 'white'
            }}>
                footer dos baiano
            </footer>
        </div>
    );
};