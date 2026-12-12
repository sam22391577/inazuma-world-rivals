import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const listeners=new Map();
const classes=()=>{const values=new Set();return {add:(...names)=>names.forEach(name=>values.add(name)),remove:(...names)=>names.forEach(name=>values.delete(name)),contains:name=>values.has(name),toggle(name,force){const on=force??!values.has(name);on?values.add(name):values.delete(name);return on}}};
const makeNode=(name='')=>{
  const attributes=new Map([['draggable','true']]);
  const node={dataset:{lineupTeam:'team',player:name,lineupDragMode:'false'},classList:classes(),style:{},
    closest(selector){return selector==='[data-lineup-team][data-player]'||selector==='[data-player]'?node:null},
    getAttribute:key=>attributes.get(key)??null,setAttribute:(key,value)=>attributes.set(key,String(value)),removeAttribute:key=>attributes.delete(key),
    setPointerCapture(){},cloneNode(){return makeNode(name)},remove(){node.removed=true}};
  return node;
};
const first=makeNode('A'),second=makeNode('B');
const toggle={dataset:{lineupDragToggle:'team'},classList:classes(),setAttribute(){},textContent:'拖曳調整',closest(selector){return selector==='[data-lineup-drag-toggle]'?toggle:null}};
const body={classList:classes(),append(){}};
const html={classList:classes()};
let point=second;
const document={body,documentElement:html,activeElement:null,
  addEventListener(type,fn){if(!listeners.has(type))listeners.set(type,[]);listeners.get(type).push(fn)},
  querySelectorAll(selector){if(selector==='[data-lineup-team][data-player]')return [first,second];if(selector==='[data-lineup-drag-toggle]')return [toggle];return []},
  elementFromPoint(){return point},createElement(){throw Error('Unexpected dialog creation')}};
const context={document,PlayerPortraits:{},console,Date,Math,Object,Array,Map,Set,String,JSON,scrollX:0,scrollY:80,scrollTo(x,y){context.scrollX=x;context.scrollY=y}};
context.window=context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('../dist/assets/lineup-tools.js',import.meta.url),'utf8'),context);

let lines=[['A','B','C'],['D','E','F'],['G','H','I','J'],['K']];
context.LineupTools.register('team',{roster:lines.flat(),getLines:()=>lines,commit:next=>{lines=next},title:'測試隊伍'});
const dispatch=(type,target,extra={})=>{const event={target,prevented:false,preventDefault(){event.prevented=true},stopImmediatePropagation(){},...extra};for(const fn of listeners.get(type)??[])fn(event);return event};

dispatch('click',toggle);
assert.equal(first.dataset.lineupDragMode,'true','Direct-card drag mode is enabled');
const start=dispatch('touchstart',first);
assert.equal(start.prevented,true,'Safari touch scrolling is blocked before movement starts');
const down=dispatch('pointerdown',first,{pointerType:'touch',pointerId:1,clientX:10,clientY:10});
assert.equal(down.prevented,true,'The initial card press blocks browser scrolling immediately');
assert.equal(first.getAttribute('draggable'),'false','Native card dragging is disabled for touch');
assert.equal(body.classList.contains('lineup-touch-drag'),true);
assert.equal(html.classList.contains('lineup-touch-drag'),true);
context.scrollY=130;
const touchMove=dispatch('touchmove',first);
assert.equal(touchMove.prevented,true,'Safari touchmove is explicitly cancelled');
assert.equal(context.scrollY,80,'Any viewport drift is restored to the drag-start position');
dispatch('pointerup',first,{pointerType:'touch',pointerId:1,clientX:10,clientY:10});
assert.equal(first.getAttribute('draggable'),'true');
assert.equal(body.classList.contains('lineup-touch-drag'),false);
assert.equal(html.classList.contains('lineup-touch-drag'),false);

dispatch('pointerdown',first,{pointerType:'touch',pointerId:2,clientX:10,clientY:10});
const move=dispatch('pointermove',first,{pointerType:'touch',pointerId:2,clientX:40,clientY:50});
assert.equal(move.prevented,true);
dispatch('pointerup',first,{pointerType:'touch',pointerId:2,clientX:40,clientY:50});
assert.deepEqual(lines[0].slice(0,2),['B','A'],'Direct touch dragging still exchanges players');
assert.equal(body.classList.contains('lineup-touch-drag'),false);
assert.equal(html.classList.contains('lineup-touch-drag'),false);

const transfer={setData(){}};
dispatch('dragstart',first,{dataTransfer:transfer});
assert.equal(body.classList.contains('lineup-native-drag'),true,'Native card dragging also locks the page');
assert.equal(html.classList.contains('lineup-native-drag'),true);
dispatch('dragend',first,{dataTransfer:transfer});
assert.equal(body.classList.contains('lineup-native-drag'),false);
assert.equal(html.classList.contains('lineup-native-drag'),false);

console.log('Direct-card touch drag locks and restores page scrolling.');
