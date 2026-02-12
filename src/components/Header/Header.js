import styeles from './Header.module.css';

export default function Header() {
    return (
        <header className={styeles.header}>
            <h1>Vitrine de Cursos</h1>
            <p>Escolha um tema e comece hoje.</p>
        </header>
    );
} 