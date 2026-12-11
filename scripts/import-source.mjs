import {readFile,writeFile} from 'node:fs/promises';
const file=process.argv[2];if(!file)throw Error('Pass the path of the supplied worksheet.');
const text=(await readFile(file,'utf8')).replace(/\r\n?/g,'\n');
const headings=[...text.matchAll(/^Paragraphs? (?:\d+)(?:[–-]\d+)?\s*$/gm)];
const units=headings.map((m,i)=>{
 const section=text.slice(m.index+m[0].length,headings[i+1]?.index??text.length);
 const end=section.search(/^●\d+[\t ]/m);
 const original=section.slice(0,end<0?undefined:end).replace(/●\d+/g,'').replace(/\n{2,}/g,'\n').trim();
 return {heading:m[0].trim(),original};
});
if(units.length!==6||units.some(x=>x.original.length<100))throw Error('Source paragraph parsing needs review.');
await writeFile('source-text.json',JSON.stringify(units,null,2));
console.log(units.map(x=>`${x.heading}: ${x.original.length} characters`).join('\n'));
