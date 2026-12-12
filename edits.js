'use strict';
const BIV_ORIGINAL=JSON.parse(JSON.stringify(POINTS));
const BIV_STORAGE='biv-edits-v4';
let bivEdits={};
function validEdits(value){if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Format invalide');const out={};for(const [key,p] of Object.entries(value)){if(!BIV_ORIGINAL.some(q=>q.key===key)||!p||typeof p.name!=='string'||!p.name.trim()||p.name.length>200||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>90||Math.abs(p.lon)>180||!(p.number===null||Number.isInteger(p.number)&&p.number>=0&&p.number<=99999))throw Error('Borne invalide : '+key);out[key]={name:p.name.trim(),number:p.number,lat:p.lat,lon:p.lon,verified:p.verified===true,accuracy:Number.isFinite(p.accuracy)&&p.accuracy>=0?p.accuracy:null,date:typeof p.date==='string'?p.date:''};}return out;}
function applyEdits(){for(const p of POINTS){Object.assign(p,BIV_ORIGINAL.find(q=>q.key===p.key),bivEdits[p.key]||{});}}
try{bivEdits=validEdits(JSON.parse(localStorage.getItem(BIV_STORAGE)||'{}'));}catch(e){console.warn(e);}applyEdits();
function saveEdits(next){const clean=validEdits(next);localStorage.setItem(BIV_STORAGE,JSON.stringify(clean));bivEdits=clean;applyEdits();}
