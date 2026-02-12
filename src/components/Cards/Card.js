import styles from './Card.module.css';

export default function Cards({ icon, nivel, titulo, descricao }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <span className={styles.nivel}>{nivel}</span>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <button>Ver detalhes</button>
    </div>
  );
}
