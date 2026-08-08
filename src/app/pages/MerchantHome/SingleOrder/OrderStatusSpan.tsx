export default function OrderStatusSpan(props:any) {
    
    const thisStyle = {
        padding: '1%',
        backgroundColor:props.orderStatus==="Picked"?'green':(props.orderStatus==="Denied"?'red':'grey'),
        color: props.orderStatus==="Picked"?'white':(props.orderStatus==="Denied"?'white':'black'),
        fontSize: 'small'
    };

    return (<span style={thisStyle}>{props.text}</span>);
  }