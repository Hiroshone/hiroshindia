const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('#navigation').classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}});
const quote=document.querySelector('#quote-form');
const partner=document.querySelector('#partner-form');
const review=document.querySelector('#review');
const names={box_size:'Container size',box_type:'Container type',box_count:'Number of containers',box_load:'Load status',box_gross:'Gross weight per container',box_slot:'Pickup or gate window',box_depot:'Empty pickup or return depot',carrier_preference:'Carrier preference',vehicle_period:'Vehicle storage period',vehicle_count:'Number of vehicles',fleet_frequency:'Dispatch frequency',fleet_sites:'Receiving sites and vehicle split',storage_duration:'Storage duration',storage_space:'Space or pallet positions',frequency:'Dispatch frequency',stops:'Intermediate stops or storage',collection_window:'Collection window',handover:'Handover point',odc_length:'Length (metres)',odc_width:'Width (metres)',odc_height:'Height (metres)',odc_weight:'Total weight (tonnes)',odc_handling:'Loading and unloading facilities',name:'Name',phone:'Phone / WhatsApp',email:'Email',company:'Business / organisation',origin:'Pickup / service location',destination:'Delivery location',date:'Preferred date',origin_pin:'Pickup PIN code',destination_pin:'Delivery PIN code',pincodes:'PIN codes',weight:'Approximate weight',packages:'Packages',dimensions:'Dimensions',vehicle_model:'Vehicle',truck_type:'Truck requirement',truck_length:'Preferred body or deck length',reefer_cargo:'Cargo category',reefer_loading:'Loading window',reefer_delivery:'Delivery window',reefer_records:'Temperature records',temperature:'Temperature requirement',access:'Site / packing details',vessel:'Vessel / port details',details:'Requirement',location:'City / state',pincode:'PIN code',role:'Partnership interest',coverage:'Areas / routes I can support',support:'Where I need HIROSH support',capabilities:'Capabilities and experience',volume:'Freight / other details'};
function invalidate(){if(review)review.hidden=true}
if(quote){
 const params=new URLSearchParams(location.search);
 for(const key of ['origin','destination']){const value=params.get(key);if(value)document.querySelector('#'+key).value=value.slice(0,200);}
 const equipment = new Map([
  ['excavator', 'Excavator'],
  ['crane', 'Crawler crane'],
  ['loader', 'Wheel loader'],
  ['bulldozer', 'Bulldozer'],
  ['roller', 'Road roller'],
  ['cnc', 'CNC machining centre'],
  ['press', 'Hydraulic press'],
  ['generator', 'Diesel generator'],
  ['textile', 'Textile machinery'],
  ['compressor', 'Industrial compressor'],
  ['transformer', 'Oversized transformer'],
  ['vessel', 'Oversized process vessel'],
  ['girder', 'Oversized steel girder'],
  ['crusher', 'Oversized crusher module'],
  ['boiler', 'Oversized boiler section']
 ]);
 const machine = equipment.get(params.get('equipment'));
 const requirement = quote.querySelector('textarea[name="details"]');
 if(machine && requirement && !requirement.value) requirement.value = machine + ' transport';
 if(requirement && !requirement.value && ['factory-plant-shifting','packing-handling'].includes(params.get('service'))){
  const tasks = new Map([
   ['remove', 'Machine dismantling'],
   ['pack', 'Industrial packing'],
   ['load', 'Machinery loading'],
   ['khalasi', 'Khalasi assistance'],
   ['haul', 'Road transport'],
   ['unload', 'Unloading and positioning'],
   ['assemble', 'Reassembly'],
   ['phase', 'Phased project coordination']
  ]);
  const requested = [...new Set(params.getAll('scope'))].map(key=>tasks.get(key)).filter(Boolean);
  if(requested.length) requirement.value = 'Please quote for: '+requested.join(', ')+'.';
 }
 const select=document.querySelector('#service');
 const initial=new URLSearchParams(location.search).get('service');
 if([...select.options].some(o=>o.value===initial))select.value=initial;
 if(initial==='reefer-transport'){
  const field=quote.querySelector('select[name="reefer_cargo"]');
  const category=params.get('reefer_cargo');
  if(field && category && [...field.options].some(o=>o.value===category))field.value=category;
 }
 const truckServices=['truck-trailer-rental','trailer-transport','full-truck-load'];
 if(truckServices.includes(initial)){
  for(const key of ['truck_type','truck_length']){
   const field=quote.querySelector('select[name="'+key+'"]');
   const value=params.get(key);
   if(field && value && [...field.options].some(option=>option.value===value))field.value=value;
  }
 }
 function serviceFields(){
  const s=select.value;
  const vehicle=['car-transport','bike-transport','vehicle-storage','automobile-logistics'].includes(s);
  const maritime=s==='maritime-shipping';
  const relocation=['household-furniture','office-relocation','packing-handling'].includes(s);
  const warehouse=s==='warehousing-storage';
  const container=s==='container-transport';
  const enabled={container,fleet:s==='automobile-logistics',vehicleStore:s==='vehicle-storage',carCarrier:s==='car-transport',warehouse,distribution:s==='business-logistics',forwarding:s==='road-freight-forwarding',cargo:!container&&!vehicle&&!maritime&&s!=='odc-cargo-transport',odc:s==='odc-cargo-transport',vehicle,maritime,relocation,truck:truckServices.includes(s),reefer:s==='reefer-transport'};
  for(const section of document.querySelectorAll('[data-fields]')){const show=enabled[section.dataset.fields];section.hidden=!show;section.querySelectorAll('input,select,textarea').forEach(i=>i.disabled=!show)}
  const pinLabel=document.querySelector('#origin-pin-label');
  if(pinLabel)pinLabel.textContent=(warehouse||s==='vehicle-storage')?'Storage PIN code':'Pickup PIN code';
  document.querySelector('#origin-label').textContent=warehouse?'Preferred storage area *':maritime?'Port / service location *':s==='vehicle-storage'?'Storage location *':'Pickup city / location *';
  const dest=document.querySelector('#destination');dest.disabled=warehouse||maritime||s==='vehicle-storage';dest.required=!dest.disabled;document.querySelector('#destination-wrap').hidden=dest.disabled;
  const destPin=document.querySelector('#destination-pin');if(destPin){destPin.disabled=dest.disabled;document.querySelector('#destination-pin-wrap').hidden=dest.disabled;}
  invalidate();
 }
 select.addEventListener('change',serviceFields);serviceFields();
}
function prepare(form,isPartner){
 form.addEventListener('input',invalidate);
 form.addEventListener('change',invalidate);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const lines=[isPartner?'Hirosh Roadways Partnership Enquiry':'Hirosh Roadways Service Enquiry'];
  if(!isPartner)lines.push('Service: '+document.querySelector('#service').selectedOptions[0].textContent);
  for(const [key,value] of new FormData(form)){if(key==='consent'||key==='service'||!String(value).trim())continue;const chosen=isPartner?'':document.querySelector('#service').value;
   const storage=chosen==='warehousing-storage'||chosen==='vehicle-storage';
   const label=storage && key==='origin'?(chosen==='vehicle-storage'?'Storage location':'Preferred storage area'):storage && key==='origin_pin'?'Storage PIN code':names[key]||key;
   lines.push(label+': '+String(value).trim())}
  const message=lines.join('\n');
  document.querySelector('#review-text').textContent=message;
  document.querySelector('#send-whatsapp').href='https://wa.me/'+(isPartner?'919446937639':'919446937638')+'?text='+encodeURIComponent(message);
  document.querySelector('#send-email').href='mailto:'+(isPartner?'info@hiroshindia.com':'sales@hiroshindia.com')+'?subject='+encodeURIComponent(lines[0])+'&body='+encodeURIComponent(message);
  review.hidden=false;review.focus();review.scrollIntoView({block:'nearest',behavior:'auto'});
 });
}
if(quote)prepare(quote,false);
if(partner)prepare(partner,true);
