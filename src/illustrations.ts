// Small line illustrations for the controls and the title lettering.
const paths = {
  play: '<path fill="currentColor" stroke="none" d="M5 4.6Q5 1 8.4 2.8l12 7.3q3 1.9 0 3.8l-12 7.3Q5 23 5 19.4Z"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.75"/>',
  camera:'<path fill="#ffadb3" d="M2 9q0-3 3-3h2l2-3h6l2 3h2q3 0 3 3v9q0 3-3 3H5q-3 0-3-3z"/><circle cx="12" cy="13" r="4.6" fill="#fff8df"/><path d="M18.8 9h.1"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',
  dash:'<path fill="#ffca54" d="m14.3 2-11 12h7L9 22 21 9h-8z"/>',
};
export const symbol = (key:keyof typeof paths) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${paths[key]}</svg>`;

export function logo(india:boolean, local:string) {
  const flower = `<svg class="sakura" viewBox="-42 -42 84 84" aria-hidden="true">
    ${[0,1,2,3,4].map(i=>`<path transform="rotate(${72*i})" d="M0 2Q-26-14-11-35Q-5-41 0-31Q6-41 12-34Q25-16 0 2" fill="${india?'#ffa831':'#ff9eaf'}"/>`).join('')}
    <circle r="9" fill="#ffcf56"/><circle r="5" fill="#ffe99e"/>
    </svg>`;
  return `<div class="logo ${india?'india':'japan'}">
      <h1 aria-label="${india?'Nobi Chai Café':'Nobi Café'}">
        <span>Nobi</span><span>${india?'Chai ':''}Café</span>
      </h1>
      ${flower}
      <svg class="spark" viewBox="-6 -6 84 94" stroke="#fff8df" stroke-width="7" stroke-linejoin="round" aria-hidden="true" fill="#ffc450">
        <path d="M23 1 Q26 26 44 28 Q26 31 23 56 Q19 31 2 28 Q19 26 23 1"/>
        <path d="M51 44 Q53 60 65 62 Q53 64 51 80 Q48 64 37 62 Q48 60 51 44"/>
      </svg>
      <svg class="steam" viewBox="0 0 90 74" aria-hidden="true" stroke="#fff9e8" fill="none" stroke-width="8" stroke-linecap="round">
        <path d="M16 67Q-2 52 17 35 Q31 23 17 10 M44 59Q33 45 48 31 Q62 18 52 6 M69 63Q60 52 76 37"/>
      </svg>
      <h2>${local}</h2>
    </div>`;
}

/** Location postcards for the café picker. */
export function postcard(india:boolean) {
  const sky = india ? '#ffce9e' : '#aedfeb';
  const trees = india ? '#699760' : '#f586a2';
  const blossoms = india ? '#99bf5f' : '#ffb6c7';
  return `<svg viewBox="0 0 200 105" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    <rect width="200" height="105" fill="${sky}"/>
    <circle cx="147" cy="29" r="19" fill="#fff3c4"/>
    <path d="M51 23h36q0-6-9-6c-3-12-20-11-21 0q-7 0-6 6M137 42h58q-2-10-17-10c-5-13-17-11-21 0q-14 0-20 10" fill="#fffae5"/>
    ${india ? `<path d="M0 78V46h65V26h15v15h10V24h23v17h18V30h15v24h54v30" fill="#d37d61"/>
      <path d="M90 24q0-7 12-14 11 7 11 14M65 26q0-7 8-12 7 5 7 12M131 30q1-7 8-12 7 6 7 12" fill="#bb6254"/>
      ${[70,91,103,134].map(x=>`<path d="M${x} 44v-9q4-5 7 0v9" fill="#924e46"/>`).join('')}
      <path d="M0 70h200v35H0" fill="#f4ae74"/>
      <path d="M57 88V53h57l22 27v8z" fill="#388875" stroke="#714030" stroke-width="3"/>
      <path d="M57 69V55q0-7 9-7h43q8 0 12 7l10 15z" fill="#ffc13f" stroke="#714030" stroke-width="3"/>
      <path d="M68 55h19v13H68zm25 0h17l9 13H93z" fill="#554d4c"/>
      <g fill="#564039" stroke="#fff1bc" stroke-width="3"><circle cx="72" cy="89" r="8"/><circle cx="122" cy="89" r="8"/></g>`
    : `<path d="M34 78 100 18h12l66 60" fill="#8099cb"/><path d="M77 39 100 18h12l23 21-17-4-6 6-9-8-10 5-4-4z" fill="#fffdf4"/>
      <path d="M0 60Q48 36 128 64T200 52v53H0" fill="#82b694"/><path d="M0 84h200v21H0" fill="#96d5d6"/>
      <path d="M0 82h200" stroke="#826059" stroke-width="6"/>
      <rect x="43" y="49" width="110" height="31" rx="8" fill="#fff8df" stroke="#764a37" stroke-width="3"/>
      <path d="M45 70h106v5H45z" fill="#ed7787"/>
      ${Array.from({length:7},(_,i)=>`<rect x="${49+i*14.5}" y="55" rx="2" width="11" height="10" fill="#538190"/>`).join('')}`}
    ${[0,200].map((x,i)=>`<g transform="translate(${x} ${i?24:0}) scale(${i?-.78:1} 1)">
      <path d="M0 98 23 56V24M20 58l19-25" stroke="#804837" stroke-width="9"/>
      <g fill="${trees}"><circle cx="24" cy="34" r="22"/><circle cx="45" cy="28" r="15"/><circle cx="5" cy="46" r="24"/></g>
      <g fill="${blossoms}"><circle cx="5" cy="27" r="25"/><circle cx="27" cy="12" r="18"/><circle cx="43" cy="23" r="14"/></g>
      <g fill="#fff3bd"><circle cx="17" cy="24" r="3"/><circle cx="25" cy="20" r="2"/><circle cx="47" cy="30" r="3"/></g>
      <path d="M0 76q18-8 25 9 22-9 32 20H0" fill="#659555"/>
    </g>`).join('')}
  </svg>`;
}
