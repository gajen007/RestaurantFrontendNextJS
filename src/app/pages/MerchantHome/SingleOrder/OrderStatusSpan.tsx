interface OrderStatusSpanProps {
    orderStatus:string;
    text:string;
}
export default function OrderStatusSpan({orderStatus, text}:OrderStatusSpanProps) {
    
    const thisStyle = {
        padding: '1%',
        backgroundColor:orderStatus==="Picked"?'green':(orderStatus==="Denied"?'red':'gray'),
        color: orderStatus==="Picked"?'white':(orderStatus==="Denied"?'white':'black'),
        fontSize: 'small'
    };

    return (<span style={thisStyle}>{text}</span>);
  }