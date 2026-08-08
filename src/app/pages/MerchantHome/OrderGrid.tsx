import { useRouter } from 'next/navigation';

export default function OrderGrid(props:any) {
  const router = useRouter();

  const toSingleOrder = (oID:string)=>{
    router.push(`/pages/MerchantHome/SingleOrder?orderID=${oID}`);
  };

  const thisStyle = {
    borderColor:props.status==="New"?'red':(props.status==="Accepted"?'blue':(props.status==="Ready"?'green':(props.status==="Picked"?'orange':(props.status==="Denied"?'black':'grey')))),
    borderWidth:'2.5px',
    borderStyle:'solid',
  };

    return (<div style={thisStyle} onClick={()=>toSingleOrder(props.orderID)} >
        <div className='column'>
        <div className='row'><label>Arrived at</label>{props.arrivedAt}</div>
        <div className='row'><label>For&nbsp;</label><strong>{props.customerName}</strong></div>
        <div className='row'><label>itemsCount</label>{props.itemsCount}</div>
        <div className='row'><label>serveTime</label>{props.serveTime}</div>
        <div className='row'><label>{props.serveType}</label></div>
        <div className='row'><label>$&nbsp;{props.totalValue}</label></div>
        </div>
      </div>);
  }