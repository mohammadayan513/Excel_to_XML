const kids=n=>Array.from(n.childNodes).filter(c=>c.nodeType===1&&c.localName!=='annotation');
const esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);

const DISPLAY_MAP={"INSTRUCTIONS":{"display":"Read Me","columns":{}},"REPORT":{"display":"Report (REQUIRED)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Rentity ID (REQUIRED)":"rentity_id","Rentity Branch (OPTIONAL)":"rentity_branch","Submission Code (REQUIRED)":"submission_code","Report Code (REQUIRED)":"report_code","Entity Reference (REQUIRED)":"entity_reference","FIU Ref Number (OPTIONAL)":"fiu_ref_number","Submission Date (REQUIRED)":"submission_date","Currency Code Local (REQUIRED)":"currency_code_local","Reporting Person First Name (OPTIONAL)":"reporting_person_first_name","Reporting Person Last Name (OPTIONAL)":"reporting_person_last_name","Reporting Person Middle Name (OPTIONAL)":"reporting_person_middle_name","Reporting Person Gender (OPTIONAL)":"reporting_person_gender","Reporting Person Birthdate (OPTIONAL)":"reporting_person_birthdate","Reporting Person Ssn (OPTIONAL)":"reporting_person_ssn","Reporting Person Identification Type (OPTIONAL)":"reporting_person_identification_type","Reporting Person Identification Number (OPTIONAL)":"reporting_person_identification_number","Reporting Person Nationality1 (OPTIONAL)":"reporting_person_nationality1","Reporting Person Residence (OPTIONAL)":"reporting_person_residence","Location Address Type (REQUIRED)":"location_address_type","Location Address (REQUIRED)":"location_address","Location City (OPTIONAL)":"location_city","Location Town (OPTIONAL)":"location_town","Location Zip (OPTIONAL)":"location_zip","Location Country Code (OPTIONAL)":"location_country_code","Reason (OPTIONAL)":"reason","Action (OPTIONAL)":"action","Location State (OPTIONAL)":"location_state","Reporting Person Passport Number (OPTIONAL)":"reporting_person_passport_number","Reporting Person Passport Country (CONDITIONAL)":"reporting_person_passport_country","Reporting Person Tph Contact Type (OPTIONAL)":"reporting_person_tph_contact_type","Reporting Person Tph Communication Type (OPTIONAL)":"reporting_person_tph_communication_type","Reporting Person Tph Country Prefix (OPTIONAL)":"reporting_person_tph_country_prefix","Reporting Person Tph Number (OPTIONAL)":"reporting_person_tph_number","Reporting Person Tph Extension (OPTIONAL)":"reporting_person_tph_extension","Reporting Person Address Type (OPTIONAL)":"reporting_person_address_type","Reporting Person Address (OPTIONAL)":"reporting_person_address","Reporting Person Town (OPTIONAL)":"reporting_person_town","Reporting Person City (OPTIONAL)":"reporting_person_city","Reporting Person Zip (OPTIONAL)":"reporting_person_zip","Reporting Person Country Code (OPTIONAL)":"reporting_person_country_code","Reporting Person State (OPTIONAL)":"reporting_person_state","Reporting Person Employer Name (OPTIONAL)":"reporting_person_employer_name","Reporting Person Employer Address Type (OPTIONAL)":"reporting_person_employer_address_type","Reporting Person Employer Address (OPTIONAL)":"reporting_person_employer_address","Reporting Person Employer Town (OPTIONAL)":"reporting_person_employer_town","Reporting Person Employer City (OPTIONAL)":"reporting_person_employer_city","Reporting Person Employer Zip (OPTIONAL)":"reporting_person_employer_zip","Reporting Person Employer Country Code (OPTIONAL)":"reporting_person_employer_country_code","Reporting Person Employer State (OPTIONAL)":"reporting_person_employer_state","Reporting Person Employer Phone Tph Contact Type (OPTIONAL)":"reporting_person_employer_phone_tph_contact_type","Reporting Person Employer Phone Tph Communication Type (OPTIONAL)":"reporting_person_employer_phone_tph_communication_type","Reporting Person Employer Phone Tph Country Prefix (OPTIONAL)":"reporting_person_employer_phone_tph_country_prefix","Reporting Person Employer Phone Tph Number (OPTIONAL)":"reporting_person_employer_phone_tph_number","Reporting Person Employer Phone Tph Extension (OPTIONAL)":"reporting_person_employer_phone_tph_extension"}},"TRANSACTIONS":{"display":"Transactions (REQUIRED)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Transaction ID (REQUIRED)":"Transaction_ID","Transactionnumber (REQUIRED)":"transactionnumber","Internal Ref Number (OPTIONAL)":"internal_ref_number","Transaction Location (REQUIRED)":"transaction_location","Transaction Description (OPTIONAL)":"transaction_description","Date Transaction (REQUIRED)":"date_transaction","Teller (REQUIRED)":"teller","Authorized (REQUIRED)":"authorized","Late Deposit (OPTIONAL)":"late_deposit","Date Posting (OPTIONAL)":"date_posting","Value Date (OPTIONAL)":"value_date","Transmode Code (REQUIRED)":"transmode_code","Transmode Comment (OPTIONAL)":"transmode_comment","Amount Local (REQUIRED)":"amount_local","Goods Services Summary (OPTIONAL)":"goods_services_summary","Comments (OPTIONAL)":"comments","Transaction Type Code (FIXED – DO NOT CHANGE)":"transaction_type_code","Transaction Status (FIXED – DO NOT CHANGE)":"transaction_status"}},"PARTIES":{"display":"Parties (REQUIRED)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Transaction ID (REQUIRED)":"Transaction_ID","Party ID (REQUIRED)":"Party_ID","Side From To (REQUIRED)":"Side_FROM_TO","Is My Client (REQUIRED)":"Is_My_Client","Party Type Person Account Entity (REQUIRED)":"Party_Type_person_account_entity","Funds Code (REQUIRED)":"Funds_Code","Funds Comment (OPTIONAL)":"Funds_Comment","Foreign Currency Code (OPTIONAL)":"Foreign_Currency_Code","Foreign Currency Amount (OPTIONAL)":"Foreign_Currency_Amount","Foreign Currency Rate (OPTIONAL)":"Foreign_Currency_Rate","Party Country Code (REQUIRED)":"Party_Country_Code","Party Comments (OPTIONAL)":"Party_Comments"}},"PERSONS":{"display":"Persons (CONDITIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Party ID (REQUIRED)":"Party_ID","First Name (REQUIRED)":"first_name","Last Name (REQUIRED)":"last_name","Middle Name (OPTIONAL)":"middle_name","Gender (REQUIRED)":"gender","Title (OPTIONAL)":"title","Birthdate (REQUIRED)":"birthdate","Birth Place (OPTIONAL)":"birth_place","Mothers Name (REQUIRED)":"mothers_name","Alias (OPTIONAL)":"alias","Nationality1 (REQUIRED)":"nationality1","Nationality2 (OPTIONAL)":"nationality2","Nationality3 (OPTIONAL)":"nationality3","Residence (OPTIONAL)":"residence","Identification Type (OPTIONAL)":"identification_type","Identification Number (OPTIONAL)":"identification_number","Identification Issue Date (OPTIONAL)":"identification_issue_date","Identification Expiry Date (OPTIONAL)":"identification_expiry_date","Identification Issued By (OPTIONAL)":"identification_issued_by","Identification Country (OPTIONAL)":"identification_country","Occupation (REQUIRED)":"occupation","Employer Name (OPTIONAL)":"employer_name","Employer Address (OPTIONAL)":"employer_address","Tax Number (OPTIONAL)":"tax_number","Source Of Wealth (OPTIONAL)":"source_of_wealth","Comments (OPTIONAL)":"comments","Ssn (REQUIRED)":"ssn","Passport Number (CONDITIONAL)":"passport_number","Passport Country (CONDITIONAL)":"passport_country","Is Primary (CONDITIONAL)":"is_primary","Role (CONDITIONAL)":"role","Tph Contact Type (REQUIRED)":"tph_contact_type","Tph Communication Type (REQUIRED)":"tph_communication_type","Tph Country Prefix (REQUIRED)":"tph_country_prefix","Tph Number (REQUIRED)":"tph_number","Tph Extension (OPTIONAL)":"tph_extension","Address Type (REQUIRED)":"address_type","Address (REQUIRED)":"address","Town (OPTIONAL)":"town","City (OPTIONAL)":"city","Zip (OPTIONAL)":"zip","Country Code (OPTIONAL)":"country_code","State (OPTIONAL)":"state","Employer Address Type (OPTIONAL)":"employer_address_type","Employer Town (OPTIONAL)":"employer_town","Employer City (OPTIONAL)":"employer_city","Employer Zip (OPTIONAL)":"employer_zip","Employer Country Code (OPTIONAL)":"employer_country_code","Employer State (OPTIONAL)":"employer_state","Employer Phone Tph Contact Type (OPTIONAL)":"employer_phone_tph_contact_type","Employer Phone Tph Communication Type (OPTIONAL)":"employer_phone_tph_communication_type","Employer Phone Tph Country Prefix (OPTIONAL)":"employer_phone_tph_country_prefix","Employer Phone Tph Number (OPTIONAL)":"employer_phone_tph_number","Employer Phone Tph Extension (OPTIONAL)":"employer_phone_tph_extension","ID Number (OPTIONAL)":"id_number","Deceased (OPTIONAL)":"deceased","Date Deceased (OPTIONAL)":"date_deceased","Person Relationship (CONDITIONAL)":"Person_Relationship","Entity Role (REQUIRED)":"Entity_Role"}},"ACCOUNTS":{"display":"Accounts (CONDITIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Party ID (REQUIRED)":"Party_ID","Institution Name (REQUIRED)":"institution_name","Institution Code Or SWIFT (CONDITIONAL)":"institution_code_OR_swift","Branch (REQUIRED)":"branch","Account (REQUIRED)":"account","Account Name (REQUIRED)":"account_name","Currency Code (REQUIRED)":"currency_code","IBAN (REQUIRED)":"iban","Client Number (OPTIONAL)":"client_number","Personal Account Type (REQUIRED)":"personal_account_type","Opened (REQUIRED)":"opened","Closed (OPTIONAL)":"closed","Balance (REQUIRED)":"balance","Date Balance (REQUIRED)":"date_balance","Status Code (OPTIONAL)":"status_code","Beneficiary (OPTIONAL)":"beneficiary","Beneficiary Comment (OPTIONAL)":"beneficiary_comment","Comments (OPTIONAL)":"comments","Institution Country (REQUIRED)":"institution_country","Account Category (FIXED – DO NOT CHANGE)":"account_category","Non Bank Institution (OPTIONAL)":"non_bank_institution"}},"ENTITIES":{"display":"Entities (CONDITIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Party ID (REQUIRED)":"Party_ID","Name (REQUIRED)":"name","Commercial Name (OPTIONAL)":"commercial_name","Incorporation Legal Form (REQUIRED)":"incorporation_legal_form","Incorporation Number (REQUIRED)":"incorporation_number","Business (REQUIRED)":"business","Phone Country Prefix (REQUIRED)":"phone_country_prefix","Phone Number (REQUIRED)":"phone_number","Phone Extension (OPTIONAL)":"phone_extension","Address Type (REQUIRED)":"address_type","Address (REQUIRED)":"address","City (OPTIONAL)":"city","Town (OPTIONAL)":"town","Zip (OPTIONAL)":"zip","Country Code (OPTIONAL)":"country_code","Email (OPTIONAL)":"email","Url (OPTIONAL)":"url","Incorporation State (OPTIONAL)":"incorporation_state","Incorporation Country Code (OPTIONAL)":"incorporation_country_code","Incorporation Date (OPTIONAL)":"incorporation_date","Tax Number (OPTIONAL)":"tax_number","Tax Reg Number (OPTIONAL)":"tax_reg_number","Comments (OPTIONAL)":"comments","State (OPTIONAL)":"state","Phone Contact Type (REQUIRED)":"phone_contact_type","Phone Communication Type (REQUIRED)":"phone_communication_type","Business Closed (OPTIONAL)":"business_closed"}},"ADDRESSES":{"display":"Addresses (OPTIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Party ID (REQUIRED)":"Party_ID","Address For Person Or Account (REQUIRED)":"Address_For_PERSON_OR_ACCOUNT","Address Type (REQUIRED)":"address_type","Address (REQUIRED)":"address","City (OPTIONAL)":"city","Town (OPTIONAL)":"town","District (OPTIONAL)":"district","Zip (OPTIONAL)":"zip","Country Code (OPTIONAL)":"country_code","Comments (OPTIONAL)":"comments","State (OPTIONAL)":"state"}},"CONTACTS":{"display":"Contacts (OPTIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Party ID (REQUIRED)":"Party_ID","Phone For Person Or Entity (REQUIRED)":"Phone_For_PERSON_OR_ENTITY","Telephone (OPTIONAL)":"telephone","Mobile (OPTIONAL)":"mobile","Fax (OPTIONAL)":"fax","Email (OPTIONAL)":"email","Comments (OPTIONAL)":"comments","Tph Contact Type (OPTIONAL)":"tph_contact_type","Tph Communication Type (OPTIONAL)":"tph_communication_type","Tph Country Prefix (OPTIONAL)":"tph_country_prefix"}},"GOODS_SERVICES":{"display":"Goods & Services (OPTIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Transaction ID (REQUIRED)":"Transaction_ID","Item ID (REQUIRED)":"Item_ID","Item Type (OPTIONAL)":"item_type","Description (OPTIONAL)":"description","Amount (OPTIONAL)":"amount","Currency Code (OPTIONAL)":"currency_code","Comments (OPTIONAL)":"comments"}},"REPORT_INDICATORS":{"display":"Report Indicators (OPTIONAL)","columns":{"Report ID (REQUIRED)":"REPORT_ID","Indicator Code (REQUIRED)":"indicator_code"}},"CODE_LISTS":{"display":"Code Lists (REFERENCE)","columns":{}}};
export function read(wb,X){
  const S={};
  for(const visibleName of wb.SheetNames){
    const originalName=Object.keys(DISPLAY_MAP).find(k=>DISPLAY_MAP[k].display===visibleName)||visibleName;
    if(['INSTRUCTIONS','CODE_LISTS'].includes(originalName))continue;
    const ws=wb.Sheets[visibleName]; if(!ws['!ref'])continue;
    const R=X.utils.decode_range(ws['!ref']),cell=(r,c)=>ws[X.utils.encode_cell({r,c})];
    const colMap=DISPLAY_MAP[originalName]?.columns||{};
    const head=[];for(let c=0;c<=R.e.c;c++){const shown=String(cell(0,c)?.v??'').trim();head[c]=colMap[shown]||shown.split(' [')[0].trim();}
    const name=originalName;
    S[name]=[];
    for(let r=1;r<=R.e.r;r++){
      const row={_r:r+1,_s:name};let any=false;
      head.forEach((h,c)=>{const x=cell(r,c);if(!x||String(x.v??'').trim()==='')return;
        if(!h)h=`(unnamed column ${X.utils.encode_col(c)})`;
        let v=x.t==='e'?'#EXCEL_ERROR':String(x.v).trim();
        if(x.t==='n'&&/date|since|^opened$|^closed$/.test(h)){const d=X.SSF.parse_date_code(x.v),p=n=>String(n).padStart(2,'0');v=`${d.y}-${p(d.m)}-${p(d.d)}T${p(d.H)}:${p(d.M)}:${p(Math.floor(d.S))}`}
        else if(x.t==='n'&&/^0\d+$/.test(x.w))v=x.w;
        else if(x.t==='b')v=x.v?'true':'false';
        row[h]=v;any=true});
      if(any)S[name].push(row);
    }
  }
  return S;
}

export function convert(S,xsd){
  const types={};kids(xsd.documentElement).forEach(t=>types[t.getAttribute('name')]=t);
  const errors=[],notes=[],err=(at,field,reason)=>errors.push({sheet:at.s,row:at.r,field,reason});
  const sheet=n=>S[n]||(err({s:n,r:1},'(sheet)','Required sheet is missing.'),[]);
  const at=row=>({s:row._s,r:row._r});
  // The supplied XSD explicitly restricts these three enumerations to '---'.
  // Reject any other value early with a workbook-level error, not a vague XSD error.
  for(const [sheetName, field] of [['TRANSACTIONS','transaction_type_code'],['TRANSACTIONS','transaction_status'],['ACCOUNTS','account_category']]){
    for(const row of (S[sheetName]||[])){
      if(row[field]!==undefined && row[field]!=='---'){
        err(at(row),field,`The supplied XSD permits only '---' for this field. Enter exactly --- (do not use a code-list value).`);
      }
    }
  }
  // take columns from a row; map is "element" or "element=column"
  const pick=(row,map,prefix='')=>{const o={_at:{...at(row),p:prefix}};for(const m of map.split(' ')){const[e,c=prefix+e]=m.split('=');if(row[c]!==undefined){o[e]={v:row[c],...at(row),f:c};(row._u??=new Set()).add(c)}}return o};
  const some=o=>Object.keys(o).length>1?o:undefined;
  const set=(o,k,v)=>{if(v!==undefined&&(!Array.isArray(v)||v.length))o[k]=v};
  const open=(o,row)=>Object.defineProperty(o,'_row',{value:row,configurable:true});
  const person='gender title first_name middle_name last_name birthdate birth_place mothers_name alias ssn nationality1 nationality2 nationality3 residence occupation employer_name tax_number tax_reg_number source_of_wealth comments passport_number passport_country id_number birth_place';
  const addr='address_type address town city zip country_code state';
  const ident=(row,p='')=>some(pick(row,`type=${p}identification_type number=${p}identification_number issue_date=${p}identification_issue_date expiry_date=${p}identification_expiry_date issued_by=${p}identification_issued_by issue_country=${p}identification_country`));

  const ph=(row,p)=>some(pick(row,'tph_contact_type tph_communication_type tph_country_prefix tph_number tph_extension',p));
  const ad=(row,p)=>some(pick(row,addr,p));
  const list=(d,k,l)=>{if(l.length)d[k]={_at:l[0]._at,[k==='phones'?'phone':'address']:l}};
  function human(row,p=''){
    const d=pick(row,person,p);set(d,'identification',ident(row,p));
    set(d,'employer_address_id',ad(row,p+'employer_'));set(d,'employer_phone_id',ph(row,p+'employer_phone_'));
    set(d,'email',pick(row,'email',p).email);
    list(d,'phones',[ph(row,p)].filter(Boolean));list(d,'addresses',[ad(row,p)].filter(Boolean));
    if(!p)open(d,row);
    return d;
  }
  const reports=sheet('REPORT'),tx=sheet('TRANSACTIONS'),parties=sheet('PARTIES'),used=new Set();
  if(!reports.length)err({s:'REPORT',r:2},'REPORT_ID','No report rows found.');
  if(reports.length>1)err({s:'REPORT',r:2},'REPORT_ID','Use one STR-F report per workbook. Keep all its transactions in TRANSACTIONS.');
  const match=(name,keys)=>(S[name]||[]).filter(r=>Object.entries(keys).every(([k,v])=>r[k]===v)).map(r=>(used.add(r),r));

  function party(p,side,multi){
    const need=k=>p[k]??(err(at(p),k,'This required field is missing.'),'');
    const mine=need('Is_My_Client').toLowerCase(),type=need('Party_Type_person_account_entity').toLowerCase(),pre=side.toLowerCase();
    if(mine&&!['yes','no'].includes(mine))err(at(p),'Is_My_Client','Use Yes or No.');
    const o=multi?pick(p,'role=Party_Role funds_code=Funds_Code funds_comment=Funds_Comment country=Party_Country_Code is_suspected=Is_Suspected significance=Significance reason=Reason comments=Party_Comments'):pick(p,`${pre}_funds_code=Funds_Code ${pre}_funds_comment=Funds_Comment ${pre}_country=Party_Country_Code comments=Party_Comments`);
    set(o,(multi?'':pre+'_')+'foreign_currency',some(pick(p,'foreign_currency_code=Foreign_Currency_Code foreign_amount=Foreign_Currency_Amount foreign_exchange_rate=Foreign_Currency_Rate')));
    const key={REPORT_ID:p.REPORT_ID,Party_ID:p.Party_ID};
    const sn={person:'PERSONS',account:'ACCOUNTS',entity:'ENTITIES'}[type];
    if(!sn){if(type)err(at(p),'Party_Type_person_account_entity','Use person, account or entity.');return o}
    const rows=match(sn,key);
    if(type==='person'?rows.length!==1:!rows.length){err(at(p),'Party_ID',`Expected exactly one ${sn} row for this party, found ${rows.length}.`);return o}
    const row=rows[0];let d;
    const people=type==='person'?[]:match('PERSONS',key);
    const addressRows=match('ADDRESSES',key);
    for(const a of addressRows){
      if(!['PERSON','ENTITY'].includes(String(a.Address_For_PERSON_OR_ACCOUNT||'').toUpperCase()))err(at(a),'Address_For_PERSON_OR_ACCOUNT','Use PERSON or ENTITY for Phase-I account-party details.');
      if(!a.address_type)err(at(a),'address_type','Required when an ADDRESSES row is added.');
      if(!a.address)err(at(a),'address','Required when an ADDRESSES row is added.');
    }
    const addresses=(who)=>addressRows.filter(a=>(a.Address_For_PERSON_OR_ACCOUNT||'').toUpperCase()===who).map(a=>open(pick(a,addr+' district comments'),a));
    const contactRows=match('CONTACTS',key);
    for(const c of contactRows){
      if(!['PERSON','ENTITY'].includes(String(c.Phone_For_PERSON_OR_ENTITY||'').toUpperCase()))err(at(c),'Phone_For_PERSON_OR_ENTITY','Use PERSON or ENTITY.');
      if(!c.telephone&&!c.mobile&&!c.fax&&!c.email)err(at(c),'telephone / mobile / fax / email','Provide at least one contact value when adding a CONTACTS row.');
    }
    const contacts=who=>contactRows.filter(c=>(c.Phone_For_PERSON_OR_ENTITY||'').toUpperCase()===who);
    const phones=list=>list.flatMap(c=>['telephone','mobile','fax'].filter(k=>c[k]).map(k=>pick(c,`tph_contact_type tph_communication_type tph_country_prefix tph_number=${k} tph_extension comments`)));
    const wrap=(t,k,l)=>{if(l.length)t[k]={_at:l[0]._at,[k==='phones'?'phone':'address']:l}};
    const entityData=(er,related)=>{
      const e=pick(er,'name commercial_name incorporation_legal_form incorporation_number business email url incorporation_state incorporation_country_code incorporation_date tax_number tax_reg_number comments');open(e,er);
      const own=some(pick(er,addr)),ph=some(pick(er,'tph_contact_type=phone_contact_type tph_communication_type=phone_communication_type tph_country_prefix=phone_country_prefix tph_number=phone_number tph_extension=phone_extension'));
      wrap(e,'addresses',[...(own?[own]:[]),...addresses('ENTITY')]);
      wrap(e,'phones',[...(ph?[ph]:[]),...phones(contacts('ENTITY'))]);
      const entityEmails=contacts('ENTITY').filter(c=>c.email).map(c=>pick(c,'email').email);
      if(entityEmails.length&&!e.email)set(e,'email',entityEmails);
      const directors=related.map(q=>{
        (q._u??=new Set()).add('Person_Relationship');
        const personData=human(q),role=pick(q,'role=Entity_Role');
        return {...personData,...role,_at:{...at(q),p:''}};
      });
      set(e,'director_id',directors);
      return e;
    };
    if(type==='person'){
      d=human(row);
      const c=contacts('PERSON');list(d,'phones',[...(d.phones?.phone||[]),...phones(c)]);list(d,'addresses',[...(d.addresses?.address||[]),...addresses('PERSON')]);
      set(d,'email',[...[].concat(d.email||[]),...c.filter(x=>x.email).map(x=>pick(x,'email').email)]);
    }else if(type==='account'){
      d=pick(row,'institution_name institution_code swift branch account currency_code account_name iban institution_country account_category client_number personal_account_type opened closed balance date_balance status_code beneficiary beneficiary_comment comments');open(d,row);
      if(row.institution_code_OR_swift){(row._u??=new Set()).add('institution_code_OR_swift');const v=row.institution_code_OR_swift;d[/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(v)?'swift':'institution_code']={v,...at(row),f:'institution_code_OR_swift'}}
      const allowedRelationships=['SIGNATORY','DIRECTOR','BENEFICIAL_OWNER','PROPRIETOR','PARTNER','OTHER'];
      for(const q of people){(q._u??=new Set()).add('Person_Relationship');const rel=String(q.Person_Relationship||'SIGNATORY').toUpperCase();if(!allowedRelationships.includes(rel))err(at(q),'Person_Relationship','Use SIGNATORY, DIRECTOR, BENEFICIAL_OWNER, PROPRIETOR, PARTNER or OTHER.')}
      const signatories=people.filter(q=>!q.Person_Relationship||String(q.Person_Relationship).toUpperCase()==='SIGNATORY');
      const related=people.filter(q=>q.Person_Relationship&&String(q.Person_Relationship).toUpperCase()!=='SIGNATORY');
      set(d,'signatory',signatories.map(q=>({...pick(q,'is_primary role'),...(/^true$/i.test(q.is_primary)?{is_primary:{v:'1',...at(q),f:'is_primary'}}:{}),t_person:human(q)})));
      const entityRows=match('ENTITIES',key);
      if(entityRows.length>1)err(at(row),'Party_ID','Only one ENTITIES row may describe the business entity linked to this account.');
      if(entityRows.length)set(d,'t_entity',entityData(entityRows[0],related));
    }else{
      d=entityData(row,people);
    }
    o[multi?type+(mine==='yes'?'_my_client':''):`${pre}_${type}`]=d;return o;
  }

  const ids=new Set();
  const out=reports.map(rep=>{
    if(ids.has(rep.REPORT_ID))err(at(rep),'REPORT_ID','Duplicate REPORT_ID.');ids.add(rep.REPORT_ID);
    used.add(rep);
    const id=rep.REPORT_ID;if(!id)err(at(rep),'REPORT_ID','This required field is missing.');
    const o=pick(rep,'rentity_id rentity_branch submission_code report_code entity_reference fiu_ref_number submission_date currency_code_local reason action');
    if(rep.report_code&&rep.report_code!=='STR-F')err(at(rep),'report_code','Must be STR-F for this converter.');
    const who=human(rep,'reporting_person_');if(Object.keys(who).length>1)o.reporting_person=who;
    o.location=pick(rep,addr,'location_');
    const reportTransactions=(S.TRANSACTIONS||[]).filter(t=>t.REPORT_ID===id);
    if(reportTransactions.length>1000)err(at(rep),'TRANSACTIONS','FMU FAQ allows a maximum of 1,000 counterparty transactions per STR-F.');
    const transactionIds=new Set();
    for(const tr of reportTransactions){if(!tr.Transaction_ID)err(at(tr),'Transaction_ID','This required field is missing.');else if(transactionIds.has(tr.Transaction_ID))err(at(tr),'Transaction_ID','Duplicate Transaction_ID within this report.');transactionIds.add(tr.Transaction_ID)}
    o.transaction=match('TRANSACTIONS',{REPORT_ID:id}).map(t=>{
      const x=pick(t,'transactionnumber internal_ref_number transaction_location transaction_description date_transaction teller authorized late_deposit date_posting value_date transmode_code transmode_comment amount_local comments goods_services_summary transaction_type_code transaction_status');
      open(x,t);
      const key={REPORT_ID:id,Transaction_ID:t.Transaction_ID};
      if(!t.Transaction_ID)err(at(t),'Transaction_ID','This required field is missing.');
      const ps=match('PARTIES',key);
      const partyIds=new Set();
      for(const p of ps){if(!p.Party_ID)err(at(p),'Party_ID','This required linking ID is missing.');else if(partyIds.has(p.Party_ID))err(at(p),'Party_ID','Duplicate Party_ID within this transaction.');partyIds.add(p.Party_ID)}
      const sideOf=p=>(p.Side_FROM_TO||'').toUpperCase();
      for(const p of ps)if(!['FROM','TO','OTHER'].includes(sideOf(p)))err(at(p),'Side_FROM_TO','Required: use FROM, TO or OTHER.');
      const count=v=>ps.filter(p=>sideOf(p)===v).length;
      if(count('FROM')>1||count('TO')>1||count('OTHER')||ps.some(p=>p.Party_Role)){
        x.involved_parties={_at:at(t),party:ps.map(p=>({...party(p,sideOf(p),true),_at:{...at(p),p:''}}))};
        notes.push(`${t.Transaction_ID}: written as involved_parties (${ps.length} parties). This XSD structure has no FROM/TO field; only Party_Role describes each party.`);
      }else for(const side of['FROM','TO']){
        const l=ps.filter(p=>sideOf(p)===side);
        if(l.length!==1){err(at(t),'Side_FROM_TO',`Needs a ${side} party in PARTIES.`);continue}
        x[`t_${side.toLowerCase()}${l[0].Is_My_Client?.toLowerCase()==='yes'?'_my_client':''}`]=party(l[0],side);
      }
      const itemRows=match('GOODS_SERVICES',key),itemIds=new Set();
      for(const g of itemRows){if(!g.Item_ID)err(at(g),'Item_ID','Required when adding a GOODS_SERVICES row.');else if(itemIds.has(g.Item_ID))err(at(g),'Item_ID','Duplicate Item_ID within this transaction.');itemIds.add(g.Item_ID)}
      const items=itemRows.map(g=>open(pick(g,'item_type description estimated_value=amount currency_code comments'),g));
      if(items.length)x.goods_services={_at:items[0]._at,item:items};
      return x;
    });
    if(!o.transaction.length)delete o.transaction;
    const indicatorRows=match('REPORT_INDICATORS',{REPORT_ID:id});
    for(const i of indicatorRows)if(!i.indicator_code)err(at(i),'indicator_code','Required when adding a REPORT_INDICATORS row.');
    const ind=indicatorRows.map(i=>pick(i,'indicator=indicator_code').indicator).filter(Boolean);
    if(ind.length)o.report_indicators={_at:{s:'REPORT_INDICATORS',r:2},indicator:ind};
    o._at={...at(rep),p:''};open(o,rep);

    const lines=['<?xml version="1.0" encoding="UTF-8"?>'],src=[null];
    const push=(s,a)=>{lines.push(s);src.push(a)};
    const simple=p=>{const k=kids(p)[0],t=types[p.getAttribute('type')];return k?k.localName!=='complexType':!t||t.localName!=='complexType'};
    const extra=(p,o)=>{const n=p.getAttribute('name');return o[n]===undefined&&o._row?.[n]!==undefined&&!o._row._u?.has(n)&&simple(p)};
    const has=(p,o)=>p.localName==='element'?o[p.getAttribute('name')]!==undefined||extra(p,o):kids(p).some(k=>has(k,o));
    const optional=p=>p.getAttribute('minOccurs')==='0';
    function emit(p,o,seen,repeat){
      const a=o._at,many=(p.getAttribute('maxOccurs')||'1')!=='1';
      if(p.localName==='element'){
        const n=p.getAttribute('name');seen.add(n);
        if(extra(p,o)){const r=o._row;o[n]={v:r[n],s:r._s,r:r._r,f:n};(r._u??=new Set()).add(n)}
        if(o[n]===undefined){if(!optional(p))err(a,(a.p||'')+n,'This required field is missing.');return}
        const list=[].concat(o[n]);if(list.length>1&&!many&&!repeat)err(a,n,'Only one value is allowed.');
        for(const v of list){
          if(v.v!==undefined){let val=v.v;const type=p.getAttribute('type');if(type==='xs:boolean'||type==='boolean'){if(/^true$/i.test(val))val='true';else if(/^false$/i.test(val))val='false'}if(p.getAttribute('fixed')==='1'&&/^true$/i.test(val))val='1';push(`<${n}>${esc(val)}</${n}>`,v);continue}
          const ct=kids(p).find(k=>k.localName==='complexType')||types[p.getAttribute('type')];
          if(!ct||ct.localName!=='complexType'){err(v._at,n,'This column cannot be mapped to the XSD structure.');continue}
          push(`<${n}>`,v._at);element(ct,v);push(`</${n}>`,v._at);
        }
      }else if(p.localName==='choice'){
        const c=kids(p).filter(k=>has(k,o));
        if(c.length>1)err(a,c.map(k=>k.getAttribute('name')||k.localName).join(' / '),'Only one of these may be filled.');
        if(c.length)emit(c[0],o,seen,many);
        else if(!optional(p)&&!kids(p).some(optional))err(a,kids(p).map(k=>k.getAttribute('name')).filter(Boolean).join(' or ')||'transaction','This required field is missing.');
      }else if(!optional(p)||has(p,o))kids(p).forEach(k=>emit(k,o,seen,many||repeat));
    }
    const parts=ct=>{const c=kids(ct).find(k=>k.localName==='complexContent');if(!c)return kids(ct).filter(k=>['sequence','choice','all'].includes(k.localName));const x=kids(c)[0];return[...parts(types[x.getAttribute('base')]),...kids(x)]};
    function element(ct,o){
      const seen=new Set(['_at']);parts(ct).forEach(k=>emit(k,o,seen));
      for(const k in o)if(!seen.has(k)){const v=[].concat(o[k])[0];err(v._at?{s:v._at.s,r:v._at.r}:{s:v.s,r:v.r},v.f||k,'The XSD does not allow this field here (or it conflicts with another field).')}
    }
    const root=kids(xsd.documentElement).find(e=>e.localName==='element'&&e.getAttribute('name')==='report');
    push('<report>',o._at);element(kids(root).find(k=>k.localName==='complexType'),o);push('</report>',o._at);
    return{id,xml:lines.join('\n'),src,tree:o};
  });

  for(const n of['TRANSACTIONS','PARTIES','PERSONS','ACCOUNTS','ENTITIES','ADDRESSES','CONTACTS','GOODS_SERVICES','REPORT_INDICATORS'])
    for(const r of S[n]||[])if(!used.has(r))err(at(r),'REPORT_ID / link keys','This row is not linked to a report, transaction or party.');
  const control=/^(REPORT_ID|Transaction_ID|Party_ID|Item_ID|Side_FROM_TO|Is_My_Client|Party_Type_person_account_entity|Address_For_PERSON_OR_ACCOUNT|Phone_For_PERSON_OR_ENTITY)$/;
  const known='REPORT TRANSACTIONS PARTIES PERSONS ACCOUNTS ENTITIES ADDRESSES CONTACTS GOODS_SERVICES REPORT_INDICATORS'.split(' ');
  for(const[n,rows]of Object.entries(S))for(const r of rows){
    if(!known.includes(n))err(at(r),'(sheet)','Unsupported sheet: its data would not reach the XML.');
    else if(used.has(r))for(const k in r)if(!k.startsWith('_')&&!control.test(k)&&!r._u?.has(k))err(at(r),k,`Column "${k}" is filled but cannot be placed in the XML for this record: it is not an XSD field here, or the converter does not map it. Clear the cell or correct the column name.`);
  }
  return{reports:out,errors,notes};
}

export async function run(S,xsdDoc,xsdText,validateXML){
  const{reports,errors,notes}=convert(S,xsdDoc);
  const xsd=[];
  for(const r of reports){
    const res=await validateXML({xml:[{fileName:'report.xml',contents:r.xml}],schema:[xsdText]});
    r.valid=res.valid;
    for(const e of res.errors){
      const a=r.src[(e.loc?.lineNumber||1)-1]||{s:'REPORT',r:2};
      xsd.push({sheet:a.s,row:a.r,field:a.f||'(structure)',reason:e.message.replace(/^.*?validity error : /,'')});
    }
    if(!res.valid&&!res.errors.length)xsd.push({sheet:'REPORT',row:2,field:'(XSD)',reason:'XSD validation failed.'});
  }
  return{reports,errors,xsd,notes};
}
