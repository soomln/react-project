import "./App.css";
import { useState } from "react";
import Myheader from "./components/Myheader";
import Nav from "./components/Nav";
import MyArticle from "./components/MyArticle";
import ProductCard from "./components/ProductCard"; // 과제용 컴포넌트 추가

function App() {
  // 1. 기존 프로젝트 상태값
  const [id, setId] = useState(1);
  const [mode, setMode] = useState("welcome");
  const [subject] = useState({
    title: "프론트엔드 개발자",
    desc: "기본언어부터 학습합니다.",
  });
  const [content] = useState([
    { id: 1, title: "UI/UX 개발", desc: "사용자 경험 구현" },
    { id: 2, title: "재사용 UI", desc: "컴포넌트 기반 개발" },
    { id: 3, title: "애니메이션", desc: "동적인 화면 구현" },
  ]);

  // 2. 과제용 상품 데이터
  const products = [
    { id: 1, name: "무선 키보드", price: 39000, brand: "EZTECH" },
    { id: 2, name: "무선 마우스", price: 29000, brand: "EZTECH" },
    { id: 3, name: "모니터", price: 199000, brand: "EZTECH" },
  ];

  let _title =
    mode === "welcome" ? "welcome" : content.find((c) => c.id === id)?.title;
  let _desc =
    mode === "welcome"
      ? "Welcome to react"
      : content.find((c) => c.id === id)?.desc;

  return (
    <>
      <Myheader
        title={subject.title}
        desc={subject.desc}
        onChangeMode={() => setMode("welcome")}
      />
      <Nav
        data={content}
        onChangeMode={(_id) => {
          setMode("read");
          setId(_id);
        }}
      />
      <MyArticle title={_title} desc={_desc} />

      {/* 과제 영역 */}
      <hr style={{ margin: "50px 0" }} />
      <h2>상품 목록</h2>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          brand={product.brand}
        />
      ))}
    </>
  );
}

export default App;
