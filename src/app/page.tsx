'use client'
import SearchProduct from "./components/search/SearchProduct";
import ProductsByCategries from "./components/byCategries/ProductsByCategries";

export default function Home() {

  return (
    <div className="rows">
      <SearchProduct/>
      <ProductsByCategries/>
    </div>
  );
}