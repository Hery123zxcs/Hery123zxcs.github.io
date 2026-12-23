const c=document.querySelector('canvas'),g=c.getContext('2d')
g.scale(2,2)
for(let j=0;j<62;j++){
 g.beginPath()
 for(let x=0;x<=750;x+=5){
 const y=220+1.7*j+Math.sin(x/85+j*.046)*64-130*Math.exp(-((x-430-j*3)**2)/18000)+24*Math.cos(x/44-j*.055)
 g.lineTo(x,y)
 if(x%25===0&&j%4===0){g.fillStyle='#81eaff';g.fillRect(x,y,2,2)}
 }
 g.strokeStyle='hsla('+(186+j*.7)+',95%,65%,.53)';g.lineWidth=.8;g.stroke()
}
