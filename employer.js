/* =====================================================================
   JobBillboard.org — EMPLOYER-ONLY SETTINGS (prices & payment)
   This file loads only after an employer signs in to the employer area.
   Edit prices, plan perks and payment numbers here.
   ===================================================================== */
window.JBB_EMP = {
 PLANS: [
  {id:'basic',name:'Basic',price:499,days:15,perks:['Listed for 15 days','Apply by WhatsApp & email','Applicant database in Employer desk']},
  {id:'featured',name:'Featured',price:1499,days:30,pop:true,perks:['Listed for 30 days','Top of the list with Featured badge','Shown on the homepage billboard','Applicant database in Employer desk']},
  {id:'premium',name:'Premium',price:2999,days:30,perks:['Everything in Featured','Shared on JobBillboard Facebook, LinkedIn & WhatsApp groups','"Urgent hiring" badge','Priority publishing']}
 ],
 PAY: [
  {id:'bkash',name:'bKash',cls:'p-bk',num:'01534000897',how:'Send Money / Payment'},
  {id:'nagad',name:'Nagad',cls:'p-ng',num:'01534000897',how:'Send Money'},
  {id:'rocket',name:'Rocket',cls:'p-rk',num:'01534000897',how:'Send Money'},
  {id:'bank',name:'Bank transfer',cls:'p-bank',num:'2803311366001',how:'The City Bank Limited, Uttara Branch'}
 ]
};
