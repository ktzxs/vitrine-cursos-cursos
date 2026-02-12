import styles from '../styles/Home.module.css';
import Header from '@/components/Header/Header';
import Cards from '@/components/Cards/Card';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      
      <div className={styles.page}>
      <Header />

      <main className={styles.grid}>
        <Cards
          icon="👌"
          nivel="Iniciante"
          titulo="HTML Essencial"
          descricao="Aprenda a estrutura de páginas e as principais tags para montar sites."
        />

        <Cards
          icon="🎶"
          nivel="Iniciante"
          titulo="React Essencial"
          descricao="Aprenda a estrutura de páginas com amelhor biblioteca atual."
        />

        <Cards
          icon="📘"
          nivel="Iniciante"
          titulo="Back End"
          descricao="Desenvolva sistemas  ecrie conexoes com banco de dados"
        />

        <Cards
          icon="🚙"
          nivel="Iniciante"
          titulo="CSS "
          descricao="Estilize páginas de forma incrivel"
        />
      </main>

      <Footer />
    </div>
    </>
  );
}
