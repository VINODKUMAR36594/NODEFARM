const fs= require('fs');
const http=require('http')
const url=require('url')
// const p=fs.readFileSync('./starter/txt/input.txt','utf-8');
// console.log(p)
// const tr=`this is what we know ant the avocado: ${p}`
// console.log(tr)
// fs.writeFileSync('./starter/txt/output.txt',tr)f
//Async code.....
// fs.readFile('./starter/txt/start.txt','utf-8',(err,data)=>{
//     console.log(data);
// })//background without blocking
// console.log("Vinod")
// ??SERVER 
const replaceTemplate=(temp,product)=>{
    let output=temp.replace('/{%PRODUCTNAME%}/',product.productName);
    output=output.replace(/{%IMAGE%}/g,product.image);
     output=output.replace(/{%PRICE%}/g,product.price);

      output=output.replace(/{%FROM%}/g,product.from);

      
       output=output.replace(/{%PRODUCTNUTRIENTS%}/g,product.nutrients);

        output=output.replace(/{%QUANTITY%}/g,product.quantity);
output=output.replace(/{%DESCRIPTION%}/g,product.description);
output=output.replace(/{%ID%}/g,product.id);
output = output.replace(
  /{%ORGANIC_LABEL%}/g,
  product.organic ? "ORGANIC" : "NOT ORGANIC"
);

return output;
}
const tempover=fs.readFileSync('./starter/templates/overview.html','utf-8')
const card=fs.readFileSync('./starter/templates/tem.html','utf-8')
const pn=fs.readFileSync('./starter/templates/product.html','utf-8')

const data=fs.readFileSync('./starter/dev-data/data.json','utf-8')
const dataobj=JSON.parse(data)
const ser=http.createServer((req,res)=>{
    // console.log(req.url)
   const  {query,pathname}= url.parse(req.url,true)
    // const path=req.url;
    if(pathname=='/overview'){
   res.writeHead(404,{
           
            'content-type':'text/html',

        })
        const cards=dataobj.map(el=>replaceTemplate(card,el)).join('');
        const output=tempover.replace('{%PRODUCT_CARDS%}',cards);
        res.end(output)
    }
    //Product page
    else if(pathname=='/product'){
        const product=dataobj[query.id]

 res.writeHead(404,{
            'content-type':'text/html',

        })
        const output=replaceTemplate(pn,product)
        res.end(output)
    }
    else if(pathname=='/api')
    {
       res.end(dataobj)
    }
    else{
        res.writeHead(404,{
            'content-type':'text/html',

        })
     res.end("Heloo from the server!!")
    }
})
ser.listen(8000,'127.0.0.1',()=>{
    console.log("Listening to request on Port");
})