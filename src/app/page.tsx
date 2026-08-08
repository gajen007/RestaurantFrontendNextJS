'use client'
import SearchProduct from "./components/search/SearchProduct";
import ProductsByCategories from "./components/byCategories/ProductsByCategories";

export default function Home() {

  return (
    <div className="rows">
      <SearchProduct/>
      <ProductsByCategories/>
    </div>
  );
}