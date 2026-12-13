const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,AlignmentType,BorderStyle,ShadingType,VerticalAlign,HeightRule,TableLayoutType}=require('docx');
// Same five colours as SCALE in biology/tools/enzyme-bench.html
const SCALE=[["F4F0DC","no change"],["ECD88E","light yellow"],["D9A04C","amber"],["AD5A2C","red-brown"],["6B2716","deep red-brown"]];
const INK="1D1A15",SOFT="5A544A",F="Arial";
const W=10660; // content width in DXA (page 12240 - 2 x 790 margins)
const thin={style:BorderStyle.SINGLE,size:6,color:INK},thick={style:BorderStyle.SINGLE,size:14,color:INK},none={style:BorderStyle.NONE,size:0,color:"FFFFFF"};
const run=(t,o={})=>new TextRun(Object.assign({text:t,font:F,size:18,color:INK},o));
const para=(children,o={})=>new Paragraph(Object.assign({children:Array.isArray(children)?children:[children],spacing:{before:0,after:0}},o));
function cell(children,w,o={}){return new TableCell(Object.assign({children:Array.isArray(children)?children:[children],width:{size:w,type:WidthType.DXA},verticalAlign:VerticalAlign.CENTER,margins:{top:20,bottom:20,left:40,right:40},borders:{top:thin,bottom:thin,left:thin,right:thin}},o));}
const C=AlignmentType.CENTER;
function half(){
 const out=[];
 out.push(para([run("Lab 6 · Color and foam scale",{bold:true,size:28}),run("     Enzymes: catalase and catechol oxidase",{size:18,color:SOFT}),run("          Group ______   Period ____",{size:18})],{spacing:{before:0,after:50}}));
 out.push(para(run("Hold each well or tube beside the strip, pick the nearest swatch, and write its number. Every reading is a number from 0 to 4.",{size:19}),{spacing:{before:0,after:70}}));
 // the one-line colour strip
 const sw=W/5;
 out.push(new Table({width:{size:W,type:WidthType.DXA},columnWidths:Array(5).fill(sw),layout:TableLayoutType.FIXED,rows:[new TableRow({height:{value:900,rule:HeightRule.EXACT},children:SCALE.map((s,k)=>cell([para(run(String(k),{bold:true,size:40,color:k>=3?"FFFFFF":INK}),{alignment:C}),para(run(s[1],{bold:true,size:17,color:k>=3?"FFFFFF":INK}),{alignment:C})],sw,{shading:{type:ShadingType.CLEAR,color:"auto",fill:s[0]},borders:{top:thick,bottom:thick,left:k?thin:thick,right:k===4?thick:thin}}))})]}));
 out.push(para([run("Foam (Experiment 1): ",{bold:true,size:19}),run("divide the space above the peroxide mark into four equal parts. 0 = no foam. 4 = foam fills all four parts.",{size:19})],{spacing:{before:80,after:80}}));
 // the three browning grids, in the order the clock starts them
 const wt=600,w3=700,w2=1115,w4=700, cols=[wt,w3,w3,w3,w3,w2,w2,w2,w2,w4,w4,w4,w4];
 const gb=(i)=>({top:thin,bottom:thin,left:(i===1||i===5||i===9)?thick:thin,right:(i===4||i===8||i===12)?thick:thin});
 const h1=new TableRow({height:{value:300,rule:HeightRule.EXACT},children:[
  cell(para(run("")),wt,{borders:{top:none,left:none,bottom:thin,right:thick}}),
  cell(para([run("1st · ",{size:15,color:SOFT}),run("Experiment 3 · temperature",{bold:true,size:16})],{alignment:C}),w3*4,{columnSpan:4,borders:{top:thick,bottom:thin,left:thick,right:thick},shading:{type:ShadingType.CLEAR,color:"auto",fill:"EDEAE2"}}),
  cell(para([run("2nd · ",{size:16,color:SOFT}),run("Experiment 2 · substrate",{bold:true,size:17})],{alignment:C}),w2*4,{columnSpan:4,borders:{top:thick,bottom:thin,left:thick,right:thick},shading:{type:ShadingType.CLEAR,color:"auto",fill:"EDEAE2"}}),
  cell(para([run("3rd · ",{size:16,color:SOFT}),run("Experiment 4 · pH",{bold:true,size:17})],{alignment:C}),w4*4,{columnSpan:4,borders:{top:thick,bottom:thin,left:thick,right:thick},shading:{type:ShadingType.CLEAR,color:"auto",fill:"EDEAE2"}})]});
 const labs=[["Tube 1","ice"],["Tube 2","room"],["Tube 3","40 °C"],["Tube 4","80 °C"],["A1","water"],["A2","catechol"],["A3","catechol + extract"],["A4","hydroquinone + extract"],["B1","water"],["B2","HCl"],["B3","KOH"],["B4","KOH, no extract"]];
 const h2=new TableRow({height:{value:650,rule:HeightRule.EXACT},children:[cell(para(run("min",{bold:true,size:16}),{alignment:C}),wt,{borders:{top:thin,bottom:thin,left:thin,right:thick}})].concat(labs.map((l,i)=>cell([para(run(l[0],{bold:true,size:17}),{alignment:C}),para(run(l[1],{size:14}),{alignment:C})],cols[i+1],{borders:gb(i+1),margins:{top:10,bottom:10,left:20,right:20}})))});
 const st=new TableRow({height:{value:330,rule:HeightRule.EXACT},children:[
  cell(para(run("clock",{bold:true,size:16}),{alignment:C}),wt,{borders:{top:thin,bottom:thin,left:thin,right:thick}}),
  cell(para(run("catechol in at ____ : ____",{size:16})),w3*4,{columnSpan:4,borders:{top:thin,bottom:thin,left:thick,right:thick}}),
  cell(para(run("extract in at ____ : ____",{size:16})),w2*4,{columnSpan:4,borders:{top:thin,bottom:thin,left:thick,right:thick}}),
  cell(para(run("catechol in at ____ : ____",{size:16})),w4*4,{columnSpan:4,borders:{top:thin,bottom:thin,left:thick,right:thick}})]});
 const grey={type:ShadingType.CLEAR,color:"auto",fill:"EDEAE2"};
 const tr=new TableRow({height:{value:330,rule:HeightRule.EXACT},children:[cell(para(run("real °C",{bold:true,size:14}),{alignment:C}),wt,{borders:{top:thin,bottom:thin,left:thin,right:thick},margins:{top:10,bottom:10,left:10,right:10}})].concat([1,2,3,4].map(i=>cell(para(run("")),w3,{borders:gb(i)}))).concat([
  cell(para(run("score all four wells, controls included",{size:14,color:SOFT}),{alignment:C}),w2*4,{columnSpan:4,shading:grey,borders:{top:thin,bottom:thin,left:thick,right:thick}}),
  cell(para(run("check pH with paper",{size:14,color:SOFT}),{alignment:C}),w4*3,{columnSpan:3,shading:grey,borders:{top:thin,bottom:thin,left:thick,right:thin}}),
  cell(para(run("optional",{bold:true,size:14,color:SOFT}),{alignment:C}),w4,{shading:grey,borders:{top:thin,bottom:thin,left:thin,right:thick},margins:{top:10,bottom:10,left:10,right:10}})])});
 const rows=[0,5,10,15].map((t,r)=>new TableRow({height:{value:370,rule:HeightRule.EXACT},children:[cell(para(run(String(t),{bold:true,size:20}),{alignment:C}),wt,{borders:{top:thin,bottom:r===3?thick:thin,left:thin,right:thick}})].concat(cols.slice(1).map((w,i)=>{const b=gb(i+1);if(r===3)b.bottom=thick;return cell(para(run("")),w,{borders:b});}))}));
 out.push(new Table({width:{size:W,type:WidthType.DXA},columnWidths:cols,layout:TableLayoutType.FIXED,rows:[h1,h2,st,tr].concat(rows)}));
 out.push(para(run(""),{spacing:{before:0,after:60}}));
 // experiment 1
 const wl=2660,wf=1600,f=["Mushroom","Squash","Banana","Sand","Control"];
 out.push(new Table({width:{size:W,type:WidthType.DXA},columnWidths:[wl].concat(Array(5).fill(wf)),layout:TableLayoutType.FIXED,rows:[
  new TableRow({height:{value:300,rule:HeightRule.EXACT},children:[cell(para([run("4th · ",{size:16,color:SOFT}),run("Experiment 1 · foam",{bold:true,size:17})]),wl,{shading:{type:ShadingType.CLEAR,color:"auto",fill:"EDEAE2"},borders:{top:thick,bottom:thin,left:thick,right:thin}})].concat(f.map((n,i)=>cell(para(run(n,{bold:true,size:17}),{alignment:C}),wf,{borders:{top:thick,bottom:thin,left:thin,right:i===4?thick:thin}})))}),
  new TableRow({height:{value:380,rule:HeightRule.EXACT},children:[cell(para(run("Foam score at 3 min (0 to 4)",{size:17})),wl,{borders:{top:thin,bottom:thick,left:thick,right:thin}})].concat(f.map((n,i)=>cell(para(run("")),wf,{borders:{top:thin,bottom:thick,left:thin,right:i===4?thick:thin}})))})]}));
 out.push(para(run("A color the enzyme did not make? Write the number and add a star. B4, the optional control: KOH and catechol, no extract.",{size:17}),{spacing:{before:70,after:20}}));
 out.push(para(run("Canvas Original #93 · © J. R. Schwebach, CC BY-NC 4.0 · original at scienceonepagers.org · practice first with Enzyme Bench, Bio Tool #51",{size:13,color:SOFT})));
 return out;
}
const CUTB=+(process.argv[2]||150);
const cut=para(run("cut here",{size:13,color:SOFT}),{alignment:C,spacing:{before:CUTB,after:150},border:{top:{style:BorderStyle.DASHED,size:8,color:SOFT,space:4}}});
const doc=new Document({creator:"J. R. Schwebach",title:"Canvas Original #93 · Lab 6 color and foam scale, half-sheet",description:"Printable 0 to 4 browning scale and reading grids for DE Biology Lab 6. Two half-sheets per Letter page.",
 styles:{default:{document:{run:{font:F,size:18}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:520,bottom:400,left:790,right:790}}},children:half().concat([cut]).concat(half())}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync("co-93-lab-6-browning-scale-half-sheet.docx",b);console.log("docx",b.length);});
