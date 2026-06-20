import Image from "next/image";
import styles from "./Card.module.css";

export default function Card({ name, blurb, rating,image }) {
  return (
    <article className={styles.card}>
      {image ? (
        <Image src={image} alt={name} fill priority sizes="(max-width: 768 px) 100vw, (max-width: 1200px)50vw, 33vw" />
      ) : (
        <div className={styles.emoji}>{emoji}</div>
      )}
      <h2>{name}</h2>
      <p>{blurb}</p>
      <p className={styles.stars}>{"⭐".repeat(rating)}</p>
    </article>
  );
}