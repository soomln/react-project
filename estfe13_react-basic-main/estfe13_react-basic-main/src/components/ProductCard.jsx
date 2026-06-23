import styles from "./ProductCard.module.css";

// 매개변수 부분에서 구조 분해 할당 사용
const ProductCard = ({ name, price, brand }) => {
  return (
    <article className={styles.card}>
      <h3>{name}</h3>
      <p>브랜드: {brand}</p>
      <p>가격: {price.toLocaleString()}원</p>
    </article>
  );
};

export default ProductCard;
