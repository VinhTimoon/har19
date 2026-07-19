import {zodiacSigns} from '../data/zodiac.js';
const days=[31,29,31,30,31,30,31,31,30,31,30,31];
export function validateBirthDate(day,month){const d=Number(day),m=Number(month);return !Number.isInteger(d)||!Number.isInteger(m)||m<1||m>12||d<1||d>days[m-1]?'Vui lòng nhập ngày/tháng hợp lệ.':''}
export function getZodiac(day,month){if(validateBirthDate(day,month))return null;const n=Number(month)*100+Number(day);const r=[[321,419,0],[420,520,1],[521,620,2],[621,722,3],[723,822,4],[823,922,5],[923,1022,6],[1023,1121,7],[1122,1221,8],[1222,1231,9],[101,119,9],[120,218,10],[219,320,11]].find(([a,b])=>n>=a&&n<=b);return zodiacSigns[r[2]]}
