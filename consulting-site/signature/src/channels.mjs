export const companyPage='https://www.linkedin.com/company/bandmdigitalconsulting/';
export const whatsapp='https://wa.me/33661666154';
const bubble='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.2 18.2 3.6 22l5-1.6a9.3 9.3 0 1 0-3.4-2.2Z"/><path d="M8 11.6h.1m3.7 0h.1m3.7 0h.1" stroke-width="2.5"/></svg>';
export function channels(number=false) {
 return `<div class="bm-channels">
  <a class="bm-chat" href="${whatsapp}" target="_blank" rel="noopener noreferrer">${bubble}<span>WhatsApp</span></a>
  <a class="bm-in" href="${companyPage}" target="_blank" rel="noopener noreferrer">B&M sur LinkedIn</a>
  ${number?'<span class="bm-number">+33 6 61 66 61 54</span>':''}
 </div>`;
}
