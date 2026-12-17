globalThis.fetch=async url=>{
  if(String(url).includes('/oauth2/token'))return new Response(JSON.stringify({access_token:'fixture'}));
  const used=String(url).includes('USED')||decodeURIComponent(String(url)).includes('USED');
  const product=(itemId,title,price,shipping,condition,currency='USD')=>({itemId,title,itemWebUrl:'https://www.ebay.com/itm/'+itemId,price:{currency,value:String(price)},shippingOptions:[{shippingCost:{currency:'USD',value:String(shipping)}}],condition,conditionId:used?'3000':'1000',seller:{feedbackPercentage:'99.8'}});
  return new Response(JSON.stringify({total:4,itemSummaries:[
    product('12345678901','Apple iPhone 13 Unlocked 128GB',used?250:550,25,used?'Used':'New'),
    product('12345678902','Apple iPhone 13 Pro Max Unlocked',used?250:550,25,used?'Used':'New'),
    product('12345678903','Apple iPhone 13 for parts',used?200:500,25,used?'Used':'New'),
    product('12345678904','Apple iPhone 13 unlocked',used?250:550,25,used?'Used':'New','EUR')
  ]}));
};
