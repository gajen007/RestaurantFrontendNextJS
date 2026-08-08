'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import CategoryGridCustomer from './CategoryGridCustomer/CategoryGridCustomer';
import SearchResultGrid from "@/app/components/search/SearchResultGrid/SearchResultGrid";

export default function ProductsByCategries() {
  const [categories,setCategories] = useState([]);
  const [productsOfClickedCategory,setProductsOfClickedCategory] = useState([]);
  const [clickedCategoryName,setClickedCategoryName] = useState<string>("");
  const [clickedProductDatabaseId,setClickedProductDatabaseId] = useState<number>(0);
  
      const getProductIdWhenClicked = (databaseId:number)=>{
        setClickedProductDatabaseId(databaseId);
      };
  
        
const getDataFromClickedProduct = async (count:number) => {
  const ADD_TO_CART = `
  mutation AddToCart($input: AddToCartInput!) {
    addToCart(input: $input) {
      cartItem {
        key
        product {
          node {
            name
          }
        }
        quantity
      }
    }
  }
`;
  try {
    const variables = {
        input: {
          productId: clickedProductDatabaseId,
          quantity: count,
        }
      };

      const response = await fetch(ApiEndPoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Crucial: Pass the session if you already have one
          ...(localStorage.getItem('woo-session') 
              ? { 'woocommerce-session': `Session ${localStorage.getItem('woo-session')}` } 
              : {})
        },
        body: JSON.stringify({
          query: ADD_TO_CART,
          variables: variables,
        }),
      });

      // 2. Capture the session token from the first item 
      // so the second item goes into the SAME cart.
      const session = response.headers.get('woocommerce-session');
      if (session) {
        localStorage.setItem('woo-session', session);
      }

    // 3. Now that the cart is full on the server, call your checkout function
  } catch (error) {
    console.error("Cart Sync Failed:", error);
  }
};


  const getAllCategories = async ()=>{

const query = `
    query GetCategories {
      productCategories {
        nodes {
          id
          databaseId
          name
          description
          image{
            sourceUrl
          }
        }
      }
    }
  `;

  const response = await fetch(ApiEndPoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // If you are using JWT auth, you would add the token here:
      // 'Authorization': `Bearer ${yourToken}` 
    },
    body: JSON.stringify({
      query: query
    }),
    // Next.js specific: revalidate every hour
    next: { revalidate: 3600 } 
  });

  const result = await response.json();
    setCategories(result.data.productCategories.nodes);
  };

const getProductsOfCategoryIdWhenCategoryClicked = async (categoryName: string) => {
  setClickedCategoryName(categoryName);

  const query = `
    query GetProducts($category: String) {
      products(where: { category: $category }) {
        nodes {
          id
          databaseId
          name
          description
          image {
            sourceUrl
          }
          ... on Product {
            productCategories{
              nodes {
              id
          		name
        			}
            }
      		}
          ... on VariableProduct {
            price
          }
          ... on SimpleProduct {
            price
          }
        }
      }
    }
  `;

  const response = await fetch(ApiEndPoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: query,
      variables: {
        category: categoryName
      },
    }),
    next: { revalidate: 3600 } 
  });

  const result = await response.json();

  if (result.data && result.data.products) {
    setProductsOfClickedCategory(result.data.products.nodes);
  }
  else{
    console.log(result);
  }
};

  const cancelProductsSelection = ()=>{
    setClickedCategoryName("");
    setProductsOfClickedCategory([]);
  };

useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllCategories();
    },[]);

interface Category {
  id:string;
  name:string;
  image:{
    sourceUrl:string;
  };
  description:string;
}

interface Product {
  id:string;
  databaseId:number;
  name:string;
  price:string;
  image:{
    sourceUrl:string;
  };
  productCategories: {
    nodes: [
      {
        name: string;
      }
    ]
  };
  description:string;
}

  return (
    <div className="column">
    <div className='row'>
      {
        Array.isArray(categories) && categories.map((category:Category)=>{
          return <CategoryGridCustomer
            key={category.id}
            passingCategoryID={()=>getProductsOfCategoryIdWhenCategoryClicked(category.name)}
            categoryID={category.id}
            categoryName={category.name}
            imageURL={category.image?.sourceUrl}
            description={category.description}
          />
        })
      }
    </div>
    {
      clickedCategoryName!==""?
      <div className="column" style={{margin:'1%',borderWidth:'1px',borderColor:'black',borderRadius:5}}>
          <div className="rowReverse">
            <button
            style={{margin:'1%'}}
            onClick={()=>cancelProductsSelection()}
            className="mt-4 bg-black text-yellow-600 hover:bg-yellow-600 hover:text-black font-bold py-1 px-2 rounded"
            type="button"
          >Exit {clickedCategoryName}</button>
          </div>
        <div className="row">
        {
            Array.isArray(productsOfClickedCategory) && productsOfClickedCategory.map((product:Product)=>{
              return <SearchResultGrid
                passingID={()=>getProductIdWhenClicked(product.databaseId)}
                passingCount={getDataFromClickedProduct}
                key={product.databaseId}
                productID={product.id}
                databaseId={product.databaseId}
                productName={product.name}
                categoryName={product.productCategories.nodes[0].name}
                imageURL={product.image?.sourceUrl}
                price={product.price}
                description={product.description}
              />
            })
        }
        </div>

      </div>
      :null
    }
    </div>
  );
}