'use strict';
const BIV_ORIGINAL=JSON.parse(JSON.stringify(POINTS));
const BIV_STORAGE='biv-edits-v4';
let bivEdits={};
const EXTRA_KEY="biv-extra-v51";
let extras={added:{},deleted:[]};
function validExtras(v){if(!v||!v.added||!Array.isArray(v.deleted))throw Error("Sauvegarde des bornes invalide");const added={};for(const [k,q] of Object.entries(v.added)){if(!/^new-[a-z0-9-]+$/.test(k)||!q||typeof q.name!=="string"||!q.name.trim()||!Number.isFinite(q.lat)||!Number.isFinite(q.lon)||Math.abs(q.lat)>90||Math.abs(q.lon)>180||!(q.number===null||Number.isInteger(q.number)&&q.number>=0&&q.number<=99999))throw Error("Nouvelle borne invalide");added[k]={key:k,name:q.name.trim(),number:q.number,lat:q.lat,lon:q.lon,color:"gray",verified:q.verified===true,accuracy:Number.isFinite(q.accuracy)?q.accuracy:null};}return {added,deleted:[...new Set(v.deleted.filter(k=>typeof k==="string"))]};}
try{extras=validExtras(JSON.parse(localStorage.getItem(EXTRA_KEY)||'{"added":{},"deleted":[]}'));}catch(e){console.warn(e)}
function saveExtras(v){const clean=validExtras(v);localStorage.setItem(EXTRA_KEY,JSON.stringify(clean));extras=clean;applyEdits();}
function validEdits(value){if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Format invalide');const out={};for(const [key,p] of Object.entries(value)){if(!BIV_ORIGINAL.some(q=>q.key===key)||!p||typeof p.name!=='string'||!p.name.trim()||p.name.length>200||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>90||Math.abs(p.lon)>180||!(p.number===null||Number.isInteger(p.number)&&p.number>=0&&p.number<=99999))throw Error('Borne invalide : '+key);out[key]={name:p.name.trim(),number:p.number,lat:p.lat,lon:p.lon,verified:p.verified===true,accuracy:Number.isFinite(p.accuracy)&&p.accuracy>=0?p.accuracy:null,date:typeof p.date==='string'?p.date:''};}return out;}
function applyEdits(){const all=new Map(BIV_ORIGINAL.map(p=>[p.key,{...p,...bivEdits[p.key]}]));for(const [k,p] of Object.entries(extras.added))all.set(k,{...all.get(k),...p});POINTS.splice(0,POINTS.length,...[...all.values()].filter(p=>!extras.deleted.includes(p.key)));}
try{bivEdits=validEdits(JSON.parse(localStorage.getItem(BIV_STORAGE)||'{}'));}catch(e){console.warn(e);}applyEdits();
function saveEdits(next){const clean=validEdits(next);localStorage.setItem(BIV_STORAGE,JSON.stringify(clean));bivEdits=clean;applyEdits();}
