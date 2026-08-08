'use client'
import { useEffect, useState } from 'react';
import SearchResultGrid from './SearchResultGrid/SearchResultGrid';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { useRouter } from 'next/navigation';

export default function SearchProduct() {

    const [itemsInCart,setItemsInCart] = useState(0);
    const router = useRouter();
    const [typedText,setTypedText] = useState<string>("");
    const [results,setResults] = useState([]);
    const [clickedProductDatabaseId,setClickedProductDatabaseId] = useState<number>(0);

      const getProductIdWhenClicked = (databaseId:number)=>{
        setClickedProductDatabaseId(databaseId);
      };

    const getDataFromClickedProduct = async (count:number)=>{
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

    const searchProductByName = async (searchedKey:string)=>{
        if (searchedKey!=="") {
            setTypedText(searchedKey)
const query = `
    query GetProductSuggestions($search: String) {
      products(where: { search: $search }) {
        nodes {
          id
          databaseId
          name
          description
          image {
            sourceUrl
          }
          ... on Product {
            productCategories {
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
        search: searchedKey // Passing the search keyword here
      },
    }),
    next: { revalidate: 3600 } 
  });

  const result = await response.json();

  if (result.data && result.data.products) {
    setResults(result.data.products.nodes);
  } else {
    console.error("Search Error:", result.errors || result);
    return [];
  }
        }
        else{
            setTypedText("");
            setResults([]);
        }
    };

  const setCartItemsCount = async ()=>{
        const query = `
        query GetCart {
  cart {
    contents {
      nodes {
        key
        quantity
        total
        product {
          node {
            id
            databaseId
            name
            description
            image {
              sourceUrl
            }
          }
        }
      }
    }
    total
    subtotal
  }
}
        `;
const session = localStorage.getItem('woo-session');
  const response = await fetch(ApiEndPoint,{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Send the session back to WC
      ...(session ? { 'woocommerce-session': `Session ${session}` } : {}),
    },
    body: JSON.stringify({ query }),
  });

  // Capture the session token if the server sends a new one
  const newSession = response.headers.get('woocommerce-session');
  if (newSession) {
    localStorage.setItem('woo-session', newSession);
  }
    const result = await response.json();
      setItemsInCart(result.data.cart.contents.nodes.length);
  };

  useEffect(()=>{
    setCartItemsCount();
    },[]);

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
    
      <div className="row">
        
        <div className="column" style={{marginLeft:10, padding:10}} >
          <button className='bg-lime-400'
            onClick={()=>{router.push('/pages/DetailedCart')}}>
              <span>{itemsInCart}&nbsp;Item(s) in your Cart</span>
          </button>
        </div>
        
        <div style={{marginLeft:10, padding:10}}>
          <div className="row" style={{width:500}}>
            <input className='searchInput'
              placeholder='Search Product Here...'
              type="text" 
              value={typedText} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>searchProductByName(e.target.value)}/>
          </div>
        </div>

      </div>
      
      <div className='gridContainer'>
    {
            Array.isArray(results) && results.map((product:Product)=>{
              return <SearchResultGrid
                passingID={()=>getProductIdWhenClicked(product.databaseId)}
                passingCount={getDataFromClickedProduct}
                key={product.databaseId}
                productID={product.id}
                databaseId={product.databaseId}
                productName={product.name}
                categoryName={product.productCategories.nodes[0].name}
                imageURL={product.image.sourceUrl}
                price={product.price}
                description={product.description}
              />
            })
          }
        </div>

        </div>
    );
  }