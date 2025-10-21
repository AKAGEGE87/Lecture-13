import React from "react";
import ProductCard from "../productCard/ProductCard";
import "./productList.css";
const ProductList = () => {
  const products = [
    {
      name: "Samsung Galaxy S23",
      price: "$899",
      image: "https://m.media-amazon.com/images/I/715xVVShxZL._AC_UY218_.jpg",
      description:
        "მძლავრი კამერითა და სწრაფი Snapdragon ჩიპით აღჭურვილი სმარტფონი."
    },
    {
      name: "Adidas Ultraboost",
      price: "$180",
      image: "https://m.media-amazon.com/images/I/4146U9wlRZL._AC_SY500_.jpg",
      description: "მაღალი კომფორტის და ენერგოეფექტური სპორტული ფეხსაცმელი."
    },
    {
      name: "iPad Pro 12.9",
      price: "$1099",
      image: "https://m.media-amazon.com/images/I/61ISfGwab2L._AC_UY218_.jpg",
      description: "დიდი ეკრანი, M2 ჩიპი და დახვეწილი დიზაინი."
    },
    {
      name: "Logitech MX Master 3",
      price: "$99",
      image: "https://m.media-amazon.com/images/I/51m4354BqaL._AC_UY218_.jpg",
      description: "პროფესიონალური უკაბელო მაუსი, ორმაგი დონის კონტროლით."
    },
    {
      name: "PlayStation 5",
      price: "$499",
      image: "https://m.media-amazon.com/images/I/71+Cinb8arL._AC_UY218_.jpg",
      description: "ახალი თაობის კონსოლი, სწრაფი SSD და რეალისტური გრაფიკა."
    },
    {
      name: "Sony WH-1000XM5",
      price: "$399",
      image: "https://m.media-amazon.com/images/I/41S6MwolDqL._AC_UY218_.jpg",
      description:
        "მაღალი ხარისხის უკაბელო ყურსასმენები ხმაურის ჩახშობის საუკეთესო სისტემით."
    },
    {
      name: "Google Pixel 8a",
      price: "₾1,999",
      image: "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-8a-1.jpg",
      description: "სწრაფი, თანამედროვე და მაღალი ხარისხის სმარტფონი."
    },
    {
      name: "Nike Air Max",
      price: "₾489",
      image: "https://m.media-amazon.com/images/I/71w6YPcDaTL._AC_SY500_.jpg",
      description: "მარტივი, კომფორტული და მოდური სპორტული ფეხსაცმელი."
    },
    {
      name: "Dell XPS 13",
      price: "$1199",
      image: "https://m.media-amazon.com/images/I/711kcQgMuCL._AC_UY218_.jpg",
      description: "მსუბუქი და ძლიერი ლეპტოპი, იდეალური სამუშაოდ და გართობად."
    }
  ];
  return (
    <div className="productList">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          name={product.name}
          price={product.price}
          image={product.image}
          description={product.description}
        />
      ))}
    </div>
  );
};

export default ProductList;
