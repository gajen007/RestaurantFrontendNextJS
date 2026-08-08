import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle, faClock, faDollarSign, faCircleInfo, faKitchenSet, faRunning, faHandHolding, faBan, faFaceFrown } from '@fortawesome/free-solid-svg-icons';

interface OrderGridProps {
  status:string;
  orderID:string;
  itemsCount:string;
  arrivedAt:string;
  customerName:string;
  serveType:string;
  serveTime:string;
  totalValue:string;
}

export default function OrderGrid({status, orderID, itemsCount, arrivedAt, customerName, serveType, serveTime, totalValue}:OrderGridProps) {
  const router = useRouter();

  const toSingleOrder = (oID:string)=>{
    router.push(`/pages/MerchantHome/SingleOrder?orderID=${oID}`);
  };

  const showIconForStatus = (orderStatus:string) =>{
            switch (orderStatus) {
                case "New":
                    return <FontAwesomeIcon size='lg' icon={faCircleInfo} />;
                break;
    
                case "Accepted":
                    return <FontAwesomeIcon size='lg' icon={faKitchenSet} />;
                break;
    
                case "Ready":
                    return <FontAwesomeIcon size='lg' icon={faHandHolding} />;
                break;
    
                case "Picked":
                    return <FontAwesomeIcon size='lg' icon={faRunning} />;
                break;
    
                case "Denied":
                    return <FontAwesomeIcon size='lg' icon={faBan} />;
                break;
    
                case "Cancelled":
                    return <FontAwesomeIcon size='lg' icon={faFaceFrown} />;
                break;
            } 
  };

    return (<div className="row m-3 rounded-xl p-2"
        style={{
          backgroundColor:status==="New"?'blue':(status==="Accepted"?'yellow':(status==="Ready"?'orange':(status==="Picked"?'green':(status==="Denied"?'red':'gray')))),
          color:status==="New"?'yellow':(status==="Accepted"?'blue':(status==="Ready"?'black':(status==="Picked"?'white':(status==="Denied"?'white':'black')))),
        }} 
        onClick={()=>toSingleOrder(orderID)} >
        <div className='rounded-tl-xl rounded-bl-xl column'style={{flexGrow:'2'}}>
          <div className='row mb-2'>{showIconForStatus(status)}&nbsp;{status}</div>
          <div className='row mb-2'>{itemsCount}&nbsp;Item(s)</div>
          <div className='row mb-2'>Arrived @ {arrivedAt}</div>
        </div>
        <div className='rounded-tr-xl rounded-br-xl column' style={{flexGrow:'10'}}>
          <div className='row mb-2'><FontAwesomeIcon size='lg' icon={faUserCircle} />&nbsp;{customerName}</div>
          <div className='row mb-2'>{serveType}&nbsp;<FontAwesomeIcon size='lg' icon={faClock} />&nbsp;{serveTime}</div>
          <div className='row mb-2'><FontAwesomeIcon size='lg' icon={faDollarSign} />&nbsp;{totalValue}</div>
        </div>
      </div>);
  }