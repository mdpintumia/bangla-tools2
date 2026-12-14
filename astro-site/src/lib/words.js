const BN = ['শূন্য','এক','দুই','তিন','চার','পাঁচ','ছয়','সাত','আট','নয়','দশ','এগারো','বারো','তেরো','চৌদ্দ','পনেরো','ষোলো','সতেরো','আঠারো','ঊনিশ','বিশ','একুশ','বাইশ','তেইশ','চব্বিশ','পঁচিশ','ছাব্বিশ','সাতাশ','আটাশ','ঊনত্রিশ','ত্রিশ','একত্রিশ','বত্রিশ','তেত্রিশ','চৌত্রিশ','পঁয়ত্রিশ','ছত্রিশ','সাঁইত্রিশ','আটত্রিশ','ঊনচল্লিশ','চল্লিশ','একচল্লিশ','বিয়াল্লিশ','তেতাল্লিশ','চুয়াল্লিশ','পঁয়তাল্লিশ','ছেচল্লিশ','সাতচল্লিশ','আটচল্লিশ','ঊনপঞ্চাশ','পঞ্চাশ','একান্ন','বাহান্ন','তিপ্পান্ন','চুয়ান্ন','পঞ্চান্ন','ছাপ্পান্ন','সাতান্ন','আটান্ন','ঊনষাট','ষাট','একষট্টি','বাষট্টি','তেষট্টি','চৌষট্টি','পঁয়ষট্টি','ছেষট্টি','সাতষট্টি','আটষট্টি','ঊনসত্তর','সত্তর','একাত্তর','বাহাত্তর','তিয়াত্তর','চুয়াত্তর','পঁচাত্তর','ছিয়াত্তর','সাতাত্তর','আটাত্তর','ঊনআশি','আশি','একাশি','বিরাশি','তিরাশি','চুরাশি','পঁচাশি','ছিয়াশি','সাতাশি','অষ্টাশি','ঊননব্বই','নব্বই','একানব্বই','বিরানব্বই','তিরানব্বই','চুরানব্বই','পঁচানব্বই','ছিয়ানব্বই','সাতানব্বই','আটানব্বই','নিরানব্বই'];
const ONES = ['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
const TENS = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];

function split(n) {
  const lakh = Math.floor(n / 100000); n %= 100000;
  const th = Math.floor(n / 1000); n %= 1000;
  const h = Math.floor(n / 100);
  return { lakh, th, h, r: n % 100 };
}
function bnBelowCrore(n) {
  const s = split(n), p = [];
  if (s.lakh) p.push(BN[s.lakh] + ' লক্ষ');
  if (s.th) p.push(BN[s.th] + ' হাজার');
  if (s.h) p.push(BN[s.h] + ' শত');
  if (s.r) p.push(BN[s.r]);
  return p.join(' ');
}
export function bnWords(n) {
  const koti = Math.floor(n / 10000000), rest = n % 10000000;
  const p = [];
  if (koti) p.push(bnBelowCrore(koti) + ' কোটি');
  if (rest) p.push(bnBelowCrore(rest));
  return p.join(' ');
}
function en100(n) {
  return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
}
function enBelowCrore(n) {
  const s = split(n), p = [];
  if (s.lakh) p.push(en100(s.lakh) + ' Lakh');
  if (s.th) p.push(en100(s.th) + ' Thousand');
  if (s.h) p.push(ONES[s.h] + ' Hundred');
  if (s.r) p.push(en100(s.r));
  return p.join(' ');
}
export function enWords(n) {
  const koti = Math.floor(n / 10000000), rest = n % 10000000;
  const p = [];
  if (koti) p.push(enBelowCrore(koti) + ' Crore');
  if (rest) p.push(enBelowCrore(rest));
  return p.join(' ');
}
