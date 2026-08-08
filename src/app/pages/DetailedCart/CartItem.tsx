import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

interface CartItemProps{
    passingCartItemID: ()=>void;
    itemID:number;
    itemImage:string;
    itemName:string;
    itemValue:number;
    itemCount:number;
}

export default function CartItem({itemImage,itemName,itemValue,itemCount,passingCartItemID}:CartItemProps) {
    const removeItemFromCart = ()=>{
        passingCartItemID()
    }
    return (
    <div className='row ml-4 mr-4 mt-4'>
        <div className='column' style={{marginLeft:'1%'}}>
            <Image
loader={srcLoader}
                src={`${ImageBaseURL}${itemImage}`}
                alt='added Product'
                width={50}
                height={50}
                style={{borderRadius:'5px',borderColor:'black',borderWidth:'1px'}}
            />
        </div>
        <div className='column mt-3' style={{marginLeft:'1%'}}>
            {itemName}
        </div>
        <div className='column mt-3' style={{marginLeft:'1%'}}>
            {itemValue}
        </div>
        <div className='column mt-3' style={{marginLeft:'1%'}}>X</div>
        <div className='column mt-3' style={{marginLeft:'1%'}}>
            {itemCount}
        </div>
        <div className='column mt-3' style={{marginLeft:'1%'}}>
            =&nbsp;{(itemValue*itemCount).toString()}
        </div>
        <div className='column' style={{marginLeft:'1%'}}>
            <button onClick={()=>removeItemFromCart()} className='mt-3 bg-red-500 hover:bg-red-700 text-white font-bold py-0 px-2 rounded'><FontAwesomeIcon icon={faTrash} /></button>
        </div>
    </div>
    );
  }